"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import { achievements } from "@/lib/site-content";

export function AchievementList() {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="space-y-4"
    >
      <p className="text-sm text-foreground/90 mb-4">
        Here are some of my notable achievements and milestones throughout my
        journey.
      </p>

      <div className="grid gap-3">
        {achievements.map((achievement, index) => (
          <motion.div
            key={achievement.title}
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: index * 0.1 }}
            className="group flex items-start gap-4 p-4 rounded-xl bg-secondary/30 border border-border hover:border-primary/50 transition-all duration-300"
          >
            {/* Icon */}
            <div className="flex-shrink-0 h-12 w-12 rounded-xl bg-card border border-border flex items-center justify-center overflow-hidden group-hover:scale-110 transition-transform">
              <Image
                src={achievement.icon}
                alt={achievement.title}
                width={48}
                height={48}
                className="h-full w-full object-contain"
              />
            </div>

            {/* Content */}
            <div className="flex-1 min-w-0 space-y-1">
              <div className="flex items-start justify-between gap-2">
                <div>
                  <h3 className="font-semibold text-foreground group-hover:text-primary transition-colors">
                    {achievement.title}
                  </h3>
                  {achievement.subtitle && (
                    <p className="text-xs text-muted-foreground">
                      {achievement.subtitle}
                    </p>
                  )}
                </div>
                <span className="flex-shrink-0 px-2 py-0.5 text-xs font-medium rounded-full bg-card border border-border text-muted-foreground">
                  {achievement.year}
                </span>
              </div>
              <p className="text-sm text-muted-foreground">
                {achievement.description}
              </p>
              {achievement.link && (
                <a
                  href={achievement.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center text-xs font-medium text-primary hover:underline mt-1"
                >
                  View certificate / details
                </a>
              )}
            </div>
          </motion.div>
        ))}
      </div>
    </motion.div>
  );
}

