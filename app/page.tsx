"use client";

import { useState, useCallback } from "react";
import { ChatProvider } from "@/lib/chat-context";
import { Sidebar } from "@/components/portfolio/sidebar";
import { ChatWindow } from "@/components/portfolio/chat-window";
import { type ConversationTopic } from "@/lib/portfolio-data";

export default function PortfolioPage() {
  const [selectedTopic, setSelectedTopic] = useState<ConversationTopic>("intro");
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);

  const handleTopicSelect = useCallback((topic: ConversationTopic) => {
    setSelectedTopic(topic);
  }, []);

  const handleToggleSidebar = useCallback(() => {
    setSidebarCollapsed((prev) => !prev);
  }, []);

  return (
    <ChatProvider>
      <div className="flex h-screen overflow-hidden bg-background">
        {/* Sidebar */}
        <Sidebar 
          isCollapsed={sidebarCollapsed} 
          onToggle={handleToggleSidebar} 
        />

        {/* Main Chat Area */}
        <main className="flex-1 flex flex-col min-w-0">
          <ChatWindow
            initialTopic={selectedTopic}
            onTopicChange={handleTopicSelect}
          />
        </main>
      </div>
    </ChatProvider>
  );
}
