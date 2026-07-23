"use client";

import { motion, useReducedMotion } from "motion/react";
import {
  GithubLogoIcon,
  LinkedinLogoIcon,
  EnvelopeSimpleIcon,
  ArrowRightIcon,
} from "@phosphor-icons/react";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { EMAIL, SOCIALS } from "@/data/socials";

const ICON_MAP: Record<string, React.ReactNode> = {
  GithubLogo: <GithubLogoIcon size={20} weight="fill" />,
  LinkedinLogo: <LinkedinLogoIcon size={20} weight="fill" />,
  EnvelopeSimple: <EnvelopeSimpleIcon size={20} weight="fill" />,
};

export function ContactSection() {
  const reduce = useReducedMotion();

  return (
    <section
      id="contact"
      aria-labelledby="contact-heading"
      className="bg-zinc-900/50 py-24"
    >
      <Container>
        <div className="relative overflow-hidden rounded-2xl border border-zinc-800 bg-zinc-900 px-8 py-16 text-center md:px-16">
          {/* Background glow */}
          <div
            aria-hidden
            className="pointer-events-none absolute left-1/2 top-0 h-72 w-72 -translate-x-1/2 rounded-full bg-[#00D4FF]/6 blur-3xl"
          />

          <div className="relative flex flex-col items-center gap-6">
            <motion.h2
              id="contact-heading"
              initial={reduce ? false : { opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.5 }}
              transition={{ duration: 0.6, ease: "easeOut" }}
              className="text-4xl font-semibold tracking-tight text-zinc-100 md:text-5xl"
            >
              Let&apos;s build something.
            </motion.h2>

            <motion.p
              initial={reduce ? false : { opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.5 }}
              transition={{ duration: 0.55, delay: 0.1, ease: "easeOut" }}
              className="max-w-[55ch] text-base leading-relaxed text-zinc-400"
            >
              Currently seeking a Full Stack Developer opportunity.
              If you're looking for a passionate developer who enjoys learning and building modern web applications,
              I'd love to hear from you.
            </motion.p>

            <motion.div
              initial={reduce ? false : { opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.5 }}
              transition={{ duration: 0.5, delay: 0.2, ease: "easeOut" }}
              className="flex flex-wrap items-center justify-center gap-3 pt-2"
            >
              <Button href={`mailto:${EMAIL}`} variant="primary" external>
                Send a message
                <ArrowRightIcon size={16} weight="bold" />
              </Button>

              {/* Social icons */}
              <nav aria-label="Social contact links" className="flex gap-2">
                {SOCIALS.map(({ label, href, icon }) => (
                  <a
                    key={label}
                    href={href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={label}
                    className="flex items-center justify-center rounded-full border border-zinc-700 bg-zinc-800 p-3 text-zinc-400 transition-colors hover:border-zinc-500 hover:text-zinc-100"
                  >
                    {ICON_MAP[icon]}
                  </a>
                ))}
              </nav>
            </motion.div>
          </div>
        </div>
      </Container>
    </section>
  );
}
