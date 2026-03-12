"use client";

import { motion } from "framer-motion";
import { Terminal, ChevronRight } from "lucide-react";
import { cn } from "@/lib/utils";
import { type Message } from "@/lib/chat-context";
import { type ReactNode } from "react";

type MessageBubbleProps = {
  message: Message;
  children?: ReactNode;
};

export function MessageBubble({ message, children }: MessageBubbleProps) {
  const isUser = message.role === "user";

  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.2, ease: "easeOut" }}
      className="w-full"
    >
      {isUser ? (
        // User message - command style
        <div className="flex items-start gap-2 font-mono">
          <ChevronRight className="h-4 w-4 text-primary mt-0.5 flex-shrink-0" />
          <div className="flex-1">
            <p className="text-xs text-foreground">
              {message.content}
            </p>
            <span className="text-[10px] text-muted-foreground mt-1 block">
              {message.timestamp.toLocaleTimeString([], {
                hour: "2-digit",
                minute: "2-digit",
              })}
            </span>
          </div>
        </div>
      ) : (
        // Assistant message - output style
        <div className="rounded border border-border bg-card p-4">
          <div className="flex items-center gap-2 mb-3 pb-2 border-b border-border">
            <Terminal className="h-4 w-4 text-primary" />
            <span className="text-[10px] font-mono text-muted-foreground">output</span>
            <span className="text-[10px] font-mono text-muted-foreground ml-auto">
              {message.timestamp.toLocaleTimeString([], {
                hour: "2-digit",
                minute: "2-digit",
              })}
            </span>
          </div>
          {children || (
            <p className="text-xs leading-relaxed whitespace-pre-wrap font-mono text-foreground">
              {message.content}
            </p>
          )}
        </div>
      )}
    </motion.div>
  );
}

export function TypingIndicator() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -5 }}
      className="rounded border border-border bg-card p-4"
    >
      <div className="flex items-center gap-2 mb-3 pb-2 border-b border-border">
        <Terminal className="h-4 w-4 text-primary" />
        <span className="text-[10px] font-mono text-muted-foreground">processing...</span>
      </div>
      <div className="flex gap-1">
        {[0, 1, 2].map((i) => (
          <motion.span
            key={i}
            className="text-primary font-mono text-xs"
            animate={{
              opacity: [0.3, 1, 0.3],
            }}
            transition={{
              duration: 0.8,
              repeat: Infinity,
              delay: i * 0.2,
              ease: "easeInOut",
            }}
          >
            .
          </motion.span>
        ))}
      </div>
    </motion.div>
  );
}
