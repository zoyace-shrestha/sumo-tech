export interface IconProps {
  className?: string;
}

const Icon = ({ d, className = "size-4" }: IconProps & { d: string }) => (
  <svg
    viewBox="0 0 16 16"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.6"
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden="true"
    focusable="false"
    className={`shrink-0 ${className}`}
  >
    <path d={d} />
  </svg>
);

export const ChevronDown = (props: IconProps) => (
  <Icon d="M3 5.75l5 5 5-5" {...props} />
);

export const ArrowRight = (props: IconProps) => (
  <Icon d="M2.5 8h11M9 3.5L13.5 8 9 12.5" {...props} />
);

export const ArrowLeft = (props: IconProps) => (
  <Icon d="M13.5 8h-11M7 3.5L2.5 8 7 12.5" {...props} />
);

export const ArrowUpRight = (props: IconProps) => (
  <Icon d="M4.5 11.5l7-7M5.5 4.5h6v6" {...props} />
);
