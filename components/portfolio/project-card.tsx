"use client";

import { useMemo, useState } from "react";
import { motion } from "framer-motion";
import { Github, ExternalLink, Folder } from "lucide-react";
import Image from "next/image";
import { projects as rawProjects } from "@/lib/site-content";

type ProjectFilter = "all" | "website" | "ml" | "networks" | "daa";

type RawProject = (typeof rawProjects)[number];

type Project = {
  id: number;
  title: string;
  description: string;
  image?: string;
  techStack?: string[];
  github?: string;
  demo?: string;
  category?: RawProject["category"];
  featured: boolean;
};

function getCategories(project: { category?: string | string[] }) {
  if (!project.category) return [];
  return Array.isArray(project.category) ? project.category : [project.category];
}

export function ProjectsDisplay() {
  const [filter, setFilter] = useState<ProjectFilter>("all");

  const projects: Project[] = useMemo(
    () =>
      rawProjects.map((project, index) => ({
        id: index + 1,
        title: project.title,
        description: project.description,
        image: project.image,
        techStack: project.tech,
        github: project.github,
        demo: project.demo,
        category: project.category,
        featured: project.featured ?? false,
      })),
    []
  );

  const filteredProjects: Project[] = useMemo(
    () =>
      projects.filter((project: Project) => {
        if (filter === "all") return true;
        const categories = getCategories(project).map((c) => c.toLowerCase());

        if (filter === "website") {
          return categories.includes("website");
        }

        if (filter === "ml") {
          return (
            categories.includes("dl & ml") ||
            categories.includes("ml") ||
            categories.includes("machine learning")
          );
        }

        if (filter === "networks") {
          return categories.includes("networks");
        }

        if (filter === "daa") {
          return categories.includes("daa");
        }

        return true;
      }),
    [projects, filter]
  );

  const filters: { id: ProjectFilter; label: string }[] = [
    { id: "all", label: "All" },
    { id: "website", label: "Website" },
    { id: "ml", label: "ML" },
    { id: "networks", label: "Networks" },
    { id: "daa", label: "DAA" },
  ];

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="space-y-4"
    >
      <p className="text-sm text-foreground/90 mb-4">
        Here are some of my featured projects. Each one represents a unique
        challenge and learning experience. Choose a category to explore
        specific work.
      </p>

      <div className="flex flex-wrap gap-2 mb-2">
        {filters.map((option) => (
          <button
            key={option.id}
            type="button"
            onClick={() => setFilter(option.id)}
            className={`px-3 py-1.5 text-xs sm:text-sm rounded-full border transition-all ${
              filter === option.id
                ? "bg-primary text-primary-foreground border-primary"
                : "bg-card text-muted-foreground border-border hover:border-primary/60 hover:text-primary"
            }`}
          >
            {option.label}
          </button>
        ))}
      </div>

      <div className="grid gap-4">
        {filteredProjects.map((project: Project, index: number) => (
          <motion.div
            key={project.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.1 }}
            className="group relative rounded-xl bg-secondary/30 border border-border overflow-hidden hover:border-primary/50 transition-all duration-300"
          >
            <div className="flex flex-col sm:flex-row gap-4 p-4">
              {/* Project Icon/Image */}
              <div className="flex-shrink-0">
                <div className="h-16 w-16 rounded-xl bg-gradient-to-br from-primary/20 to-primary/5 border border-border flex items-center justify-center overflow-hidden">
                  {project.image ? (
                    <Image
                      src={project.image}
                      alt={project.title}
                      width={64}
                      height={64}
                      className="object-cover w-full h-full"
                    />
                  ) : (
                    <Folder className="h-8 w-8 text-primary" />
                  )}
                </div>
              </div>

              {/* Content */}
              <div className="flex-1 space-y-3">
                <div className="flex items-start justify-between gap-2">
                  <div>
                    <h3 className="font-semibold text-foreground group-hover:text-primary transition-colors">
                      {project.title}
                    </h3>
                    <p className="text-sm text-muted-foreground mt-1 line-clamp-2">
                      {project.description}
                    </p>
                  </div>
                  {getCategories(project).length > 0 && (
                    <div className="flex flex-wrap gap-1 justify-end">
                      {getCategories(project).map((cat) => (
                        <span
                          key={cat}
                          className="px-2 py-0.5 text-[10px] font-medium rounded-full bg-card border border-border text-muted-foreground"
                        >
                          {cat}
                        </span>
                      ))}
                    </div>
                  )}
                </div>

                {/* Tech Stack */}
                {project.techStack && (
                  <div className="flex flex-wrap gap-2">
                    {project.techStack.map((tech: string) => (
                      <span
                        key={tech}
                        className="px-2 py-0.5 text-xs font-medium rounded-md bg-card border border-border text-muted-foreground"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                )}

                {/* Links */}
                <div className="flex flex-wrap gap-3 pt-1">
                  {project.github && (
                    <a
                      href={project.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 text-sm text-muted-foreground hover:text-primary transition-colors"
                    >
                      <Github className="h-4 w-4" />
                      Code
                    </a>
                  )}
                  {project.demo && (
                    <a
                      href={project.demo}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 text-sm text-muted-foreground hover:text-primary transition-colors"
                    >
                      <ExternalLink className="h-4 w-4" />
                      Demo
                    </a>
                  )}
                </div>
              </div>
            </div>

            {/* Hover Effect */}
            <div className="absolute inset-0 bg-gradient-to-r from-primary/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none" />
          </motion.div>
        ))}
      </div>
    </motion.div>
  );
}