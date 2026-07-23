import { cn } from "@/lib/utils";

type SectionTitleProps = {
  title: string;
  id?: string;
  className?: string;
};

export function SectionTitle({ title, id, className }: SectionTitleProps) {
  return (
    <h2
      id={id}
      className={cn(
        "text-3xl font-semibold tracking-tight text-zinc-100 md:text-4xl",
        className
      )}
    >
      {title}
    </h2>
  );
}
