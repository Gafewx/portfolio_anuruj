"use client";

import { motion, useReducedMotion } from "motion/react";
import { Container } from "@/components/ui/Container";
import { SectionTitle } from "@/components/ui/SectionTitle";
import { SKILLS } from "@/data/skills";

export function SkillsSection() {
  const reduce = useReducedMotion();

  return (
    <section
      id="skills"
      aria-labelledby="skills-heading"
      className="bg-zinc-950 py-24"
    >
      <Container>
        <motion.div
          initial={reduce ? false : { opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.55, ease: "easeOut" }}
          className="mb-12"
        >
          <SectionTitle title="Skills & tools" id="skills-heading" />
        </motion.div>

        <div className="flex flex-col gap-8">
          {SKILLS.map(({ category, skills }, catIndex) => (
            <motion.div
              key={category}
              initial={reduce ? false : { opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{
                duration: 0.5,
                delay: catIndex * 0.08,
                ease: "easeOut",
              }}
              className="flex flex-col gap-3 sm:flex-row sm:items-start sm:gap-8"
            >
              {/* Category label */}
              <span className="w-24 shrink-0 font-mono text-xs font-medium uppercase tracking-widest text-zinc-600 my-2">
                {category}
              </span>

              {/* Skill pills */}
              <div className="flex flex-wrap gap-2">
                {skills.map((skill, skillIndex) => (
                  <motion.span
                    key={skill}
                    initial={reduce ? false : { opacity: 0, scale: 0.9 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true, amount: 0.5 }}
                    transition={{
                      duration: 0.35,
                      delay: catIndex * 0.06 + skillIndex * 0.04,
                      ease: "easeOut",
                    }}
                    className="inline-flex items-center rounded-full border border-zinc-800 bg-zinc-900 px-4 py-1.5 text-sm text-zinc-300 transition-colors hover:border-[#00D4FF]/40 hover:bg-[#00D4FF]/5 hover:text-[#00D4FF]"
                  >
                    {skill}
                  </motion.span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </Container>
    </section>
  );
}
