import { Link, useParams } from "react-router-dom";
import { AgentCard } from "../components/AgentCard";
import { ListingCard } from "../components/ListingCard";
import { Note } from "../components/Note";
import { Photo } from "../components/Photo";
import { Button, Eyebrow, TextLink } from "../components/ui";
import { areaBySlug, areas } from "../data/areas";
import { listingsIn } from "../data/listings";
import { NotFound } from "./NotFound";

export function AreaPage() {
  const area = areaBySlug(useParams().slug);
  if (!area) return <NotFound />;
  const homes = listingsIn(area.slug).slice(0, 2);
  const next = areas[(areas.indexOf(area) + 1) % areas.length];
  const figures = [
    ["Median price", area.median],
    ["Average time to sell", area.days],
    ["Drive to the city", area.city],
  ];

  return (
    <article key={area.slug} className="on-sand bg-sand text-night">
      <header className="wrap page-top grid gap-10 pb-16 lg:grid-cols-[1fr_520px] lg:gap-20 lg:pb-20">
        <div className="flex flex-col justify-between gap-10">
          <div className="flex flex-col gap-6">
            <Eyebrow tone="text-moss">AREA GUIDE · {area.name.toUpperCase()}</Eyebrow>
            <h1 className="t-h1">{area.headline}</h1>
            <p className="max-w-[600px] text-earth">{area.intro}</p>
          </div>
          <dl className="grid grid-cols-3 gap-4 sm:gap-6">
            {figures.map(([k, v]) => (
              <div key={k} className="flex flex-col-reverse justify-end gap-2 border-t border-dune pt-5">
                <dt className="t-small text-earth">{k}</dt>
                <dd className="font-display text-xl leading-none whitespace-nowrap sm:text-[1.75rem] sm:leading-none font-medium tracking-[-0.03em]">{v}</dd>
              </div>
            ))}
          </dl>
        </div>
        <div className="relative aspect-[4/3] overflow-hidden rounded-kloof lg:aspect-auto lg:min-h-[620px]">
          <div data-drift="0.8" className="absolute inset-0">
            <Photo name={area.photo} alt={area.alt} sizes="(min-width: 1024px) 940px, 100vw" priority />
          </div>
        </div>
      </header>

      <section aria-labelledby="living" className="bg-night text-sand">
        <div className="wrap section-y grid gap-10 lg:grid-cols-[400px_1fr] lg:gap-24">
          <div className="flex flex-col gap-7 self-start lg:sticky lg:top-24">
            <h2 id="living" className="t-h2">
              The parts a viewing will not show you
            </h2>
            <AgentCard slug={area.agent} />
          </div>
          <dl>
            {area.notes.map((n) => (
              <div key={n.title} className="grid gap-3 border-t border-line py-8 last:border-b sm:grid-cols-[200px_1fr] sm:gap-6">
                <dt className="t-title">{n.title}</dt>
                <dd className="text-mist">{n.text}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <section aria-labelledby="streets" className="wrap section-y grid gap-10 lg:grid-cols-2 lg:gap-24">
        <div className="relative aspect-[4/3] overflow-hidden rounded-kloof">
          <div data-settle className="absolute inset-0">
            <Photo name={area.second.photo} alt={area.second.alt} sizes="(min-width: 1024px) 720px, 100vw" />
          </div>
        </div>
        <div className="flex flex-col gap-7">
          <h2 id="streets" className="t-h2">
            Where to look
          </h2>
          <ul>
            {area.streets.map((s) => (
              <li key={s.name} className="flex flex-col gap-1.5 border-t border-dune py-5 last:border-b">
                <h3 className="font-semibold">{s.name}</h3>
                <p className="text-earth">{s.text}</p>
              </li>
            ))}
          </ul>
        </div>
        <div className="flex flex-col gap-5">
          <h2 className="t-card">A good fit for</h2>
          <ul className="flex flex-col gap-3 text-earth">
            {area.suits.map((s) => (
              <li key={s} className="border-l-2 border-moss pl-4">
                {s}
              </li>
            ))}
          </ul>
        </div>
        <div className="flex flex-col gap-5">
          <h2 className="t-card">Think twice if</h2>
          <ul className="flex flex-col gap-3 text-earth">
            {area.thinkTwice.map((s) => (
              <li key={s} className="border-l-2 border-rust pl-4">
                {s}
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section aria-labelledby="homes" className="bg-night text-sand">
        <div className="wrap section-y flex flex-col gap-10 lg:gap-14">
          <div className="flex flex-col items-start justify-between gap-6 lg:flex-row lg:items-end">
            <h2 id="homes" className="t-h2">
              Homes in {area.name}
            </h2>
            <Button to={`/buy?area=${area.slug}`} tone="outline">
              See all in this area
            </Button>
          </div>
          <div className="grid gap-x-6 gap-y-14 md:grid-cols-2">
            {homes.map((h) => (
              <ListingCard key={h.slug} home={h} sizes="(min-width: 768px) 720px, 100vw" />
            ))}
          </div>
          <Note className="max-w-[620px]">Prices, selling times and homes are sample content for a concept website.</Note>
        </div>
      </section>

      <nav aria-label="Next area" className="wrap flex flex-col items-start justify-between gap-4 py-12 sm:flex-row sm:items-center">
        <Link to={`/areas/${next.slug}`} className="t-h3 link-line">
          Next: {next.name}
        </Link>
        <TextLink to="/areas">Compare all eight</TextLink>
      </nav>
    </article>
  );
}
