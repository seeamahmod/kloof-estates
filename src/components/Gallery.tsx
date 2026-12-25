import { useState } from "react";
import type { Shot } from "../data/listings";
import { ArrowLeftIcon, ArrowRightIcon } from "./icons";
import { Photo } from "./Photo";
import { SquareButton } from "./ui";

/** One large photo with a column of thumbnails. Arrow keys work while a thumbnail has focus. */
export function Gallery({ shots, label }: { shots: Shot[]; label: string }) {
  const [active, setActive] = useState(0);
  const go = (to: number) => setActive((to + shots.length) % shots.length);
  return (
    <section aria-label={label} className="grid gap-4 lg:grid-cols-[1fr_240px] lg:gap-6">
      <div className="relative aspect-[4/3] overflow-hidden rounded-kloof bg-panel sm:aspect-[3/2]">
        <Photo key={shots[active].name} name={shots[active].name} alt={shots[active].alt} sizes="(min-width: 1366px) 1056px, 100vw" priority />
        <div className="absolute right-4 bottom-4 flex items-center gap-2 rounded-kloof bg-night/72 p-2">
          <span className="t-label px-2" aria-live="polite">
            0{active + 1} / 0{shots.length}
          </span>
          <SquareButton label="Previous photo" icon={ArrowLeftIcon} onClick={() => go(active - 1)} />
          <SquareButton label="Next photo" icon={ArrowRightIcon} onClick={() => go(active + 1)} />
        </div>
      </div>
      <div
        className="flex gap-3 lg:flex-col lg:gap-4"
        onKeyDown={(e) => {
          const step = { ArrowRight: 1, ArrowDown: 1, ArrowLeft: -1, ArrowUp: -1 }[e.key];
          if (!step) return;
          e.preventDefault();
          go(active + step);
          (e.currentTarget.children[(active + step + shots.length) % shots.length] as HTMLElement).focus();
        }}
      >
        {shots.map((s, i) => (
          <button
            key={s.name}
            type="button"
            aria-label={`Show photo ${i + 1}: ${s.alt}`}
            aria-pressed={i === active}
            onClick={() => setActive(i)}
            className={`relative aspect-square flex-1 overflow-hidden rounded-kloof transition-opacity duration-300 sm:aspect-[3/2] lg:aspect-auto ${i === active ? "outline-2 outline-offset-2 outline-sage" : "opacity-60 hover:opacity-100"}`}
          >
            <Photo name={s.name} alt="" sizes="(min-width: 640px) 320px, 30vw" />
          </button>
        ))}
      </div>
    </section>
  );
}
