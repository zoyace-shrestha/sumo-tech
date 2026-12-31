import type { Move } from "@/data/home";

export const MoveText = ({ tag, title, text }: Move) => (
  <>
    <p className="inline-flex min-h-8 items-center rounded-full border border-current bg-night-tag px-3.5 text-small font-medium text-(--petal,var(--petal-1)) transition-colors duration-[var(--duration-normal)] ease-entrance">
      {tag}
    </p>
    <h3 className="mt-3.5 font-heading text-subtitle leading-tight tracking-tight text-on-action">{title}</h3>
    <p className="mt-3.5 text-lg leading-relaxed">{text}</p>
  </>
);
