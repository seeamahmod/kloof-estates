import { useState } from "react";

const names = ["Clifton", "Camps Bay", "Bantry Bay", "Fresnaye", "Constantia", "Hout Bay", "Llandudno", "Sea Point", "Bishopscourt"];

const Names = ({ copy }: { copy?: boolean }) => (
  <ul aria-hidden={copy} className="flex shrink-0 items-center gap-6 pr-6 lg:gap-10 lg:pr-10">
    {names.map((n) => (
      <li key={n} className="flex items-center gap-6 font-display text-[2rem] leading-none tracking-[-0.02em] whitespace-nowrap lg:gap-10 lg:text-5xl lg:leading-none">
        {n}
        <span className="size-2.5 shrink-0 rounded-full bg-sage" />
      </li>
    ))}
  </ul>
);

export function Marquee() {
  const [paused, setPaused] = useState(false);
  return (
    <section data-section="02" aria-label="Areas we work in" className="marquee-box relative overflow-hidden border-y border-line bg-panel py-7 lg:py-8" data-paused={paused}>
      <div className="marquee flex w-max">
        <Names />
        <Names copy />
      </div>
      <button type="button" onClick={() => setPaused(!paused)} className="absolute top-2 left-2 bg-sage px-4 py-2 text-night not-focus-visible:pointer-events-none not-focus-visible:opacity-0">
        {paused ? "Start the moving names" : "Stop the moving names"}
      </button>
    </section>
  );
}
