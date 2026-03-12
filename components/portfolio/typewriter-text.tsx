"use client";

import { useState, useEffect, useRef } from "react";
import { motion } from "framer-motion";

type TypewriterTextProps = {
  text: string;
  speed?: number;
  onComplete?: () => void;
  className?: string;
};

export function TypewriterText({
  text,
  speed = 5,
  onComplete,
  className,
}: TypewriterTextProps) {
  const [displayedText, setDisplayedText] = useState("");
  const [isComplete, setIsComplete] = useState(false);
  const indexRef = useRef(0);

  useEffect(() => {
    setDisplayedText("");
    setIsComplete(false);
    indexRef.current = 0;

    // Type multiple characters per tick for faster effect
    const charsPerTick = 3;
    
    const timer = setInterval(() => {
      if (indexRef.current < text.length) {
        indexRef.current = Math.min(indexRef.current + charsPerTick, text.length);
        setDisplayedText(text.slice(0, indexRef.current));
      } else {
        clearInterval(timer);
        setIsComplete(true);
        onComplete?.();
      }
    }, speed);

    return () => clearInterval(timer);
  }, [text, speed, onComplete]);

  return (
    <span className={className}>
      {displayedText}
      {!isComplete && (
        <motion.span
          animate={{ opacity: [1, 0] }}
          transition={{ duration: 0.5, repeat: Infinity }}
          className="inline-block w-0.5 h-4 bg-primary ml-0.5 align-middle"
        />
      )}
    </span>
  );
}
