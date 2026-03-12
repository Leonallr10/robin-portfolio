"use client";

import { motion } from "framer-motion";
import { FileText, Download, CheckCircle, ExternalLink } from "lucide-react";
import { portfolioData } from "@/lib/portfolio-data";
import { Button } from "@/components/ui/button";

export function ResumeCard() {
  const { resume, profile } = portfolioData;

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="space-y-4"
    >
      <p className="text-sm text-foreground/90 mb-4">
        Here&apos;s a quick overview of my resume with key highlights. You can download the full PDF version below.
      </p>

      {/* Resume Preview Card */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1 }}
        className="rounded-xl bg-secondary/30 border border-border overflow-hidden"
      >
        {/* Card Header */}
        <div className="p-4 bg-gradient-to-r from-primary/10 to-transparent border-b border-border">
          <div className="flex items-center gap-4">
            <div className="h-14 w-14 rounded-xl bg-card border border-border flex items-center justify-center">
              <FileText className="h-7 w-7 text-primary" />
            </div>
            <div>
              <h3 className="font-semibold text-foreground">{profile.name}</h3>
              <p className="text-sm text-primary">{profile.role}</p>
            </div>
          </div>
        </div>

        {/* Highlights */}
        <div className="p-4 space-y-3">
          <h4 className="text-sm font-medium text-muted-foreground uppercase tracking-wider">
            Key Highlights
          </h4>
          <ul className="space-y-2">
            {resume.highlights.map((highlight, index) => (
              <motion.li
                key={index}
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.2 + index * 0.1 }}
                className="flex items-start gap-2 text-sm text-foreground"
              >
                <CheckCircle className="h-4 w-4 text-green-500 flex-shrink-0 mt-0.5" />
                <span>{highlight}</span>
              </motion.li>
            ))}
          </ul>
        </div>

        {/* Download Section */}
        <div className="p-4 bg-card/50 border-t border-border">
          <div className="flex flex-col sm:flex-row gap-3">
            <Button
              asChild
              className="flex-1 bg-primary hover:bg-primary/90 text-primary-foreground"
            >
              <a href={resume.downloadUrl} download>
                <Download className="h-4 w-4 mr-2" />
                Download PDF
              </a>
            </Button>
            <Button
              asChild
              variant="outline"
              className="flex-1 border-border hover:bg-secondary"
            >
              <a href={resume.downloadUrl} target="_blank" rel="noopener noreferrer">
                <ExternalLink className="h-4 w-4 mr-2" />
                View Online
              </a>
            </Button>
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
}
