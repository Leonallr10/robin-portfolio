"use client";

import { motion } from "framer-motion";
import {
  Code,
  Globe2,
  Brain,
  Cloud,
  Database,
  Wrench,
} from "lucide-react";
import { skillCategories } from "@/lib/site-content";

const iconByTitle: Record<
  string,
  { icon: React.ComponentType<{ className?: string }>; color: string }
> = {
  "Programming Languages": {
    icon: Code,
    color: "from-blue-500/20 to-blue-500/5",
  },
  "Web Development": {
    icon: Globe2,
    color: "from-green-500/20 to-green-500/5",
  },
  "Machine Learning & AI": {
    icon: Brain,
    color: "from-purple-500/20 to-purple-500/5",
  },
  "Cloud & DevOps": {
    icon: Cloud,
    color: "from-cyan-500/20 to-cyan-500/5",
  },
  Databases: {
    icon: Database,
    color: "from-orange-500/20 to-orange-500/5",
  },
  "Tools & Others": {
    icon: Wrench,
    color: "from-pink-500/20 to-pink-500/5",
  },
};

export function SkillGrid() {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="space-y-4"
    >
      <p className="text-sm text-foreground/90 mb-4">
        Here&apos;s an overview of my technical skills, organized by category.
      </p>

      <div className="space-y-4">
        {skillCategories.map((category, categoryIndex) => {
          const info = iconByTitle[category.title];
          if (!info) return null;
          const Icon = info.icon;

          return (
            <motion.div
              key={category.title}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: categoryIndex * 0.1 }}
              className="rounded-xl bg-secondary/30 border border-border p-4"
            >
              {/* Category Header */}
              <div className="flex items-center gap-3 mb-3">
                <div
                  className={`h-10 w-10 rounded-lg bg-gradient-to-br ${info.color} border border-border flex items-center justify-center`}
                >
                  <Icon className="h-5 w-5 text-primary" />
                </div>
                <h3 className="font-semibold text-foreground">
                  {category.title}
                </h3>
              </div>

              {/* Skills */}
              <div className="flex flex-wrap gap-2">
                {category.skills.map((skill, skillIndex) => (
                  <motion.span
                    key={skill}
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{
                      delay: categoryIndex * 0.1 + skillIndex * 0.03,
                    }}
                    className="px-3 py-1.5 text-sm font-medium rounded-lg bg-card border border-border text-foreground hover:border-primary/50 hover:text-primary transition-all cursor-default"
                  >
                    {skill}
                  </motion.span>
                ))}
              </div>
            </motion.div>
          );
        })}
      </div>
    </motion.div>
  );
}

