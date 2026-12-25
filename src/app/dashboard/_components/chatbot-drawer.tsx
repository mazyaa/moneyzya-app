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
import { handleChat, handleChatWithThinking } from "@/features/ai/chat";
import { cn } from "cn";
import { BotIcon, ChevronDownIcon, EllipsisIcon, XIcon } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { ChatbotTextarea } from "./chatbot-textarea";
import { useMutation } from "@tanstack/react-query";
import Markdown from "react-markdown";
import {
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger,
} from "@/components/ui/collapsible";

export default function ChatbotDrawer() {
  const chatRef = useRef<HTMLDivElement>(null);
  const [conversation, setConversation] = useState<
    {
      role: string;
      parts: {
        text: string;
        thought?: boolean;
      }[];
    }[]
  >([]);

  const { mutate: handleChatmutate, isPending } = useMutation({
    mutationFn: handleChat,
    onSuccess: (response) => {
      const botMessage = {
        role: "model",
        parts: [{ text: response || "No response from the AI assistant." }],
      };
      setConversation((prevConversation) => [...prevConversation, botMessage]);
    },
    onError: (error) => {
      const botMessage = {
        role: "model",
        parts: [{ text: "Error: " + error.message }],
      };
      setConversation((prevConversation) => [...prevConversation, botMessage]);
    },
  });

  const {
    mutate: handleChatWithThinkingMutate,
    isPending: isPendingChatWithThinking,
  } = useMutation({
    mutationFn: handleChatWithThinking,
    onSuccess: (response) => {
      const botMessage = {
        role: "model",
        parts: [
          {
            thought: true,
            text: response?.thought || "No response from the AI assistant.",
          },
          { text: response?.answer || "No response from the AI assistant." },
        ],
      };
      setConversation((prevConversation) => [...prevConversation, botMessage]);
    },
    onError: (error) => {
      const botMessage = {
        role: "model",
        parts: [{ text: "Error: " + error.message }],
      };
      setConversation((prevConversation) => [...prevConversation, botMessage]);
    },
  });

  function sendMessage(message: string) {
    const newMessage = {
      role: "user",
      parts: [{ text: message }],
    };
    setConversation((prevConversation) => [...prevConversation, newMessage]);
    handleChatWithThinkingMutate(message);
  }

  useEffect(() => {
    if (chatRef.current) {
      chatRef.current?.scrollTo({
        top: chatRef.current.scrollHeight,
        behavior: "smooth",
      });
    }
  }, [conversation]);

  return (
    <Drawer direction="right" modal={false}>
      <DrawerTrigger className="fixed bottom-4 right-4" asChild>
        <Button
          className="rounded-full siz-14"
          size="icon-lg"
          variant="outline"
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
            <div
              ref={chatRef}
              className="flex flex-col h-full overflow-x-hidden no-scrollbar overflow-y-auto gap-6"
            >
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
                      "bg-primary/20 text-main px-5 py-2 rounded-3xl rounded-br-md w-fit max-w-3/4":
                        message.role === "user",
                    })}
                  >
                    {message.role === "model" && (
                      <div className="flex items-center gap-2 text-sm fonnt-semibold text-primary">
                        <BotIcon />
                        AI Assistant
                      </div>
                    )}
                    {message.role === "model" ? (
                      <div className="response-ai">
                        {message.parts.map((part, indexPart) => (
                          <div key={`key-response-ai-${index}-${indexPart}`}>
                            {part.thought ? (
                              <Collapsible>
                                <CollapsibleTrigger asChild>
                                  <Button variant="ghost">
                                    Tampilkan Alur Berpikir
                                    <ChevronDownIcon />
                                  </Button>
                                </CollapsibleTrigger>
                                <CollapsibleContent>
                                  <div className="border-l pl-2 ml-4">
                                    <Markdown>{part.text}</Markdown>
                                  </div>
                                </CollapsibleContent>
                              </Collapsible>
                            ) : (
                              <Markdown>{part.text}</Markdown>
                            )}
                          </div>
                        ))}
                      </div>
                    ) : (
                      message.parts[0].text
                    )}
                  </div>
                </div>
              ))}
              {isPendingChatWithThinking && (
                <div className="flex items-center aniamte-pulse">
                  <EllipsisIcon className="size-8 text-primary/50" />
                </div>
              )}
            </div>
          ) : (
            <div className="flex flex-col h-full items-center justify-center">
              <h2 className="text-3xl font-bold text-main">Helo There</h2>
              <h4 className="text-xl">What Can I Help You?</h4>
            </div>
          )}
        </div>

        <DrawerFooter>
          <ChatbotTextarea sendMessage={sendMessage} />
        </DrawerFooter>
      </DrawerContent>
    </Drawer>
  );
}
