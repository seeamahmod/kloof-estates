import { useState } from "react";
import { Link } from "react-router-dom";
import { DuskLayer } from "../components/DuskLayer";
import { FilmDialog } from "../components/FilmDialog";
import { PlayIcon, StarIcon } from "../components/icons";
import { Photo } from "../components/Photo";
import { SearchBar } from "../components/SearchBar";
import { Button } from "../components/ui";

const Rating = () => (
  <div className="flex flex-col gap-1 text-mist">
    <span className="flex gap-0.5 text-sage" aria-hidden="true">
      {[0, 1, 2, 3, 4].map((i) => (
        <StarIcon key={i} size={14} />
      ))}
    </span>
    <p className="font-mono text-xs leading-[1.2] whitespace-nowrap">4.9 from 380 reviews</p>
  </div>
);

export function Hero() {
  const [film, setFilm] = useState(false);
  return (
    <section data-section="01" className="overflow-x-clip bg-night pb-16 lg:pb-24">
      <div className="wrap flex flex-col gap-12 pt-[116px] lg:gap-18 lg:pt-[148px]">
        <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between lg:gap-16">
          <div className="flex max-w-[780px] flex-col gap-7">
            <p className="t-eyebrow leading-[1.5] text-sage lg:leading-none">[ CAPE TOWN · ATLANTIC SEABOARD TO CONSTANTIA ]</p>
            <h1 data-rise="1" className="t-display">
              Cape Town homes on the Atlantic, sold with local care
            </h1>
          </div>
          <div data-rise="2" className="flex max-w-[560px] flex-col gap-8 lg:w-[382px] lg:shrink-0">
            <p className="max-w-[344px] text-mist max-lg:max-w-none">
              Kloof Estates is an independent agency selling and letting homes from Clifton to Constantia. Fourteen area specialists, one honest price opinion, and no pressure to sign.
            </p>
            <div className="flex flex-wrap items-center gap-5">
              <Button to="/buy">View homes for sale</Button>
              <Rating />
            </div>
          </div>
        </div>

        <div data-rise="3">
          <SearchBar />
        </div>

        <div data-seen className="relative h-[560px] overflow-hidden rounded-kloof lg:h-[640px]">
          <div data-drift="0.4" className="absolute inset-0">
            <Photo
              name="hero-night"
              alt="Clifftop house in Clifton at dusk, with a lit pool, the sea and Table Mountain behind"
              sizes="(min-width: 1366px) 1452px, 1200px"
              priority
              className="max-lg:object-[30%_50%]"
            />
            <div className="absolute inset-0 bg-night/22" />
            <DuskLayer />
          </div>
          <Link to="/buy/clifftop-house-ocean-pool-clifton" className="t-label absolute top-5 left-5 rounded-[2px] bg-night/56 px-3.5 py-2 transition-colors duration-300 hover:bg-night lg:top-[34px] lg:left-[21px]">
            REF. KL 2041 · CLIFTON, 5 BED
          </Link>
          <p className="t-label absolute top-[34px] right-[21px] max-sm:hidden" aria-hidden="true">
            [ 01 / 04 ]
          </p>
          <div className="absolute inset-x-5 bottom-5 flex flex-col items-start gap-6 md:flex-row md:items-end md:justify-between lg:inset-x-[21px] lg:bottom-9">
            <button type="button" onClick={() => setFilm(true)} aria-haspopup="dialog" className="group flex items-center gap-4 text-left">
              <span className="grid size-16 shrink-0 place-items-center rounded-full bg-sage text-night transition-[background-color,scale] duration-500 ease-out-soft group-hover:scale-106 group-hover:bg-sand">
                <PlayIcon size={20} />
              </span>
              <span className="flex flex-col gap-1.5">
                <span className="font-display text-xl leading-[1.2] font-medium">Watch the Clifton film</span>
                <span className="font-mono text-xs leading-[1.2]">5 bed · ocean pool · 02:14</span>
              </span>
            </button>
            <div data-float="1.2" className="w-full max-w-[320px]">
              <Link to="/buy/sunset-lounge-penthouse-bantry-bay" className="flex flex-col gap-2.5 rounded-kloof bg-night/72 p-5 backdrop-blur-[10px] transition-colors duration-300 hover:bg-night">
                <span className="t-label text-sage">JUST LISTED · BANTRY BAY</span>
                <span className="font-display text-[1.625rem] leading-[1.1] font-medium tracking-[-0.02em]">R 38 500 000</span>
                <span className="text-sm leading-[1.4] text-mist">Sea-facing penthouse · 4 bed · 412 m²</span>
              </Link>
            </div>
          </div>
        </div>
      </div>
      {film && <FilmDialog onClose={() => setFilm(false)} />}
    </section>
  );
}
