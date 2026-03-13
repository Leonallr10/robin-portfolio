"use client";

import { motion } from "framer-motion";
import { GraduationCap, MapPin, Calendar } from "lucide-react";
import { portfolioData } from "@/lib/portfolio-data";

export function EducationDisplay() {
  const { education } = portfolioData;

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="space-y-4"
    >
      <p className="text-sm text-foreground/90 mb-4">
        Here&apos;s my educational background.
      </p>

      <div className="relative space-y-6">
        {/* Timeline line */}
        <div className="absolute left-5 top-0 bottom-0 w-px bg-border" />

        {education.map((edu, index) => (
          <motion.div
            key={edu.id}
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: index * 0.15 }}
            className="relative pl-12"
          >
            {/* Timeline dot */}
            <div className="absolute left-3 top-1 h-4 w-4 rounded-full bg-primary border-4 border-background" />

            <div className="rounded-xl bg-secondary/30 border border-border p-4 hover:border-primary/50 transition-colors">
              {/* Header */}
              <div className="flex flex-col sm:flex-row sm:items-start gap-3 mb-3">
                <div className="flex-shrink-0 h-12 w-12 rounded-xl bg-card border border-border flex items-center justify-center">
                  <GraduationCap className="h-6 w-6 text-primary" />
                </div>

                <div className="flex-1">
                  <h3 className="font-semibold text-foreground">{edu.degree}</h3>
                  <p className="text-primary font-medium text-sm">{edu.institution}</p>
                  
                  <div className="flex flex-wrap gap-3 mt-1.5 text-xs text-muted-foreground">
                    <span className="inline-flex items-center gap-1">
                      <Calendar className="h-3 w-3" />
                      {edu.duration}
                    </span>
                    <span className="inline-flex items-center gap-1">
                      <MapPin className="h-3 w-3" />
                      {edu.location}
                    </span>
                  </div>
                </div>
              </div>

              {/* Courses */}
              {edu.courses && (
                <div className="mt-3">
                  <p className="text-xs font-semibold text-foreground mb-1.5">Key Courses:</p>
                  <div className="flex flex-wrap gap-2">
                    {edu.courses.map((course, idx) => (
                      <span
                        key={idx}
                        className="px-2 py-0.5 text-xs font-medium rounded-md bg-primary/10 text-primary border border-primary/20"
                      >
                        {course}
                      </span>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </motion.div>
        ))}
      </div>
    </motion.div>
  );
}
