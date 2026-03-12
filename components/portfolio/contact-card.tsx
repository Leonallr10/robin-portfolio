"use client";

import { motion } from "framer-motion";
import { Github, Linkedin, Mail, Globe, ExternalLink, Copy, Check } from "lucide-react";
import { portfolioData } from "@/lib/portfolio-data";
import { useState } from "react";

const socialConfig = [
  {
    key: "github",
    label: "GitHub",
    icon: Github,
    description: "Check out my open source projects",
    color: "from-gray-500/20 to-gray-500/5",
  },
  {
    key: "linkedin",
    label: "LinkedIn",
    icon: Linkedin,
    description: "Let's connect professionally",
    color: "from-blue-500/20 to-blue-500/5",
  },
  {
    key: "email",
    label: "Email",
    icon: Mail,
    description: "Reach out directly via email",
    color: "from-green-500/20 to-green-500/5",
    isEmail: true,
  },
  {
    key: "website",
    label: "Website",
    icon: Globe,
    description: "Visit my personal website",
    color: "from-purple-500/20 to-purple-500/5",
  },
];

export function ContactCard() {
  const { socialLinks, profile } = portfolioData;
  const [copiedEmail, setCopiedEmail] = useState(false);

  const copyEmail = async () => {
    await navigator.clipboard.writeText(socialLinks.email);
    setCopiedEmail(true);
    setTimeout(() => setCopiedEmail(false), 2000);
  };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="space-y-4"
    >
      <p className="text-sm text-foreground/90 mb-4">
        I&apos;m always open to new opportunities and interesting conversations. Feel free to reach out through any of these channels!
      </p>

      <div className="grid gap-3">
        {socialConfig.map((social, index) => {
          const Icon = social.icon;
          const link = socialLinks[social.key as keyof typeof socialLinks];
          if (!link) return null;

          const href = social.isEmail ? `mailto:${link}` : link;

          return (
            <motion.div
              key={social.key}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              className="group"
            >
              <a
                href={href}
                target={social.isEmail ? undefined : "_blank"}
                rel={social.isEmail ? undefined : "noopener noreferrer"}
                className="flex items-center gap-4 p-4 rounded-xl bg-secondary/30 border border-border hover:border-primary/50 transition-all duration-300"
              >
                <div
                  className={`flex-shrink-0 h-12 w-12 rounded-xl bg-gradient-to-br ${social.color} border border-border flex items-center justify-center group-hover:scale-110 transition-transform`}
                >
                  <Icon className="h-6 w-6 text-primary" />
                </div>

                <div className="flex-1 min-w-0">
                  <h3 className="font-semibold text-foreground group-hover:text-primary transition-colors">
                    {social.label}
                  </h3>
                  <p className="text-sm text-muted-foreground truncate">
                    {social.description}
                  </p>
                </div>

                {social.isEmail ? (
                  <button
                    onClick={(e) => {
                      e.preventDefault();
                      copyEmail();
                    }}
                    className="p-2 rounded-lg bg-card border border-border hover:bg-secondary transition-colors"
                    title="Copy email"
                  >
                    {copiedEmail ? (
                      <Check className="h-4 w-4 text-green-500" />
                    ) : (
                      <Copy className="h-4 w-4 text-muted-foreground" />
                    )}
                  </button>
                ) : (
                  <ExternalLink className="h-5 w-5 text-muted-foreground group-hover:text-primary transition-colors" />
                )}
              </a>
            </motion.div>
          );
        })}
      </div>

      {/* Quick Email Card */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.4 }}
        className="mt-6 p-4 rounded-xl bg-gradient-to-r from-primary/10 to-transparent border border-primary/20"
      >
        <div className="flex items-center gap-3">
          <div className="h-10 w-10 rounded-full bg-primary/20 flex items-center justify-center">
            <Mail className="h-5 w-5 text-primary" />
          </div>
          <div>
            <p className="text-sm font-medium text-foreground">Prefer email?</p>
            <p className="text-sm text-primary">{socialLinks.email}</p>
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
}
