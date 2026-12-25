import { useId } from "react";

type Props = { label: string; value: number; min: number; max: number; step: number; format: (n: number) => string; onChange: (n: number) => void };

export function Range({ label, value, min, max, step, format, onChange }: Props) {
  const id = useId();
  return (
    <div className="flex flex-col gap-4">
      <div className="flex items-baseline justify-between gap-4">
        <label htmlFor={id} className="t-label uppercase opacity-80">
          {label}
        </label>
        <output htmlFor={id} className="font-display text-2xl leading-none font-medium tracking-[-0.02em] whitespace-nowrap">
          {format(value)}
        </output>
      </div>
      <input
        id={id}
        type="range"
        min={min}
        max={max}
        step={step}
        value={value}
        aria-valuetext={format(value)}
        onChange={(e) => onChange(Number(e.target.value))}
        className="range"
        style={{ "--fill": `${((value - min) / (max - min)) * 100}%` } as React.CSSProperties}
      />
    </div>
  );
}
