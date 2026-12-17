"use client";

import { Button } from "@/components/ui/button";
import {
  Drawer,
  DrawerClose,
  DrawerContent,
  DrawerDescription,
  DrawerFooter,
  DrawerHeader,
  DrawerTitle,
  DrawerTrigger,
} from "@/components/ui/drawer";
import { handleChat } from "@/features/ai/chat";
import { cn } from "cn";
import { BotIcon, XIcon } from "lucide-react";
import { useState } from "react";
import { ChatbotTextarea } from "./chatbot-textarea";

export default function ChatbotDrawer() {
  const [conversation, setConversation] = useState<
    {
      role: string;
      parts: {
        text: string;
      }[];
    }[]
  >([
    {
      role: "user",
      parts: [
        {
          text: "Hello, Moneyzya App!",
        },
      ],
    },
    {
      role: "model",
      parts: [
        {
          text: "Hello! How can I assist you with your financial needs today?",
        },
      ],
    },
  ]);
  return (
    <Drawer direction="right" modal={false}>
      <DrawerTrigger className="fixed bottom-4 right-4" asChild>
        <Button
          className="rounded-full siz-14"
          size="icon-lg"
          variant="outline"
          // onClick={async () => {
          //     const result = await handleChat();
          //     console.log(result);
          // }}
        >
          <BotIcon className="size-6" />
        </Button>
      </DrawerTrigger>

      <DrawerContent className="w-screen! md:w-10">
        <DrawerHeader className="flex flex-row justify-between">
          <div>
            <DrawerTitle className="font-bold text-main">
              AI Financial Assistant
            </DrawerTitle>
            <DrawerDescription className="text-sm text-muted-foreground">
              Get instant financial insights and assistance with our AI-powered
              chatbot!
            </DrawerDescription>
          </div>
          <DrawerClose asChild>
            <Button variant="outline" size="icon">
              <XIcon />
            </Button>
          </DrawerClose>
        </DrawerHeader>

        <div className="no-scrollbar overflow-y-auto px-4 h-full">
          {conversation.length > 0 ? (
            <div className="flex flex-col h-full overflow-x-hidden no-scrollbar overflow-y-auto gap-8">
              {conversation.map((message, index) => (
                <div
                  key={`conversation-${index}`}
                  className={cn(
                    "flex flex-col gap-2",
                    message.role === "user" ? "items-end" : "items-start",
                  )}
                >
                  <div
                    className={cn("flex flex-col w-full", {
                      "bg-primary/20 text-primary px-5 py-2 rounded-3xl rounded-br-md w-fit max-w-3/4":
                        message.role === "user",
                    })}
                  >
                    {message.role === "model" && (
                      <div className="flex items-center gap-2 text-sm fonnt-semibold text-primary">
                        <BotIcon />
                        AI Assistant
                      </div>
                    )}
                    {message.parts[0].text}
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="flex flex-col items-center justify-center">
              <h2 className="text-3xl font-bold text-primary">Helo There</h2>
              <h4 className="text-xl">What Can I Help You?</h4>
            </div>
          )}
        </div>

        <DrawerFooter>
          <ChatbotTextarea />
        </DrawerFooter>
      </DrawerContent>
    </Drawer>
  );
}
