"use client";

import { motion } from "framer-motion";
import {
  Plus,
  PanelLeftClose,
  PanelLeft,
  Terminal,
  Mail,
  Phone,
  Github,
  Linkedin,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { useChat } from "@/lib/chat-context";

type SidebarProps = {
  isCollapsed: boolean;
  onToggle: () => void;
};

export function Sidebar({ isCollapsed, onToggle }: SidebarProps) {
  const { startNewChat } = useChat();

  const handleNewChat = () => {
    startNewChat();
  };

  return (
    <>
      {/* Sidebar */}
      <aside
        className={cn(
          "relative z-40 h-full bg-sidebar border-r border-sidebar-border flex flex-col transition-all duration-300 ease-in-out",
          isCollapsed ? "w-0 overflow-hidden border-r-0" : "w-64"
        )}
      >
        {/* Terminal-style Header */}
        <div className="p-3 border-b border-sidebar-border bg-[#0a0a0a]">
          <div className="flex items-center gap-2">
            {/* Window controls */}
            <div className="flex items-center gap-1.5">
              <div className="h-3 w-3 rounded-full bg-[#ff5f56]" />
              <div className="h-3 w-3 rounded-full bg-[#ffbd2e]" />
              <div className="h-3 w-3 rounded-full bg-[#27ca40]" />
            </div>
            <div className="flex-1 text-center">
              <span className="text-[11px] text-muted-foreground font-mono">portfolio@terminal</span>
            </div>
          </div>
        </div>

        {/* Terminal prompt header */}
        <div className="px-3 py-2 border-b border-sidebar-border">
          <div className="flex items-center gap-2">
            <Terminal className="h-4 w-4 text-primary" />
            <span className="text-xs font-mono text-primary">~/portfolio</span>
            <span className="text-xs text-muted-foreground font-mono animate-pulse">_</span>
          </div>
        </div>

        {/* New Chat Button */}
        <div className="p-3">
          <motion.button
            onClick={handleNewChat}
            className="w-full flex items-center gap-2 px-3 py-2 rounded border border-dashed border-sidebar-border text-sidebar-foreground hover:bg-sidebar-accent hover:border-primary/50 transition-all duration-200 font-mono text-xs"
            whileHover={{ scale: 1.01 }}
            whileTap={{ scale: 0.99 }}
          >
            <Plus className="h-4 w-4 text-primary" />
            <span>$ new --chat</span>
          </motion.button>
        </div>

        {/* Info Section */}
        <div className="flex-1 overflow-y-auto px-3 py-2">
          <div className="rounded border border-sidebar-border bg-[#0a0a0a] p-3">
            <div className="text-[10px] text-muted-foreground font-mono leading-relaxed space-y-1">
              <p className="text-primary"># Available commands:</p>
              <p>- projects</p>
              <p>- experience</p>
              <p>- skills</p>
              <p>- achievements</p>
              <p>- resume</p>
              <p>- education</p>
              <p>- contact</p>
            </div>
          </div>
        </div>
        {/* Footer */}
        <div className="p-3 border-t border-sidebar-border space-y-3">
          {/* Social links */}
          <div className="flex items-center justify-center gap-3">
            <a
              href="mailto:leonalrobinlr10@gmail.com"
              className="inline-flex h-7 w-7 items-center justify-center rounded-full border border-sidebar-border text-muted-foreground hover:text-primary hover:border-primary/60 transition-colors"
              aria-label="Email"
            >
              <Mail className="h-3.5 w-3.5" />
            </a>
            <a
              href="tel:+918248731433"
              className="inline-flex h-7 w-7 items-center justify-center rounded-full border border-sidebar-border text-muted-foreground hover:text-primary hover:border-primary/60 transition-colors"
              aria-label="Phone"
            >
              <Phone className="h-3.5 w-3.5" />
            </a>
            <a
              href="https://github.com/Leonallr10"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex h-7 w-7 items-center justify-center rounded-full border border-sidebar-border text-muted-foreground hover:text-primary hover:border-primary/60 transition-colors"
              aria-label="GitHub"
            >
              <Github className="h-3.5 w-3.5" />
            </a>
            <a
              href="https://www.linkedin.com/in/leonal-robin-47b681284/"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex h-7 w-7 items-center justify-center rounded-full border border-sidebar-border text-muted-foreground hover:text-primary hover:border-primary/60 transition-colors"
              aria-label="LinkedIn"
            >
              <Linkedin className="h-3.5 w-3.5" />
            </a>
          </div>
        </div>
      </aside>

      {/* Toggle Button - Always visible */}
      <button
        onClick={onToggle}
        className={cn(
          "fixed z-50 p-2 rounded border border-border bg-card hover:bg-secondary transition-all duration-300",
          isCollapsed ? "left-3 top-3" : "left-[252px] top-3"
        )}
        aria-label="Toggle sidebar"
      >
        {isCollapsed ? (
          <PanelLeft className="h-4 w-4 text-primary" />
        ) : (
          <PanelLeftClose className="h-4 w-4 text-muted-foreground" />
        )}
      </button>
    </>
  );
}
