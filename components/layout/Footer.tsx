import { GithubLogoIcon, LinkedinLogoIcon, EnvelopeSimpleIcon } from "@phosphor-icons/react/dist/ssr";
import { Container } from "@/components/ui/Container";
import { SOCIALS } from "@/data/socials";

const ICON_MAP: Record<string, React.ReactNode> = {
  GithubLogo: <GithubLogoIcon size={18} weight="fill" />,
  LinkedinLogo: <LinkedinLogoIcon size={18} weight="fill" />,
  EnvelopeSimple: <EnvelopeSimpleIcon size={18} weight="fill" />,
};

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-zinc-800 bg-zinc-950 py-8">
      <Container className="flex flex-col items-center justify-between gap-4 sm:flex-row">
        <p className="text-sm text-zinc-500">
          &copy; {year} Anuruj Sudsakorn.
          Designed & Built with Next.js, TypeScript and Tailwind CSS.
        </p>

        <nav aria-label="Social links" className="flex items-center gap-3">
          {SOCIALS.map(({ label, href, icon }) => (
            <a
              key={label}
              href={href}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={label}
              className="flex items-center justify-center rounded-full border border-zinc-800 bg-zinc-900 p-2.5 text-zinc-400 transition-colors hover:border-zinc-600 hover:text-zinc-100"
            >
              {ICON_MAP[icon]}
            </a>
          ))}
        </nav>
      </Container>
    </footer>
  );
}
