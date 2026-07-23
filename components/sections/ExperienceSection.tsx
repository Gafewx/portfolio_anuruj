"use client";

import { motion, useReducedMotion } from "motion/react";
import {
  BriefcaseIcon,
  GraduationCapIcon,
  MapPinIcon,
  CalendarBlankIcon,
} from "@phosphor-icons/react";
import { Container } from "@/components/ui/Container";
import { SectionTitle } from "@/components/ui/SectionTitle";
import { TechBadge } from "@/components/project/TechBadge";
import { WORK_EXPERIENCE, EDUCATION } from "@/data/experience";

const EMPLOYMENT_TYPE_COLOR: Record<string, string> = {
  "Full-time": "text-[#00D4FF] bg-[#00D4FF]/10 border-[#00D4FF]/20",
  Internship: "text-violet-400 bg-violet-400/10 border-violet-400/20",
  "Part-time": "text-amber-400 bg-amber-400/10 border-amber-400/20",
  Contract: "text-emerald-400 bg-emerald-400/10 border-emerald-400/20",
};

export function ExperienceSection() {
  const reduce = useReducedMotion();

  return (
    <section
      id="experience"
      aria-labelledby="experience-heading"
      className="bg-zinc-900/30 py-24"
    >
      <Container>
        <motion.div
          initial={reduce ? false : { opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.55, ease: "easeOut" }}
          className="mb-14"
        >
          <SectionTitle title="Experience & Education" id="experience-heading" />
        </motion.div>

        <div className="grid gap-12 lg:grid-cols-[1fr_380px] lg:gap-16">
          {/* ── Left: Work Experience Timeline ── */}
          <div>
            <div className="mb-8 flex items-center gap-2.5">
              <BriefcaseIcon size={16} weight="fill" className="text-[#00D4FF]" />
              <span className="text-sm font-semibold uppercase tracking-widest text-zinc-500">
                Work Experience
              </span>
            </div>

            {/* Timeline */}
            <div className="relative">
              {/* Vertical rule */}
              <div className="absolute left-[7px] top-3 h-[calc(100%-2.5rem)] w-px bg-zinc-800" />

              <ol className="flex flex-col gap-0">
                {WORK_EXPERIENCE.map((exp, i) => (
                  <motion.li
                    key={`${exp.company}-${i}`}
                    initial={reduce ? false : { opacity: 0, x: -16 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true, amount: 0.3 }}
                    transition={{
                      duration: 0.55,
                      delay: i * 0.1,
                      ease: "easeOut",
                    }}
                    className="relative pb-10 pl-9"
                  >
                    {/* Timeline dot */}
                    <span
                      aria-hidden
                      className="absolute left-0 top-[5px] flex h-4 w-4 items-center justify-center rounded-full border-2 border-[#00D4FF] bg-zinc-950 shadow-[0_0_8px_rgba(0,212,255,0.4)]"
                    >
                      <span className="h-1.5 w-1.5 rounded-full bg-[#00D4FF]" />
                    </span>

                    {/* Card */}
                    <div className="rounded-xl border border-zinc-800 bg-zinc-900 p-5 transition-colors hover:border-zinc-700">
                      {/* Header row */}
                      <div className="mb-3 flex flex-wrap items-start justify-between gap-2">
                        <div>
                          <h3 className="text-base font-semibold text-zinc-100">
                            {exp.title}
                          </h3>
                          <p className="mt-0.5 text-sm text-zinc-400">
                            {exp.company}
                          </p>
                        </div>
                        <span
                          className={`inline-flex items-center rounded-full border px-2.5 py-1 text-xs font-medium ${EMPLOYMENT_TYPE_COLOR[exp.employmentType]
                            }`}
                        >
                          {exp.employmentType}
                        </span>
                      </div>

                      {/* Meta */}
                      <div className="mb-4 flex flex-wrap gap-3 text-xs text-zinc-500">
                        <span className="flex items-center gap-1">
                          <CalendarBlankIcon size={12} />
                          {exp.startDate} &ndash; {exp.endDate}
                        </span>
                        <span className="flex items-center gap-1">
                          <MapPinIcon size={12} />
                          {exp.location}
                        </span>
                      </div>

                      {/* Bullet points */}
                      <ul className="mb-4 flex flex-col gap-1.5">
                        {exp.description.map((point) => (
                          <li
                            key={point}
                            className="flex gap-2 text-sm leading-relaxed text-zinc-400"
                          >
                            <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-[#00D4FF]" />
                            {point}
                          </li>
                        ))}
                      </ul>

                      {/* Tech stack */}
                      {exp.techStack && exp.techStack.length > 0 && (
                        <div className="flex flex-wrap gap-1.5">
                          {exp.techStack.map((tech) => (
                            <TechBadge key={tech} label={tech} />
                          ))}
                        </div>
                      )}
                    </div>
                  </motion.li>
                ))}
              </ol>
            </div>
          </div>

          {/* ── Right: Education ── */}
          <div>
            <div className="mb-8 flex items-center gap-2.5">
              <GraduationCapIcon size={16} weight="fill" className="text-[#00D4FF]" />
              <span className="text-sm font-semibold uppercase tracking-widest text-zinc-500">
                Education
              </span>
            </div>

            <div className="flex flex-col gap-4">
              {EDUCATION.map((edu, i) => (
                <motion.div
                  key={edu.institution}
                  initial={reduce ? false : { opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.4 }}
                  transition={{
                    duration: 0.55,
                    delay: i * 0.1,
                    ease: "easeOut",
                  }}
                  className="rounded-xl border border-zinc-800 bg-zinc-900 p-6"
                >
                  {/* Degree */}
                  <h3 className="mb-1 text-sm font-semibold text-zinc-100">
                    {edu.degree}
                  </h3>
                  <p className="text-sm font-medium text-[#00D4FF]">
                    {edu.institution}
                  </p>

                  {/* Meta */}
                  <div className="mt-2 flex flex-wrap gap-3 text-xs text-zinc-500">
                    <span className="flex items-center gap-1">
                      <CalendarBlankIcon size={12} />
                      {edu.startDate} &ndash; {edu.endDate}
                    </span>
                    <span className="flex items-center gap-1">
                      <MapPinIcon size={12} />
                      {edu.location}
                    </span>
                  </div>

                  {/* GPA */}
                  {edu.gpa && (
                    <div className="mt-3 inline-flex items-center gap-1.5 rounded-full border border-zinc-700 bg-zinc-800 px-3 py-1 text-xs text-zinc-300">
                      GPA &nbsp;
                      <span className="font-semibold text-zinc-100">
                        {edu.gpa}
                      </span>
                    </div>
                  )}

                  {/* Highlights */}
                  {edu.highlights && edu.highlights.length > 0 && (
                    <ul className="mt-4 flex flex-col gap-2">
                      {edu.highlights.map((h) => (
                        <li
                          key={h}
                          className="flex gap-2 text-sm leading-relaxed text-zinc-400"
                        >
                          <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-zinc-600" />
                          {h}
                        </li>
                      ))}
                    </ul>
                  )}
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
