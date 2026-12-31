export interface MovesStepsProps {
  names: readonly string[];
  active: number;
  playing: boolean;
  onStep: (index: number) => void;
  onToggle: () => void;
}

const QUICK = "transition-colors duration-[var(--duration-normal)] ease-entrance";

export const MovesSteps = ({ names, active, playing, onStep, onToggle }: MovesStepsProps) => (
  <div role="group" aria-label="Our four moves" className="absolute bottom-11 left-0 z-10 grid w-full grid-cols-2 gap-x-4 gap-y-3.5 md:bottom-14 md:flex md:w-[56%] md:max-w-175 md:items-start">
    {names.map((name, i) => (
      <button key={name} type="button" onClick={() => onStep(i)} aria-pressed={i === active} className={`min-h-11 flex-1 border-t-2 pt-3 text-left text-small font-medium leading-snug hover:text-on-action ${QUICK} ${i === active ? "border-(--petal) text-on-action" : "border-night-line text-night-quiet"}`}>
        {name}
      </button>
    ))}
    <button type="button" onClick={onToggle} aria-label={playing ? "Pause the animation" : "Play the animation"} className={`absolute bottom-[calc(100%+1rem)] right-0 grid size-11 shrink-0 place-items-center rounded-full border border-night-line text-on-action hover:border-on-action md:static ${QUICK}`}>
      <svg viewBox="0 0 12 12" fill="currentColor" aria-hidden="true" className="size-3">
        <path d={playing ? "M1 0H4V12H1ZM8 0H11V12H8Z" : "M1.5 0L11.5 6L1.5 12Z"} />
      </svg>
    </button>
  </div>
);
