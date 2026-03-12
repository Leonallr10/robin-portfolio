"use client";

import { motion } from "framer-motion";
import { MapPin, Heart, Rocket, Code2 } from "lucide-react";
import { portfolioData } from "@/lib/portfolio-data";
import Image from "next/image";

export function AboutSection() {
  const { profile } = portfolioData;

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="space-y-6"
    >
      {/* Profile Section */}
      <div className="flex flex-col sm:flex-row gap-4">
        <motion.div
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ delay: 0.1 }}
          className="flex-shrink-0"
        >
          <div className="h-24 w-24 rounded-2xl bg-gradient-to-br from-primary/20 to-primary/5 border border-border overflow-hidden">
            <Image
              src={profile.avatar}
              alt={profile.name}
              width={96}
              height={96}
              className="object-cover w-full h-full"
            />
          </div>
        </motion.div>

        <div className="space-y-2">
          <h2 className="text-xl font-bold text-foreground">{profile.name}</h2>
          <p className="text-primary font-medium">{profile.role}</p>
          <div className="flex items-center gap-1.5 text-muted-foreground text-sm">
            <MapPin className="h-4 w-4" />
            <span>{profile.location}</span>
          </div>
        </div>
      </div>

      {/* Bio */}
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2 }}
        className="p-4 rounded-xl bg-secondary/30 border border-border"
      >
        <p className="text-sm leading-relaxed text-foreground/90">
          {profile.bio}
        </p>
      </motion.div>

      {/* Info Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="p-4 rounded-xl bg-secondary/30 border border-border"
        >
          <div className="flex items-center gap-3 mb-2">
            <div className="h-8 w-8 rounded-lg bg-primary/20 flex items-center justify-center">
              <Rocket className="h-4 w-4 text-primary" />
            </div>
            <h3 className="font-medium text-foreground">Career Focus</h3>
          </div>
          <p className="text-sm text-muted-foreground">
            Building intelligent systems that scale and solve real-world problems with cutting-edge AI/ML technologies.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="p-4 rounded-xl bg-secondary/30 border border-border"
        >
          <div className="flex items-center gap-3 mb-2">
            <div className="h-8 w-8 rounded-lg bg-primary/20 flex items-center justify-center">
              <Code2 className="h-4 w-4 text-primary" />
            </div>
            <h3 className="font-medium text-foreground">Tech Passion</h3>
          </div>
          <p className="text-sm text-muted-foreground">
            Constantly exploring new technologies, contributing to open source, and sharing knowledge with the community.
          </p>
        </motion.div>
      </div>

      {/* Interests */}
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.5 }}
      >
        <div className="flex items-center gap-2 mb-3">
          <Heart className="h-4 w-4 text-primary" />
          <h3 className="font-medium text-foreground text-sm">Interests</h3>
        </div>
        <div className="flex flex-wrap gap-2">
          {profile.interests.map((interest, index) => (
            <motion.span
              key={interest}
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.5 + index * 0.1 }}
              className="px-3 py-1.5 text-sm font-medium rounded-lg bg-primary/10 text-primary border border-primary/20"
            >
              {interest}
            </motion.span>
          ))}
        </div>
      </motion.div>
    </motion.div>
  );
}
