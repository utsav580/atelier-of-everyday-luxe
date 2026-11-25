import type { ReactNode } from "react";

type SectionHeadingProps = {
  eyebrow: string;
  title: string;
  description?: string;
  action?: ReactNode;
  inverse?: boolean;
};

export function SectionHeading({
  eyebrow,
  title,
  description,
  action,
  inverse = false,
}: SectionHeadingProps) {
  return (
    <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
      <div className="max-w-3xl">
        <p
          className={`text-xs font-semibold uppercase tracking-[0.12em] ${inverse ? "text-bronze" : "text-primary"}`}
        >
          {eyebrow}
        </p>
        <h2
          className={`mt-4 max-w-3xl font-display text-4xl leading-[0.98] sm:text-5xl md:text-6xl ${inverse ? "text-background" : "text-foreground"}`}
        >
          {title}
        </h2>
        {description ? (
          <p
            className={`mt-5 max-w-2xl text-base leading-7 md:text-lg ${inverse ? "text-background/75" : "text-muted-foreground"}`}
          >
            {description}
          </p>
        ) : null}
      </div>
      {action ? <div className="shrink-0">{action}</div> : null}
    </div>
  );
}