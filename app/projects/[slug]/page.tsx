import { notFound } from "next/navigation";
import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import {
  ArrowLeftIcon,
  ArrowSquareOutIcon,
  GithubLogoIcon,
  CheckCircleIcon,
} from "@phosphor-icons/react/dist/ssr";
import { PROJECTS } from "@/data/projects";
import { TechBadge } from "@/components/project/TechBadge";
import { Container } from "@/components/ui/Container";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";

type Props = {
  params: Promise<{ slug: string }>;
};

export function generateStaticParams() {
  return PROJECTS.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const project = PROJECTS.find((p) => p.slug === slug);
  if (!project) return {};
  return {
    title: `${project.title} — Anuruj Sudsakorn`,
    description: project.caseStudy?.overview ?? project.description,
    openGraph: {
      title: `${project.title} — Anuruj Sudsakorn`,
      description: project.caseStudy?.overview ?? project.description,
      images: [{ url: project.image }],
      type: "article",
    },
  };
}

export default async function ProjectPage({ params }: Props) {
  const { slug } = await params;
  const project = PROJECTS.find((p) => p.slug === slug);
  if (!project) notFound();

  const index = PROJECTS.findIndex((p) => p.slug === slug);
  const prev = index > 0 ? PROJECTS[index - 1] : null;
  const next = index < PROJECTS.length - 1 ? PROJECTS[index + 1] : null;
  const cs = project.caseStudy;

  return (
    <>
      <Navbar />
      <main className="min-h-screen bg-zinc-950 pt-16">
        {/* ── Back navigation ── */}
        <Container className="pb-0 pt-8">
          <Link
            href="/#projects"
            className="inline-flex items-center gap-2 text-sm text-zinc-500 transition-colors hover:text-zinc-100"
          >
            <ArrowLeftIcon size={14} weight="bold" />
            All Projects
          </Link>
        </Container>

        {/* ── Hero image ── */}
        <Container className="mt-6">
          <div className="relative h-[260px] w-full overflow-hidden rounded-2xl border border-zinc-800 md:h-[460px]">
            <Image
              src={project.image}
              alt={`${project.title} project screenshot`}
              fill
              priority
              className="object-cover"
              sizes="(max-width: 1280px) 100vw, 1280px"
            />
            <div className="absolute inset-0 rounded-2xl ring-1 ring-inset ring-white/5" />
          </div>
        </Container>

        {/* ── Project header ── */}
        <Container className="mt-10">
          <div className="flex flex-col gap-6 md:flex-row md:items-start md:justify-between">
            {/* Left: title + meta + tech */}
            <div className="flex flex-col gap-3">
              <h1 className="text-4xl font-semibold tracking-tight text-zinc-100 md:text-5xl">
                {project.title}
              </h1>
              <p className="text-sm text-zinc-500">
                {project.role}&nbsp;&middot;&nbsp;{project.year}
              </p>
              <div className="flex flex-wrap gap-1.5 pt-1">
                {project.techStack.map((t) => (
                  <TechBadge key={t} label={t} />
                ))}
              </div>
            </div>

            {/* Right: external links */}
            <div className="flex shrink-0 flex-wrap gap-2">
              <a
                href={project.url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-lg border border-zinc-700 bg-zinc-800 px-4 py-2.5 text-sm text-zinc-300 transition-colors hover:border-zinc-600 hover:text-zinc-100"
              >
                <ArrowSquareOutIcon size={15} weight="bold" />
                Live Site
              </a>
              {project.github && (
                <a
                  href={project.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-lg border border-zinc-700 bg-zinc-800 px-4 py-2.5 text-sm text-zinc-300 transition-colors hover:border-zinc-600 hover:text-zinc-100"
                >
                  <GithubLogoIcon size={15} weight="fill" />
                  GitHub
                </a>
              )}
            </div>
          </div>
        </Container>

        {/* ── Case Study body ── */}
        <Container className="mt-16 flex flex-col gap-14 pb-28">
          <div className="h-px bg-zinc-800" />

          {cs ? (
            <>
              {/* Overview */}
              <section>
                <p className="mb-3 text-xs font-semibold uppercase tracking-widest text-[#00D4FF]">
                  Overview
                </p>
                <p className="max-w-[68ch] text-base leading-relaxed text-zinc-300">
                  {cs.overview}
                </p>
              </section>

              {/* Problem & Solution — 2-col */}
              <div className="grid gap-4 md:grid-cols-2">
                <section className="rounded-xl border border-zinc-800 bg-zinc-900 p-6">
                  <p className="mb-3 text-xs font-semibold uppercase tracking-widest text-zinc-500">
                    The Problem
                  </p>
                  <p className="text-sm leading-relaxed text-zinc-400">
                    {cs.problem}
                  </p>
                </section>
                <section className="rounded-xl border border-[#00D4FF]/20 bg-[#00D4FF]/5 p-6">
                  <p className="mb-3 text-xs font-semibold uppercase tracking-widest text-[#00D4FF]">
                    The Solution
                  </p>
                  <p className="text-sm leading-relaxed text-zinc-300">
                    {cs.solution}
                  </p>
                </section>
              </div>

              {/* Key Features */}
              <section>
                <p className="mb-5 text-xs font-semibold uppercase tracking-widest text-zinc-500">
                  Key Features
                </p>
                <ul className="grid gap-2.5 sm:grid-cols-2">
                  {cs.keyFeatures.map((feature) => (
                    <li
                      key={feature}
                      className="flex items-start gap-3 rounded-lg border border-zinc-800 bg-zinc-900 px-4 py-3"
                    >
                      <CheckCircleIcon
                        size={17}
                        weight="fill"
                        className="mt-0.5 shrink-0 text-[#00D4FF]"
                      />
                      <span className="text-sm text-zinc-300">{feature}</span>
                    </li>
                  ))}
                </ul>
              </section>

              {/* Lessons learned */}
              {cs.lessons && (
                <>
                  <div className="h-px bg-zinc-800" />
                  <section>
                    <p className="mb-4 text-xs font-semibold uppercase tracking-widest text-zinc-500">
                      What I Learned
                    </p>
                    <p className="max-w-[68ch] text-base leading-relaxed text-zinc-400">
                      {cs.lessons}
                    </p>
                  </section>
                </>
              )}
            </>
          ) : (
            /* Fallback — no case study data yet */
            <p className="max-w-[65ch] text-base leading-relaxed text-zinc-400">
              {project.description}
            </p>
          )}

          {/* ── Project navigation ── */}
          <div className="h-px bg-zinc-800" />
          <nav
            aria-label="Project navigation"
            className="flex items-center justify-between"
          >
            {prev ? (
              <Link
                href={`/projects/${prev.slug}`}
                className="group flex items-center gap-2.5 text-sm text-zinc-500 transition-colors hover:text-zinc-100"
              >
                <ArrowLeftIcon
                  size={14}
                  weight="bold"
                  className="transition-transform group-hover:-translate-x-1"
                />
                <span>
                  <span className="block text-xs text-zinc-600">Previous</span>
                  {prev.title}
                </span>
              </Link>
            ) : (
              <div />
            )}

            {next && (
              <Link
                href={`/projects/${next.slug}`}
                className="group flex items-center gap-2.5 text-right text-sm text-zinc-500 transition-colors hover:text-zinc-100"
              >
                <span>
                  <span className="block text-xs text-zinc-600">Next</span>
                  {next.title}
                </span>
                <ArrowLeftIcon
                  size={14}
                  weight="bold"
                  className="rotate-180 transition-transform group-hover:translate-x-1"
                />
              </Link>
            )}
          </nav>
        </Container>
      </main>
      <Footer />
    </>
  );
}
