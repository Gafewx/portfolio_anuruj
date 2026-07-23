"use client";

import { useState } from "react";
import { motion, useReducedMotion } from "motion/react";
import Image from "next/image";
import { DownloadSimpleIcon } from "@phosphor-icons/react";
import { Container } from "@/components/ui/Container";
import { SectionTitle } from "@/components/ui/SectionTitle";
import { Button } from "@/components/ui/Button";
import { ImageLightbox, LightboxTrigger } from "@/components/ui/ImageLightbox";

const STATS = [
  { value: "4+", label: "Projects Built" },
  { value: "1", label: "Production Project" },
  { value: "10+", label: "Technologies Used" },
];

const ABOUT_IMAGE = "/images/profile_about.jpg"

export function AboutSection() {
  const reduce = useReducedMotion();
  const [lightboxOpen, setLightboxOpen] = useState(false);

  return (
    <section
      id="about"
      aria-labelledby="about-heading"
      className="bg-zinc-950 py-24"
    >
      <Container>
        {/* 
          Desktop: content left (1fr) | photo right (260px)
          Mobile:  stacked — content first, no photo (hero already shows it)
        */}
        <div className="grid gap-12 lg:grid-cols-[1fr_260px] lg:items-start lg:gap-16">
          {/* ── Left: all text content ── */}
          <motion.div
            initial={reduce ? false : { opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.4 }}
            transition={{ duration: 0.65, ease: "easeOut" }}
            className="flex flex-col gap-6"
          >
            <SectionTitle title="About me" id="about-heading" />

            <p className="max-w-[55ch] text-base leading-relaxed text-zinc-400">
              Computer Science graduate with hands-on experience in frontend
              development and backend exposure. Skilled in building responsive
              web applications using React, Next.js, JavaScript, and modern web
              technologies. Experienced in API integration, developing RESTful
              APIs using Node.js and NestJS, and working with SQL databases. A
              fast learner with strong problem-solving skills, passionate about
              technology, and seeking a developer role.
            </p>

            {/* Download CV */}
            <div>
              <Button
                href="/cv.pdf"
                variant="ghost"
                external
                className="group"
              >
                <DownloadSimpleIcon
                  size={16}
                  weight="bold"
                  className="transition-transform group-hover:translate-y-0.5"
                />
                Download CV
              </Button>
            </div>

            {/* Stats row */}
            <div className="flex flex-wrap gap-8 border-t border-zinc-800 pt-6">
              {STATS.map(({ value, label }, i) => (
                <motion.div
                  key={label}
                  initial={reduce ? false : { opacity: 0, y: 12 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.5 }}
                  transition={{
                    duration: 0.45,
                    delay: i * 0.08,
                    ease: "easeOut",
                  }}
                  className="flex flex-col gap-0.5"
                >
                  <span className="font-mono text-3xl font-semibold tracking-tight text-zinc-100">
                    {value}
                  </span>
                  <span className="text-xs text-zinc-500">{label}</span>
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* ── Right: profile photo (desktop only) ── */}
          <motion.div
            initial={reduce ? false : { opacity: 0, x: 24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.65, delay: 0.1, ease: "easeOut" }}
            className="relative hidden lg:block"
          >
            <LightboxTrigger onClick={() => setLightboxOpen(true)}>
              {/* Portrait frame */}
              <div className="relative aspect-[3/4] w-full overflow-hidden rounded-2xl border border-zinc-800 bg-zinc-900 shadow-xl">
                <Image
                  src={ABOUT_IMAGE}
                  alt="Anuruj Sudsakorn — Full Stack Developer"
                  fill
                  className="object-cover object-top transition-transform duration-500 group-hover:scale-[1.03]"
                  sizes="560px"
                />
                {/* Subtle cyan ring */}
                <div className="absolute inset-0 rounded-2xl ring-1 ring-inset ring-[#00D4FF]/10" />
                {/* Gradient overlay at bottom with name */}
                <div className="absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-zinc-950/80 to-transparent" />
                <div className="absolute bottom-4 left-4">
                  <p className="text-xs font-semibold text-zinc-100">
                    Anuruj Sudsakorn
                  </p>
                  <p className="text-xs text-zinc-400">Full Stack Developer</p>
                </div>
              </div>
            </LightboxTrigger>
          </motion.div>
        </div>
      </Container>

      {/* Lightbox */}
      <ImageLightbox
        src={ABOUT_IMAGE}
        alt="Anuruj Sudsakorn — Full Stack Developer"
        open={lightboxOpen}
        onClose={() => setLightboxOpen(false)}
      />
    </section>
  );
}
