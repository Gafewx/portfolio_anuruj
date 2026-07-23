"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { ListIcon, XIcon, DownloadSimpleIcon } from "@phosphor-icons/react";
import { Container } from "@/components/ui/Container";
import { Button } from "@/components/ui/Button";
import { useActiveSection } from "@/hooks/useActiveSection";
import { cn } from "@/lib/utils";

const NAV_LINKS = [
  { label: "About", href: "#about" },
  { label: "Experience", href: "#experience" },
  { label: "Projects", href: "#projects" },
  { label: "Skills", href: "#skills" },
  { label: "Contact", href: "#contact" },
];

export function Navbar() {
  const [open, setOpen] = useState(false);
  const activeSection = useActiveSection();

  return (
    <header className="fixed inset-x-0 top-0 z-50 h-16 border-b border-zinc-800/60 bg-zinc-950/80 backdrop-blur-md">
      <Container className="flex h-full items-center justify-between">
        {/* Logo */}
        <a
          href="#"
          className="font-mono text-sm font-semibold tracking-tight text-zinc-100 transition-colors hover:text-[#00D4FF]"
          aria-label="Go to top"
        >
          anuruj<span className="text-[#00D4FF]">.</span>
        </a>

        {/* Desktop nav */}
        <nav
          aria-label="Main navigation"
          className="hidden items-center gap-1 md:flex"
        >
          {NAV_LINKS.map(({ label, href }) => {
            const id = href.slice(1);
            const isActive = activeSection === id;
            return (
              <a
                key={label}
                href={href}
                aria-current={isActive ? "location" : undefined}
                className={cn(
                  "relative rounded-md px-4 py-2 text-sm transition-colors",
                  isActive
                    ? "text-[#00D4FF]"
                    : "text-zinc-400 hover:bg-zinc-800/60 hover:text-zinc-100"
                )}
              >
                {label}
                {/* Active indicator dot */}
                {isActive && (
                  <motion.span
                    layoutId="nav-active-dot"
                    className="absolute -bottom-[1px] left-1/2 h-px w-4 -translate-x-1/2 rounded-full bg-[#00D4FF]"
                    transition={{ type: "spring", stiffness: 380, damping: 30 }}
                  />
                )}
              </a>
            );
          })}
          {/* Resume + Hire me */}
          <div className="ml-4 flex items-center gap-2">
            <a
              href="/resume.pdf"
              download
              className="inline-flex items-center gap-1.5 rounded-md border border-zinc-700 px-3.5 py-1.5 text-sm text-zinc-300 transition-colors hover:border-zinc-500 hover:text-zinc-100"
            >
              <DownloadSimpleIcon size={14} weight="bold" />
              Resume
            </a>
            <Button href="#contact" variant="primary">
              Hire me
            </Button>
          </div>
        </nav>

        {/* Mobile hamburger */}
        <button
          type="button"
          aria-label="Toggle navigation menu"
          aria-expanded={open}
          className="flex items-center justify-center rounded-md p-2 text-zinc-400 transition-colors hover:bg-zinc-800 hover:text-zinc-100 md:hidden"
          onClick={() => setOpen((prev) => !prev)}
        >
          {open ? <XIcon size={20} weight="bold" /> : <ListIcon size={20} weight="bold" />}
        </button>
      </Container>

      {/* Mobile menu */}
      <AnimatePresence>
        {open && (
          <motion.nav
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.18, ease: "easeOut" }}
            className="border-b border-zinc-800 bg-zinc-950 md:hidden"
            aria-label="Mobile navigation"
          >
            <Container className="flex flex-col gap-1 py-4">
              {NAV_LINKS.map(({ label, href }) => {
                const id = href.slice(1);
                const isActive = activeSection === id;
                return (
                  <a
                    key={label}
                    href={href}
                    onClick={() => setOpen(false)}
                    aria-current={isActive ? "location" : undefined}
                    className={cn(
                      "rounded-md px-4 py-3 text-sm transition-colors",
                      isActive
                        ? "bg-[#00D4FF]/8 text-[#00D4FF]"
                        : "text-zinc-300 hover:bg-zinc-800 hover:text-zinc-100"
                    )}
                  >
                    {label}
                  </a>
                );
              })}
              <div className="flex flex-col gap-2 pt-2">
                <a
                  href="/resume.pdf"
                  download
                  onClick={() => setOpen(false)}
                  className="inline-flex items-center justify-center gap-2 rounded-md border border-zinc-700 py-2.5 text-sm text-zinc-300 transition-colors hover:border-zinc-500 hover:text-zinc-100"
                >
                  <DownloadSimpleIcon size={14} weight="bold" />
                  Resume
                </a>
                <Button href="#contact" variant="primary" className="w-full">
                  Hire me
                </Button>
              </div>
            </Container>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
}
