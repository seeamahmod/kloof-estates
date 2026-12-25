import { useRef, useState, type TouchEvent } from "react";
import { Link } from "react-router-dom";
import { ArrowLeftIcon, ArrowRightIcon } from "../components/icons";
import { Photo } from "../components/Photo";
import { Eyebrow, SquareButton } from "../components/ui";
import { stories } from "../data/stories";

const two = (n: number) => String(n).padStart(2, "0");

/** Long quotes use a smaller size, so that every story fits the space of the first one. */
const quoteSize = (quote: string) => (quote.length > 120 ? "text-[clamp(1.375rem,1.05rem+1.25vw,2rem)] leading-[1.3]" : "text-[clamp(1.625rem,1.1rem+1.9vw,2.5rem)] leading-[1.24]");

export function Testimonial() {
  const [active, setActive] = useState(0);
  const go = (to: number) => setActive(Math.max(0, Math.min(stories.length - 1, to)));

  const from = useRef({ x: 0, y: 0 });
  const touch = (e: TouchEvent) => (from.current = { x: e.touches[0].clientX, y: e.touches[0].clientY });
  const release = (e: TouchEvent) => {
    const x = e.changedTouches[0].clientX - from.current.x;
    const y = e.changedTouches[0].clientY - from.current.y;
    if (Math.abs(x) > 48 && Math.abs(x) > Math.abs(y) * 1.5) go(active + (x < 0 ? 1 : -1));
  };

  return (
    <section data-section="08" aria-labelledby="stories-title" className="on-sand bg-sand text-night">
      <div onTouchStart={touch} onTouchEnd={release} className="wrap section-y grid items-center gap-10 md:max-lg:grid-cols-[300px_1fr] lg:grid-cols-[480px_1fr] lg:gap-24">
        <div className="relative h-[460px] overflow-hidden rounded-kloof sm:h-[600px] md:max-lg:h-[400px]">
          <div data-settle className="absolute inset-0 origin-top">
            {stories.map(
              ({ name, photo }, i) =>
                // Only the neighbours wait in the background, the other photos are not loaded yet.
                Math.abs(i - active) < 2 && (
                  <div key={name} aria-hidden={i !== active} className={`absolute inset-0 transition-opacity duration-700 ease-out-soft ${i === active ? "" : "opacity-0"}`}>
                    <Photo name={photo.name} alt={photo.alt} sizes="(min-width: 1024px) 520px, 96vw" className={photo.portrait ? "object-top" : ""} />
                  </div>
                ),
            )}
          </div>
        </div>
        <div className="flex min-w-0 flex-col gap-9">
          <div className="flex justify-between gap-5 max-sm:flex-col sm:items-center sm:gap-4">
            <h2 id="stories-title">
              <Eyebrow tone="text-moss">06 · CLIENT STORIES</Eyebrow>
            </h2>
            <div className="flex items-center gap-2 sm:-my-4">
              <SquareButton tone="ink" size="size-11" label="Previous story" icon={ArrowLeftIcon} onClick={() => go(active - 1)} disabled={active === 0} />
              <SquareButton tone="ink" size="size-11" label="Next story" icon={ArrowRightIcon} onClick={() => go(active + 1)} disabled={active === stories.length - 1} />
              <Link to="/stories" aria-label={`Story ${active + 1} of 12. Read all twelve client stories`} className="link-line py-3 max-sm:order-first max-sm:mr-auto sm:ml-2 font-mono text-xs leading-none whitespace-nowrap text-earth">
                [ {two(active + 1)} / 12 ]
              </Link>
            </div>
          </div>
          <div className="grid" aria-live="polite">
            {stories.map((story, i) => (
              <figure
                key={story.name}
                aria-hidden={i !== active}
                className={`col-start-1 row-start-1 flex flex-col gap-9 transition-[opacity,translate,visibility] duration-500 ease-out-soft ${i === active ? "" : `invisible opacity-0 ${i < active ? "-translate-x-4" : "translate-x-4"}`}`}
              >
                <blockquote className={`font-display tracking-[-0.02em] ${quoteSize(story.quote)}`}>“{story.quote}”</blockquote>
                <figcaption className="flex flex-col gap-2">
                  <span className="leading-[1.2] font-semibold">{story.name}</span>
                  <span className="t-label text-earth max-lg:leading-[1.5]">{story.line}</span>
                </figcaption>
                <dl className="grid grid-cols-3 gap-4 border-t border-dune pt-7 sm:gap-6">
                  {story.results.map(([value, label]) => (
                    <div key={value} className="flex flex-col-reverse justify-end gap-1.5">
                      <dt className="text-sm leading-[1.4] text-earth">{label}</dt>
                      <dd data-count={i === 0 ? "" : undefined} className="font-display text-[1.375rem] leading-[1.1] font-medium tracking-[-0.02em] lg:text-[1.75rem]">
                        {value}
                      </dd>
                    </div>
                  ))}
                </dl>
              </figure>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
