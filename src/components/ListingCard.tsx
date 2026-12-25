import { Link } from "react-router-dom";
import type { Listing } from "../data/listings";
import { rand } from "../lib/format";
import { ArrowUpRightIcon } from "./icons";
import { Photo } from "./Photo";
import { Specs } from "./Specs";

type Props = { home: Listing; index?: string; sizes: string; frame?: string; className?: string };

export function ListingCard({ home, index, sizes, frame = "aspect-[13/10]", className = "" }: Props) {
  return (
    <article className={`group relative flex flex-col gap-5 ${className}`}>
      <div className={`relative overflow-hidden rounded-kloof ${frame}`}>
        <div className="absolute inset-0" data-settle>
          <Photo name={home.photos[0].name} alt={home.photos[0].alt} sizes={sizes} className="transition-transform duration-1000 ease-out-soft group-hover:scale-[1.04]" />
        </div>
        {home.badge && <span className="t-label absolute top-5 left-5 rounded-[2px] bg-night/72 px-3 py-2 text-sand">{home.badge}</span>}
      </div>
      <div className="flex justify-between gap-4">
        <p className="t-label text-sage">{home.place}</p>
        {index && <p className="font-mono text-xs leading-none text-mist">[ {index} ]</p>}
      </div>
      <h3 className="t-card">
        <Link to={`/buy/${home.slug}`} className="after:absolute after:inset-0">
          {home.title}
        </Link>
      </h3>
      <Specs bed={home.beds} bath={home.baths} size={home.size} />
      <div className="flex items-center justify-between border-t border-line pt-5">
        <p className="font-display text-[1.375rem] leading-none font-medium tracking-[-0.02em]">{rand(home.price)}</p>
        <span className="flex items-center gap-2 text-sm leading-none font-medium" aria-hidden="true">
          View home
          <ArrowUpRightIcon size={16} className="transition-transform duration-500 ease-out-soft group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
        </span>
      </div>
    </article>
  );
}
