"use client";

import { motion } from "motion/react";
import { ArrowSquareOutIcon } from "@phosphor-icons/react";
import Link from "next/link";
import Image from "next/image";
import { TechBadge } from "@/components/project/TechBadge";
import type { Project } from "@/types";
import { cn } from "@/lib/utils";

type ProjectCardProps = {
  project: Project;
  featured?: boolean;
  className?: string;
};

export function ProjectCard({
  project,
  featured = false,
  className,
}: ProjectCardProps) {
  return (
    <motion.article
      className={cn(
        "group relative flex flex-col overflow-hidden rounded-xl border border-zinc-800 bg-zinc-900",
        className
      )}
      whileHover={{ y: -2 }}
      transition={{ type: "spring", stiffness: 300, damping: 28 }}
    >
      {/* Image */}
      <div
        className={cn(
          "relative w-full overflow-hidden",
          featured ? "h-64 md:h-80" : "h-44"
        )}
      >
        <Image
          src={project.image}
          alt={`${project.title} project screenshot`}
          fill
          className="object-cover transition-transform duration-500 group-hover:scale-105"
          sizes={
            featured
              ? "(max-width: 768px) 100vw, 66vw"
              : "(max-width: 768px) 100vw, 33vw"
          }
        />
      </div>

      {/* Content */}
      <div className="flex flex-1 flex-col gap-3 p-5">
        <div className="flex items-start justify-between gap-2">
          <h3 className="text-base font-semibold text-zinc-100">
            {project.title}
          </h3>
          <span className="shrink-0 text-xs font-medium text-zinc-500">
            {project.year}
          </span>
        </div>

        <p className="text-sm leading-relaxed text-zinc-400">
          {project.description}
        </p>

        <div className="flex flex-wrap gap-1.5 pt-1">
          {project.techStack.slice(0, featured ? 5 : 3).map((tech) => (
            <TechBadge key={tech} label={tech} />
          ))}
        </div>
      </div>

      {/* Action bar — always visible */}
      <div className="flex items-center justify-between gap-3 border-t border-zinc-800 px-5 py-3">
        <Link
          href={`/projects/${project.slug}`}
          className="text-sm font-medium text-[#00D4FF] transition-colors hover:text-[#00D4FF]/80"
        >
          Case Study &rarr;
        </Link>
        <a
          href={project.url}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`Open ${project.title} live site`}
          className="flex items-center gap-1 text-xs text-zinc-500 transition-colors hover:text-zinc-300"
        >
          <ArrowSquareOutIcon size={13} weight="bold" />
          Live
        </a>
      </div>
    </motion.article>
  );
}
