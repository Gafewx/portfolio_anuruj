"use client";

import { motion, useReducedMotion } from "motion/react";
import Image from "next/image";
import {
  GithubLogoIcon,
  LinkedinLogoIcon,
  EnvelopeSimpleIcon,
  ArrowDownIcon,
} from "@phosphor-icons/react";

const HERO_IMAGE = "/images/profile_hero4.png";

const SOCIAL_LINKS = [
  {
    label: "GitHub",
    href: "https://github.com/Gafewx",
    Icon: GithubLogoIcon,
  },
  {
    label: "LinkedIn",
    href: "https://www.linkedin.com/in/anuruj-sudsakorn-505146407/",
    Icon: LinkedinLogoIcon,
  },
  {
    label: "Email",
    href: "mailto:anuruj.sud@gmail.com",
    Icon: EnvelopeSimpleIcon,
  },
];

export function HeroSection() {
  const reduce = useReducedMotion();

  const fadeIn = (delay = 0) =>
    reduce
      ? {}
      : ({
        initial: { opacity: 0, y: 18 },
        animate: { opacity: 1, y: 0 },
        transition: { duration: 0.65, delay, ease: "easeOut" },
      } as const);

  return (
    <section
      id="hero"
      className="relative h-[100dvh] w-full overflow-hidden bg-zinc-950 pt-16"
      aria-label="Hero"
    >
      {/* Centered glow orb behind photo */}
      <div
        aria-hidden
        className="pointer-events-none absolute left-1/2 top-1/2 h-[700px] w-[480px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#00D4FF]/8 blur-[130px]"
      />

      {/* ── Vertical social icons — desktop left strip ── */}
      <motion.aside
        {...fadeIn(1)}
        className="absolute left-6 top-1/2 z-20 hidden -translate-y-1/2 flex-col items-center gap-5 lg:flex"
        aria-label="Social links"
      >
        {SOCIAL_LINKS.map(({ label, href, Icon }) => (
          <a
            key={label}
            href={href}
            target={href.startsWith("mailto") ? undefined : "_blank"}
            rel="noopener noreferrer"
            aria-label={label}
            className="text-zinc-600 transition-colors hover:text-[#00D4FF]"
          >
            <Icon size={17} weight="regular" />
          </a>
        ))}
        <span className="mt-2 h-14 w-px bg-zinc-800" />
      </motion.aside>

      {/* ── Desktop: 3-column grid ── */}
      <div className="relative hidden h-full grid-cols-[1fr_auto_1fr] items-stretch pl-24 pr-16 lg:grid">

        <div className="flex flex-col justify-center gap-3">
          <motion.p
            {...fadeIn(0.1)}
            className="font-mono text-sm tracking-widest text-[#00D4FF]"
          >
            Hello, I&rsquo;m
          </motion.p>
          <motion.h1
            {...fadeIn(0.2)}
            className="text-[clamp(3.5rem,6vw,5.5rem)] font-bold leading-[1.05] tracking-tight text-zinc-100"
          >
            Anuruj
            <br />
            Sudsakorn
            <span className="text-[#00D4FF]">.</span>
          </motion.h1>
        </div>

        {/* Center — photo (flush to bottom, standing-up reveal) */}
        <div className="relative mx-6 flex h-full w-[360px] shrink-0 items-end xl:w-[760px]">
          {/* Clip mask: reveals from bottom edge upward */}
          <motion.div
            className="relative h-[100%] w-full overflow-hidden"
            initial={reduce ? false : { clipPath: "inset(100% 0% 0% 0%)" }}
            animate={{ clipPath: "inset(0% 0% 0% 0%)" }}
            transition={{
              duration: 1.1,
              delay: 0.25,
              ease: [0.22, 1, 0.36, 1],
            }}
          >
            {/* Image rises upward while the clip unmasks it */}
            <motion.div
              className="relative h-[100%] w-full"
              initial={reduce ? false : { y: "18%", opacity: 0.6 }}
              animate={{ y: "0%", opacity: 1 }}
              transition={{
                duration: 1.1,
                delay: 0.25,
                ease: [0.22, 1, 0.36, 1],
              }}
            >
              <Image
                src={HERO_IMAGE}
                alt="Anuruj Sudsakorn"
                fill
                priority
                className="object-contain object-bottom"
                sizes="1000px"
              />
            </motion.div>
          </motion.div>
        </div>

        {/* Right — role */}
        <div className="flex flex-col items-end justify-center gap-3 text-right">
          <motion.p
            {...fadeIn(0.1)}
            className="font-mono text-sm tracking-widest text-zinc-500"
          >
            Role
          </motion.p>
          <motion.div {...fadeIn(0.25)} className="flex flex-col items-end">
            {/* Outline stroke text */}
            <span
              className="block text-[clamp(3.5rem,6vw,5.5rem)] font-bold leading-[1.05] tracking-tight"
              style={{ WebkitTextStroke: "1.5px #00D4FF", color: "transparent" }}
              aria-hidden
            >
              Full Stack
            </span>
            {/* Screen reader only full text */}
            <span className="sr-only">Developer</span>
            <span className="block text-[clamp(3.5rem,6vw,5.5rem)] font-bold leading-[1.05] tracking-tight text-zinc-100">
              Developer
              <span className="text-[#00D4FF]">.</span>
            </span>
          </motion.div>
        </div>
      </div>

      {/* ── Mobile fallback layout ── */}
      <div className="flex h-full flex-col items-center justify-center gap-6 px-6 pt-8 lg:hidden">
        <div className="text-center">
          <p className="mb-2 font-mono text-xs tracking-widest text-[#00D4FF]">
            Hello, I&rsquo;m
          </p>
          <h1 className="text-5xl font-bold tracking-tight text-zinc-100">
            Anuruj<br />
            Sudsakorn<span className="text-[#00D4FF]">.</span>
          </h1>
          <p className="mt-2 text-base text-zinc-400">Full Stack Developer</p>
        </div>
        {/* Mobile photo — same standing-up emergence */}
        <motion.div
          className="relative h-64 w-48 shrink-0 overflow-hidden"
          initial={reduce ? false : { clipPath: "inset(100% 0% 0% 0%)" }}
          animate={{ clipPath: "inset(0% 0% 0% 0%)" }}
          transition={{
            duration: 1.0,
            delay: 0.3,
            ease: [0.22, 1, 0.36, 1],
          }}
        >
          <motion.div
            className="relative h-full w-full"
            initial={reduce ? false : { y: "18%", opacity: 0.6 }}
            animate={{ y: "0%", opacity: 1 }}
            transition={{
              duration: 1.0,
              delay: 0.3,
              ease: [0.22, 1, 0.36, 1],
            }}
          >
            <Image
              src={HERO_IMAGE}
              alt="Anuruj Sudsakorn"
              fill
              priority
              className="object-contain object-bottom"
              sizes="192px"
            />
          </motion.div>
        </motion.div>
        {/* Mobile social icons horizontal */}
        <div className="flex items-center gap-5">
          {SOCIAL_LINKS.map(({ label, href, Icon }) => (
            <a
              key={label}
              href={href}
              target={href.startsWith("mailto") ? undefined : "_blank"}
              rel="noopener noreferrer"
              aria-label={label}
              className="text-zinc-500 transition-colors hover:text-[#00D4FF]"
            >
              <Icon size={20} weight="regular" />
            </a>
          ))}
        </div>
      </div>

      {/* ── Resume link — bottom right ── */}
      <motion.div
        {...fadeIn(1.1)}
        className="absolute bottom-8 right-8 z-20"
      >
        <a
          href="/resume.pdf"
          download
          className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.15em] text-zinc-500 transition-colors hover:text-[#00D4FF]"
        >
          Resume
          <span className="h-px w-6 bg-current transition-all" />
        </a>
      </motion.div>

      {/* ── Scroll hint — bottom center ── */}
      <motion.div
        initial={reduce ? false : { opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1, delay: 1.3 }}
        className="absolute bottom-8 left-1/2 z-20 -translate-x-1/2"
      >
        <a
          href="#about"
          aria-label="Scroll to About"
          className="flex flex-col items-center gap-1.5 text-zinc-700 transition-colors hover:text-zinc-400"
        >
          <motion.span
            animate={{ y: [0, 5, 0] }}
            transition={{ duration: 1.6, repeat: Infinity, ease: "easeInOut" }}
          >
            <ArrowDownIcon size={14} weight="bold" />
          </motion.span>
        </a>
      </motion.div>
    </section>
  );
}
