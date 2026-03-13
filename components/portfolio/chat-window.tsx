"use client";

import { useRef, useEffect, useCallback, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import ReactMarkdown from "react-markdown";
import { Send, Terminal, Circle } from "lucide-react";
import { useChat, type Message } from "@/lib/chat-context";
import { type ConversationTopic, conversationTopics } from "@/lib/portfolio-data";
import { MessageBubble, TypingIndicator } from "./message-bubble";
import { SuggestionChips } from "./suggestion-chips";
import { ProfileIntro } from "./profile-intro";
import { AboutSection } from "./about-section";
import { ProjectsDisplay } from "./project-card";
import { ExperienceTimeline } from "./experience-timeline";
import { EducationDisplay } from "./education-display";
import { AchievementList } from "./achievement-list";
import { SkillGrid } from "./skill-grid";
import { ResumeCard } from "./resume-card";
import { ContactCard } from "./contact-card";


const topicMessages: Record<ConversationTopic, string> = {
  intro: ``,
  about: "> cat ~/about.md\n\nLet me tell you more about my journey in tech and what drives me.",
  projects: "> ls ~/projects --featured\n\nHere are some projects I've built - from ML apps to IoT devices.",
  experience: "> cat ~/experience.log\n\nMy professional journey from intern to Frontend Developer at Flam.",
  education: "> cat ~/education.md\n\nMy educational journey from school to college.",
  achievements: "> cat ~/achievements.md\n\nMilestones I'm proud of - hackathons, certifications, and more.",
  skills: "> echo $SKILLS\n\nMy technical toolkit spans frontend, backend, ML, and IoT.",
  resume: "> cat ~/resume.pdf --summary\n\nHere's my resume with key highlights and download link.",
  contact: "> cat ~/.contact\n\nLet's connect! Here's how to reach me.",
};

const topicUserQueries: Record<ConversationTopic, string> = {
  intro: "Tell me about yourself",
  about: "Tell me more about you",
  projects: "Show me your projects",
  experience: "What's your work experience?",
  education: "What's your educational journey?",
  achievements: "What are your achievements?",
  skills: "What are your skills?",
  resume: "Can I see your resume?",
  contact: "How can I contact you?",
};

function getContentComponent(topic: ConversationTopic) {
  switch (topic) {
    case "intro":
      return <ProfileIntro />;
    case "about":
      return <AboutSection />;
    case "projects":
      return <ProjectsDisplay />;
    case "experience":
      return <ExperienceTimeline />;
    case "education":
      return <EducationDisplay />;
    case "achievements":
      return <AchievementList />;
    case "skills":
      return <SkillGrid />;
    case "resume":
      return <ResumeCard />;
    case "contact":
      return <ContactCard />;
    default:
      return null;
  }
}

type ChatWindowProps = {
  initialTopic?: ConversationTopic;
  onTopicChange?: (topic: ConversationTopic) => void;
};

export function ChatWindow({ initialTopic = "intro", onTopicChange }: ChatWindowProps) {
  const {
    messages,
    isTyping,
    addUserMessage,
    addAssistantMessage,
    setIsTyping,
    setCurrentTopic,
    currentTopic,
    chatKey,
  } = useChat();

  const messagesEndRef = useRef<HTMLDivElement>(null);
  const [inputValue, setInputValue] = useState("");
  const [showInitialContent, setShowInitialContent] = useState(false);
  const [initialized, setInitialized] = useState(false);
  const [lastChatKey, setLastChatKey] = useState(chatKey);

  const scrollToBottom = useCallback(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, []);

  useEffect(() => {
    scrollToBottom();
  }, [messages, isTyping, scrollToBottom]);

  // Initialize with intro message immediately, or re-initialize on new chat
  useEffect(() => {
    if (!initialized || chatKey !== lastChatKey) {
      setInitialized(true);
      setLastChatKey(chatKey);
      // Only add intro message if messages are empty (new chat)
      if (messages.length === 0) {
        addAssistantMessage(topicMessages.intro, "intro");
        setShowInitialContent(true);
        setCurrentTopic("intro");
      }
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [chatKey]);

  // Handle initial topic changes (from sidebar)
  useEffect(() => {
    if (initialTopic && initialTopic !== currentTopic && initialized) {
      handleTopicSelect(initialTopic);
    }
  }, [initialTopic]);

  const handleTopicSelect = useCallback(
    (topic: ConversationTopic) => {
      if (isTyping) return;

      // Add user message
      addUserMessage(topicUserQueries[topic], topic);
      setCurrentTopic(topic);
      onTopicChange?.(topic);

      // Add assistant response immediately
      addAssistantMessage(topicMessages[topic], topic);
    },
    [isTyping, addUserMessage, addAssistantMessage, setCurrentTopic, onTopicChange]
  );

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!inputValue.trim() || isTyping) return;

    const rawInput = inputValue;
    const input = inputValue.toLowerCase().trim();
    setInputValue("");

    // Find matching topic (for sidebar content only, not for AI answer)
    let matchedTopic: ConversationTopic = "about";
    for (const topic of conversationTopics) {
      if (input.includes(topic.id) || input.includes(topic.title.toLowerCase())) {
        matchedTopic = topic.id;
        break;
      }
    }

    if (input.includes("project") || input.includes("work") || input.includes("build")) {
      matchedTopic = "projects";
    } else if (input.includes("experience") || input.includes("job") || input.includes("career")) {
      matchedTopic = "experience";
    } else if (input.includes("education") || input.includes("study") || input.includes("college") || input.includes("school")) {
      matchedTopic = "education";
    } else if (input.includes("skill") || input.includes("tech") || input.includes("stack")) {
      matchedTopic = "skills";
    } else if (input.includes("achieve") || input.includes("award") || input.includes("certificate")) {
      matchedTopic = "achievements";
    } else if (input.includes("resume") || input.includes("cv")) {
      matchedTopic = "resume";
    } else if (input.includes("contact") || input.includes("email") || input.includes("reach")) {
      matchedTopic = "contact";
    } else if (input.includes("about") || input.includes("who") || input.includes("yourself")) {
      matchedTopic = "about";
    }

    addUserMessage(rawInput, matchedTopic);
    setCurrentTopic(matchedTopic);
    onTopicChange?.(matchedTopic);

    try {
      setIsTyping(true);

      const historyPayload = messages.map(msg => ({
        role: msg.role,
        content: msg.content
      }));

      const res = await fetch("/api/portfolio-ai", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ query: rawInput, history: historyPayload }),
      });
      const data = (await res.json()) as { reply?: string; answer?: string };
      const answer = (data.reply ?? data.answer ?? "").trim();

      // AI responses should be data-only, so no extra topic-based UI
      addAssistantMessage(answer || rawInput);
    } catch {
      addAssistantMessage(rawInput);
    } finally {
      setIsTyping(false);
    }
  };

  return (
    <div className="flex flex-col h-full bg-background">
      {/* Terminal Header */}
      <div className="flex-shrink-0 px-4 md:px-6 py-3 border-b border-border bg-[#0a0a0a]">
        <div className="flex items-center gap-3">
          {/* <div className="flex items-center gap-1.5">
            <div className="h-3 w-3 rounded-full bg-[#ff5f56]" />
            <div className="h-3 w-3 rounded-full bg-[#ffbd2e]" />
            <div className="h-3 w-3 rounded-full bg-[#27ca40]" />
          </div> */}
          <div className="flex-1 flex items-center justify-center gap-2">
            <Terminal className="h-4 w-4 text-muted-foreground" />
            <span className="text-xs font-mono text-muted-foreground">portfolio-assistant@v1.0.0</span>
          </div>
          <div className="flex items-center gap-1.5">
            <Circle className={`h-2 w-2 ${isTyping ? "text-yellow-500 animate-pulse" : "text-primary"}`} fill="currentColor" />
            <span className="text-[10px] font-mono text-muted-foreground">
              {isTyping ? "processing..." : "ready"}
            </span>
          </div>
        </div>
      </div>

      {/* Messages Area */}
      <div className="flex-1 overflow-y-auto px-4 md:px-6 py-6">
        <div className="max-w-3xl mx-auto space-y-6">
          <AnimatePresence mode="popLayout">
            {messages.map((message) => (
              <MessageBubble key={message.id} message={message}>
                {message.role === "assistant" && message.topic ? (
                  <div className="space-y-4">
                    <p className="text-sm leading-relaxed">{message.content}</p>
                    <motion.div
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: 0.1 }}
                    >
                      {getContentComponent(message.topic)}
                    </motion.div>
                  </div>
                ) : message.role === "assistant" ? (
                  <div className="text-sm leading-relaxed">
                    <ReactMarkdown
                      components={{
                        p: ({ node, ...props }) => <p className="mb-2 last:mb-0" {...props} />,
                        a: ({ node, ...props }) => <a className="text-primary hover:underline underline-offset-4" target="_blank" rel="noopener noreferrer" {...props} />,
                        ul: ({ node, ...props }) => <ul className="list-disc pl-4 mb-2 space-y-1" {...props} />,
                        ol: ({ node, ...props }) => <ol className="list-decimal pl-4 mb-2 space-y-1" {...props} />,
                        li: ({ node, ...props }) => <li className="" {...props} />,
                        strong: ({ node, ...props }) => <strong className="font-semibold text-foreground" {...props} />
                      }}
                    >
                      {message.content}
                    </ReactMarkdown>
                  </div>
                ) : (
                  <p className="text-sm leading-relaxed whitespace-pre-wrap">
                    {message.content}
                  </p>
                )}
              </MessageBubble>
            ))}
          </AnimatePresence>

          {/* Typing Indicator */}
          <AnimatePresence>
            {isTyping && <TypingIndicator />}
          </AnimatePresence>

          <div ref={messagesEndRef} />
        </div>
      </div>

      {/* Input Area */}
      <div className="flex-shrink-0 border-t border-border bg-[#0a0a0a] px-4 md:px-6 py-4">
        <div className="max-w-3xl mx-auto space-y-3">
          {/* Suggestion Chips */}
          <SuggestionChips onSelect={handleTopicSelect} disabled={isTyping} />

          {/* Input Form - Terminal style */}
          <form onSubmit={handleSubmit} className="relative">
            <div className="flex items-center gap-2 px-3 py-2.5 rounded border border-border bg-secondary text-foreground focus-within:ring-1 focus-within:ring-primary/50 focus-within:border-primary/50 transition-all">
              <span className="text-primary font-mono text-xs">$</span>
              <input
                type="text"
                value={inputValue}
                onChange={(e) => setInputValue(e.target.value)}
                placeholder="type your query here..."
                disabled={isTyping}
                className="flex-1 bg-transparent font-mono text-xs text-foreground placeholder:text-muted-foreground focus:outline-none disabled:opacity-50"
              />
              <button
                type="submit"
                disabled={!inputValue.trim() || isTyping}
                className="p-1.5 rounded bg-primary text-primary-foreground hover:bg-primary/90 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
              >
                <Send className="h-3.5 w-3.5" />
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}
