"use client";

import { motion } from "framer-motion";
import { conversationTopics, type ConversationTopic } from "@/lib/portfolio-data";

type SuggestionChipsProps = {
  onSelect: (topic: ConversationTopic) => void;
  disabled?: boolean;
};

export function SuggestionChips({ onSelect, disabled }: SuggestionChipsProps) {
  // Filter out the intro topic from suggestions
  const suggestions = conversationTopics.filter((topic) => topic.id !== "intro");

  return (
    <div className="flex flex-wrap gap-1.5 justify-center">
      {suggestions.map((topic, index) => (
        <motion.button
          key={topic.id}
          onClick={() => onSelect(topic.id)}
          disabled={disabled}
          className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded border border-border bg-secondary/50 text-[11px] font-mono text-muted-foreground hover:bg-secondary hover:border-primary/50 hover:text-primary transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed"
          initial={{ opacity: 0, y: 5 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: index * 0.03, duration: 0.15 }}
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
        >
          <span className="text-primary">$</span>
          {topic.id}
        </motion.button>
      ))}
    </div>
  );
}
