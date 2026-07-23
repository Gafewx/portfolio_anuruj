"use client";

import { motion, useReducedMotion } from "motion/react";
import { Container } from "@/components/ui/Container";
import { SectionTitle } from "@/components/ui/SectionTitle";
import { ProjectCard } from "@/components/project/ProjectCard";
import { PROJECTS } from "@/data/projects";

export function ProjectsSection() {
  const reduce = useReducedMotion();
  const featured = PROJECTS.find((p) => p.featured)!;
  const rest = PROJECTS.filter((p) => !p.featured);

  return (
    <section
      id="projects"
      aria-labelledby="projects-heading"
      className="bg-zinc-900/40 py-24"
    >
      <Container>
        <motion.div
          initial={reduce ? false : { opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.55, ease: "easeOut" }}
          className="mb-12 flex flex-col gap-3"
        >
          <SectionTitle title="Selected work" id="projects-heading" />
          <p className="text-sm text-zinc-500">
            Websites and applications I have designed and built.
          </p>
        </motion.div>

        {/* Bento grid */}
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
          {/* Featured — spans 2 cols on large screens */}
          <motion.div
            initial={reduce ? false : { opacity: 0, y: 28 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.65, ease: "easeOut" }}
            className="lg:col-span-2"
          >
            <ProjectCard project={featured} featured className="h-full" />
          </motion.div>

          {/* First of rest */}
          <motion.div
            initial={reduce ? false : { opacity: 0, y: 28 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.65, delay: 0.06, ease: "easeOut" }}
          >
            <ProjectCard project={rest[0]} className="h-full" />
          </motion.div>

          {/* Remaining cards */}
          {rest.slice(1).map((project, i) => (
            <motion.div
              key={project.slug}
              initial={reduce ? false : { opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{
                duration: 0.55,
                delay: 0.1 + i * 0.06,
                ease: "easeOut",
              }}
            >
              <ProjectCard project={project} className="h-full" />
            </motion.div>
          ))}
        </div>
      </Container>
    </section>
  );
}
