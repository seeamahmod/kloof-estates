import { useRef } from "react";
import { ArrowLeftIcon, ArrowRightIcon } from "../components/icons";
import { ListingCard } from "../components/ListingCard";
import { Button, Heading, SquareButton } from "../components/ui";
import { featured } from "../data/listings";
import { prefersReducedMotion } from "../lib/motion";

export function Listings() {
  const rail = useRef<HTMLUListElement>(null);
  const move = (direction: number) => {
    const step = rail.current!.firstElementChild!.clientWidth + 24;
    rail.current!.scrollBy({ left: direction * step, behavior: prefersReducedMotion() ? "auto" : "smooth" });
  };
  return (
    <section data-section="04" className="flex flex-col gap-10 bg-night section-y lg:gap-14">
      <div className="wrap flex flex-col justify-between gap-8 lg:flex-row lg:items-end lg:gap-10">
        <Heading eyebrow="02 · FEATURED HOMES" title="Featured homes for sale in Cape Town this month" className="lg:max-w-[680px]" />
        <div className="flex gap-3">
          <SquareButton label="Previous homes" icon={ArrowLeftIcon} onClick={() => move(-1)} />
          <SquareButton label="Next homes" icon={ArrowRightIcon} onClick={() => move(1)} />
          <Button to="/buy" tone="outline" className="max-sm:grow">
            View all 86 listings
          </Button>
        </div>
      </div>
      <ul ref={rail} tabIndex={0} aria-label="Featured homes" className="rail rail-bleed relative flex snap-x snap-mandatory gap-4 overflow-x-auto lg:gap-6">
        {featured.map((home, i) => (
          <li key={home.slug} className="w-[82vw] max-w-[520px] shrink-0 snap-start">
            <ListingCard home={home} index={`0${i + 1}`} sizes="(min-width: 640px) 580px, 90vw" />
          </li>
        ))}
      </ul>
    </section>
  );
}
