import { Button } from "@/components/ui/button";
import { Field } from "@/components/ui/field";
import { zodResolver } from "@hookform/resolvers/zod";
import { SendIcon } from "lucide-react";
import { KeyboardEvent } from "react";
import { Controller, useForm } from "react-hook-form";
import z from "zod";

const formSchema = z.object({
  message: z.string().min(1, "Message is required"),
});

export function ChatbotTextarea({
  sendMessage,
}: {
  sendMessage: (message: string) => void;
}) {
  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      message: "",
    },
  });

    function onSubmit(data: z.infer<typeof formSchema>) {
      sendMessage(data.message);
      form.reset();
    }

    function handleKeyDown(e: KeyboardEvent<HTMLTextAreaElement>) {
      if (e.key === "Enter" && !e.shiftKey) {
        e.preventDefault(); // without this, the form will submit twice
        onSubmit(form.getValues()); // Call onSubmit with the current form values
      }
    }

  return (
    <form onSubmit={form.handleSubmit(onSubmit)} className="flex- flex-col p-2 bg-secondary rounded-2xl">
      <Controller
        control={form.control}
        name="message"
        render={({ field }) => (
          <Field>
            <textarea
              {...field}
              placeholder="Ask AI Assistant Here!"
              id="form-message"
              autoComplete="off"
              className="h-16 resize-none rounded-md px-3 py-2 focus:outline-none"
              onKeyDown={handleKeyDown}
            />
          </Field>
        )}
      />

      <div className="flex justify-between">
        <div></div>
        <Button
          type="submit"
          size="icon"
          variant="ghost"
          className="text-primary hover:bg-primary/10 hover:text-primary cursor-pointer disabled:bg-transparent"
        >
          <SendIcon className="size-5"></SendIcon>
        </Button>
      </div>
    </form>
  );
}
