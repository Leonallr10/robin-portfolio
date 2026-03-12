"use client";

import React, { createContext, useContext, useState, useCallback, type ReactNode } from "react";
import { type ConversationTopic } from "./portfolio-data";

export type Message = {
  id: string;
  role: "user" | "assistant";
  content: string;
  topic?: ConversationTopic;
  timestamp: Date;
};

type ChatContextType = {
  messages: Message[];
  currentTopic: ConversationTopic;
  isTyping: boolean;
  chatKey: number;
  addUserMessage: (content: string, topic?: ConversationTopic) => void;
  addAssistantMessage: (content: string, topic?: ConversationTopic) => void;
  setIsTyping: (typing: boolean) => void;
  setCurrentTopic: (topic: ConversationTopic) => void;
  clearMessages: () => void;
  startNewChat: () => void;
};

const ChatContext = createContext<ChatContextType | undefined>(undefined);

export function ChatProvider({ children }: { children: ReactNode }) {
  const [messages, setMessages] = useState<Message[]>([]);
  const [currentTopic, setCurrentTopic] = useState<ConversationTopic>("intro");
  const [isTyping, setIsTyping] = useState(false);
  const [chatKey, setChatKey] = useState(0);

  const addUserMessage = useCallback((content: string, topic?: ConversationTopic) => {
    const newMessage: Message = {
      id: `user-${Date.now()}`,
      role: "user",
      content,
      topic,
      timestamp: new Date(),
    };
    setMessages((prev) => [...prev, newMessage]);
  }, []);

  const addAssistantMessage = useCallback((content: string, topic?: ConversationTopic) => {
    const newMessage: Message = {
      id: `assistant-${Date.now()}`,
      role: "assistant",
      content,
      topic,
      timestamp: new Date(),
    };
    setMessages((prev) => [...prev, newMessage]);
  }, []);

  const clearMessages = useCallback(() => {
    setMessages([]);
  }, []);

  const startNewChat = useCallback(() => {
    setMessages([]);
    setCurrentTopic("intro");
    setChatKey((prev) => prev + 1);
  }, []);

  return (
    <ChatContext.Provider
      value={{
        messages,
        currentTopic,
        isTyping,
        chatKey,
        addUserMessage,
        addAssistantMessage,
        setIsTyping,
        setCurrentTopic,
        clearMessages,
        startNewChat,
      }}
    >
      {children}
    </ChatContext.Provider>
  );
}

export function useChat() {
  const context = useContext(ChatContext);
  if (context === undefined) {
    throw new Error("useChat must be used within a ChatProvider");
  }
  return context;
}
