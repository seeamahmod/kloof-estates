import { Note } from "../components/Note";
import { Photo } from "../components/Photo";
import { Eyebrow } from "../components/ui";
import { ValuationStrip } from "../components/ValuationStrip";
import { stories, type Story } from "../data/stories";

const Results = ({ items }: { items: Story["results"] }) => (
  <dl className="flex flex-wrap gap-x-10 gap-y-4 border-t border-dune pt-5">
    {items.map(([v, k]) => (
      <div key={k} className="flex flex-col-reverse justify-end gap-1">
        <dt className="t-small text-earth">{k}</dt>
        <dd className="font-display text-xl leading-[1.1] font-medium tracking-[-0.02em]">{v}</dd>
      </div>
    ))}
  </dl>
);

export function Stories() {
  const [first, ...rest] = stories;
  return (
    <div className="on-sand bg-sand text-night">
      <section className="wrap page-top flex flex-col gap-12 pb-16 lg:gap-16">
        <div className="grid gap-6 lg:grid-cols-[1fr_400px] lg:items-end lg:gap-24">
          <div className="flex flex-col gap-6">
            <Eyebrow tone="text-moss">CLIENT STORIES</Eyebrow>
            <h1 className="t-h1">Twelve moves, told by the people who made them</h1>
          </div>
          <Note tone="sand">These people and their moves are invented for a concept website. The problems are the usual ones.</Note>
        </div>
        <figure className="grid gap-8 border-t border-dune pt-10 lg:grid-cols-[480px_1fr] lg:gap-24 lg:pt-14">
          <div className="relative aspect-[4/5] overflow-hidden rounded-kloof">
            <div data-settle className="absolute inset-0 origin-top">
              <Photo name={first.photo.name} alt={first.photo.alt} sizes="(min-width: 1024px) 520px, 100vw" className="object-top" />
            </div>
          </div>
          <div className="flex flex-col justify-center gap-8">
            <blockquote className="t-statement">“{first.quote}”</blockquote>
            <figcaption className="flex flex-col gap-2">
              <span className="font-semibold">{first.name}</span>
              <span className="t-label leading-[1.5] text-earth">{first.line}</span>
            </figcaption>
            <Results items={first.results} />
          </div>
        </figure>
      </section>
      <section aria-labelledby="more-stories" className="wrap pb-20 lg:pb-28">
        <h2 id="more-stories" className="unseen">
          More stories
        </h2>
        <div className="gap-6 md:columns-2 lg:columns-3">
          {rest.map((s, i) => (
            <figure key={s.name} className="mb-6 flex break-inside-avoid flex-col gap-6 rounded-kloof border border-dune p-6 sm:p-7">
              <div className={`relative overflow-hidden rounded-kloof ${s.photo.portrait ? "aspect-[4/5]" : "aspect-[3/2]"}`}>
                <Photo name={s.photo.name} alt={s.photo.alt} sizes="(min-width: 768px) 420px, 100vw" className={s.photo.portrait ? "object-top" : ""} />
              </div>
              <p className="font-mono text-xs leading-none text-earth">[ {String(i + 2).padStart(2, "0")} / 12 ]</p>
              <blockquote className="text-lg leading-[1.5]">“{s.quote}”</blockquote>
              <figcaption className="flex flex-col gap-2">
                <span className="font-semibold">{s.name}</span>
                <span className="t-label leading-[1.5] text-earth">{s.line}</span>
              </figcaption>
              <Results items={s.results} />
            </figure>
          ))}
        </div>
      </section>
      <ValuationStrip title="Number thirteen could be yours" text="Tell us what you want to move away from, and what you want to move towards." to="/contact" action="Start a conversation" />
    </div>
  );
}
