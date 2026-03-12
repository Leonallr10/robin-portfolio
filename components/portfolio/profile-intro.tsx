"use client";

import { motion } from "framer-motion";
import { Github, Linkedin, Mail, MapPin, Download, ExternalLink } from "lucide-react";
import { portfolioData } from "@/lib/portfolio-data";
import { Button } from "@/components/ui/button";
import Image from "next/image";
import { GithubStatsCard } from "@/components/portfolio/github-stats-card";

export function ProfileIntro() {
  const { profile, socialLinks, resume, githubStats } = portfolioData;

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.5 }}
      className="space-y-6"
    >
      {/* Profile Header */}
      <div className="flex flex-col sm:flex-row items-start gap-4">
        <motion.div
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ delay: 0.2 }}
          className="relative"
        >
          <div className="h-20 w-20 rounded-2xl bg-gradient-to-br from-primary/20 to-primary/5 border border-border overflow-hidden">
            <Image
              src={profile.avatar}
              alt={profile.name}
              width={80}
              height={80}
              className="object-cover w-full h-full"
            />
          </div>
          <div className="absolute -bottom-1 -right-1 h-5 w-5 rounded-full bg-green-500 border-2 border-background" />
        </motion.div>

        <div className="space-y-1">
          <h2 className="text-xl font-bold text-foreground">{profile.name}</h2>
          <p className="text-primary font-medium">{profile.role}</p>
          <div className="flex items-center gap-1.5 text-muted-foreground text-sm">
            <MapPin className="h-4 w-4" />
            <span>{profile.location}</span>
          </div>
        </div>
      </div>

      {/* Bio */}
      <p className="text-sm leading-relaxed text-foreground/90">
        {profile.bio}
      </p>

      {/* GitHub Stats */}
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3 }}
        className="rounded border border-border bg-[#0a0a0a] p-4"
      >
        <GithubStatsCard />
      </motion.div>

      {/* Interests */}
      <div className="flex flex-wrap gap-2">
        {profile.interests.map((interest, index) => (
          <motion.span
            key={interest}
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.4 + index * 0.1 }}
            className="px-2 py-1 text-[10px] font-mono rounded bg-primary/10 text-primary border border-primary/20"
          >
            {interest}
          </motion.span>
        ))}
      </div>

      {/* Social Links */}
      <div className="flex flex-wrap gap-3 pt-2">
        <motion.a
          href={socialLinks.github}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-secondary/50 hover:bg-secondary text-sm font-medium transition-colors"
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
        >
          <Github className="h-4 w-4" />
          GitHub
          <ExternalLink className="h-3 w-3 text-muted-foreground" />
        </motion.a>

        <motion.a
          href={socialLinks.linkedin}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-secondary/50 hover:bg-secondary text-sm font-medium transition-colors"
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
        >
          <Linkedin className="h-4 w-4" />
          LinkedIn
          <ExternalLink className="h-3 w-3 text-muted-foreground" />
        </motion.a>

        <motion.a
          href={`mailto:${socialLinks.email}`}
          className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-secondary/50 hover:bg-secondary text-sm font-medium transition-colors"
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
        >
          <Mail className="h-4 w-4" />
          Email
        </motion.a>
      </div>

      {/* Resume Button */}
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.5 }}
      >
        <Button
          asChild
          className="w-full sm:w-auto bg-primary hover:bg-primary/90 text-primary-foreground"
        >
          <a href={resume.downloadUrl} download>
            <Download className="h-4 w-4 mr-2" />
            Download Resume
          </a>
        </Button>
      </motion.div>
    </motion.div>
  );
}
