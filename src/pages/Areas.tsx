import { Link } from "react-router-dom";
import { ArrowUpRightIcon } from "../components/icons";
import { Note } from "../components/Note";
import { Photo } from "../components/Photo";
import { Eyebrow } from "../components/ui";
import { ValuationStrip } from "../components/ValuationStrip";
import { areas } from "../data/areas";
import { listingsIn } from "../data/listings";

const wind: Record<string, string> = { "camps-bay": "Gusty in summer", clifton: "Sheltered", "bantry-bay-fresnaye": "Very sheltered", constantia: "Moderate, wet winters", "hout-bay": "Windy on the beach" };

/** Uneven widths, so that five areas read as a spread and not as a table of tiles. */
const spans = ["lg:col-span-7", "lg:col-span-5", "lg:col-span-4", "lg:col-span-4", "lg:col-span-4"];

export const AreasPage = () => (
  <>
    <section className="on-sand bg-sand text-night">
      <div className="wrap page-top flex flex-col gap-10 pb-16 lg:gap-14 lg:pb-20">
        <div className="grid gap-6 lg:grid-cols-[1fr_400px] lg:items-end lg:gap-24">
          <div className="flex flex-col gap-6">
            <Eyebrow tone="text-moss">AREA GUIDES</Eyebrow>
            <h1 className="t-h1">Five Cape Town areas, five different lives</h1>
          </div>
          <p className="text-earth">A ten-minute drive can change the wind, the school run and the price of a garden. Start with the pictures, or go straight to the comparison.</p>
        </div>
        <ul data-stagger className="grid gap-4 sm:grid-cols-2 lg:grid-cols-12 lg:gap-6">
          {areas.map((a, i) => (
            <li key={a.slug} className={`group relative isolate flex h-[340px] flex-col justify-end overflow-hidden rounded-kloof text-sand max-lg:sm:first:col-span-2 lg:h-[440px] ${spans[i]}`}>
              <Photo name={a.photo} alt={a.alt} sizes="(min-width: 1024px) 780px, 100vw" className="-z-10 transition-transform duration-1000 ease-out-soft group-hover:scale-[1.04]" />
              <div className="m-4 flex items-end justify-between gap-4 rounded-kloof bg-night/80 p-5">
                <div className="flex flex-col gap-2.5">
                  <h2 className="t-title">
                    <Link to={`/areas/${a.slug}`} className="after:absolute after:inset-0">
                      {a.name}
                    </Link>
                  </h2>
                  <p className="font-mono text-xs leading-none text-sage">
                    {a.city} to the city
                  </p>
                </div>
                <ArrowUpRightIcon size={20} className="shrink-0" />
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>

    <section aria-labelledby="compare" className="bg-night">
      <div className="wrap section-y flex flex-col gap-10 lg:gap-14">
        <h2 id="compare" className="t-h2">
          Side by side
        </h2>
        <div className="rail relative -mx-5 overflow-x-auto px-5 md:mx-0 md:px-0" tabIndex={0} role="region" aria-labelledby="compare">
          <table className="w-full min-w-[760px] text-left">
            <thead>
              <tr className="t-label text-mist uppercase">
                {["Area", "Median price", "Time to sell", "Drive to the city", "Wind", "On our list"].map((h) => (
                  <th key={h} scope="col" className="pr-6 pb-4 font-normal">
                    {h}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {areas.map((a) => (
                <tr key={a.slug} className="border-t border-line last:border-b">
                  <th scope="row" className="py-5 pr-6 font-normal">
                    <Link to={`/areas/${a.slug}`} className="link-line font-display text-xl font-medium tracking-[-0.02em]">
                      {a.name}
                    </Link>
                  </th>
                  <td className="py-5 pr-6 font-mono text-sm whitespace-nowrap">{a.median}</td>
                  <td className="py-5 pr-6 text-mist">{a.days}</td>
                  <td className="py-5 pr-6 text-mist">{a.city}</td>
                  <td className="py-5 pr-6 text-mist">{wind[a.slug]}</td>
                  <td className="py-5">
                    <Link to={`/buy?area=${a.slug}`} className="link-line py-1">
                      {listingsIn(a.slug).length} homes
                    </Link>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <Note className="max-w-[620px]">Prices and selling times are sample figures from the design. Driving times assume a quiet mid-morning.</Note>
      </div>
    </section>
    <ValuationStrip title="Not sure which one is yours?" text="Tell us how you live from Monday to Friday. The weekends take care of themselves." to="/contact" action="Talk to a specialist" />
  </>
);
