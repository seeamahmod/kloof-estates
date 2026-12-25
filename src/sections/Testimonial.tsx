import { Link } from "react-router-dom";
import { Photo } from "../components/Photo";
import { Eyebrow } from "../components/ui";
import { stories } from "../data/stories";

export const Testimonial = () => {
  const story = stories[0];
  return (
    <section data-section="08" aria-labelledby="stories-title" className="on-sand bg-sand text-night">
      <div className="wrap section-y grid items-center gap-10 lg:grid-cols-[480px_1fr] lg:gap-24">
        <div className="relative h-[460px] overflow-hidden rounded-kloof sm:h-[600px]">
          <div data-drift="0.8" className="absolute inset-0">
            <Photo name={story.photo!.name} alt={story.photo!.alt} sizes="(min-width: 1024px) 520px, 96vw" className="object-[50%_30%] lg:object-center" />
          </div>
        </div>
        <figure className="flex flex-col gap-9">
          <div className="flex items-center justify-between">
            <h2 id="stories-title">
              <Eyebrow tone="text-moss">06 · CLIENT STORIES</Eyebrow>
            </h2>
            <Link to="/stories" aria-label="Read all twelve client stories" className="link-line -my-3 py-3 font-mono text-xs leading-none text-earth">
              [ 01 / 12 ]
            </Link>
          </div>
          <blockquote className="font-display text-[clamp(1.625rem,1.1rem+1.9vw,2.5rem)] leading-[1.24] tracking-[-0.02em]">“{story.quote}”</blockquote>
          <figcaption className="flex flex-col gap-2">
            <span className="leading-[1.2] font-semibold">{story.name}</span>
            <span className="t-label text-earth max-sm:leading-[1.5]">{story.line}</span>
          </figcaption>
          <dl className="grid grid-cols-3 gap-4 border-t border-dune pt-7 sm:gap-6">
            {story.results.map(([value, label]) => (
              <div key={value} className="flex flex-col-reverse justify-end gap-1.5">
                <dt className="text-sm leading-[1.4] text-earth">{label}</dt>
                <dd data-count className="font-display text-[1.375rem] leading-[1.1] font-medium tracking-[-0.02em] sm:text-[1.75rem]">
                  {value}
                </dd>
              </div>
            ))}
          </dl>
        </figure>
      </div>
    </section>
  );
};
