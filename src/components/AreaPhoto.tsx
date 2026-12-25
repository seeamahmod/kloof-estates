import { useEffect, useState } from "react";
import type { Area } from "../data/areas";
import { PinIcon } from "./icons";
import { Photo } from "./Photo";

const sizes = "(min-width: 1024px) 940px, (min-width: 640px) 1100px, 660px";

/** When the area changes, the new photo slides up in two rock-like halves over the old one. */
export function AreaPhoto({ area }: { area: Area }) {
  const [base, setBase] = useState(area);
  const moving = base.slug !== area.slug;

  // Settles once the slower half has arrived, even if the tab was in the background.
  useEffect(() => {
    if (!moving) return;
    const timer = setTimeout(() => setBase(area), 1400);
    return () => clearTimeout(timer);
  }, [moving, area]);

  return (
    <div className="relative h-[440px] overflow-hidden rounded-kloof sm:h-[560px] lg:h-[680px]">
      <div data-settle className="absolute inset-0">
        <Photo key={base.slug} name={base.photo} alt={base.alt} sizes={sizes} />
      </div>
      {moving &&
        ["rock-upper", "rock-lower"].map((half) => (
          <div key={half + area.slug} className={`rock ${half}`} aria-hidden="true">
            <Photo name={area.photo} alt="" sizes={sizes} priority />
          </div>
        ))}
      <div className="absolute inset-x-4 bottom-4 overflow-hidden rounded-kloof bg-night/72 backdrop-blur-[10px] sm:inset-x-6 sm:bottom-6">
        <p key={area.slug} className={`flex min-h-12 items-center gap-3 px-4 py-3.5 text-sm leading-[1.4] text-sand ${moving ? "caption-up" : ""}`}>
          <PinIcon className="shrink-0 text-sage" />
          {area.caption}
        </p>
      </div>
    </div>
  );
}
