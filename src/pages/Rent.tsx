import { useRef, useState } from "react";
import { EnquiryForm } from "../components/EnquiryForm";
import { SelectField } from "../components/Field";
import { Note } from "../components/Note";
import { AgentCard } from "../components/AgentCard";
import { Photo } from "../components/Photo";
import { Specs } from "../components/Specs";
import { Button, Eyebrow, Heading } from "../components/ui";
import { rentals } from "../data/rentals";
import { rand } from "../lib/format";
import { prefersReducedMotion } from "../lib/motion";

const care = [
  { title: "Finding the tenant", text: "Photos, viewings, credit checks and a phone call to the last two landlords. You choose from people we would let to ourselves.", fee: "One month's rent, once" },
  { title: "Looking after the lease", text: "Rent collection, three inspections a year, a statement on the second of each month and one person who picks up the phone.", fee: "8% of the rent" },
  { title: "Fixing things", text: "Our own list of plumbers, electricians and roofers. We ask you before any job above R 2 500, and never before stopping a leak.", fee: "At cost, no markup" },
];

export function Rent() {
  const [home, setHome] = useState(rentals[0].id);
  const form = useRef<HTMLElement>(null);
  const ask = (id: string) => {
    setHome(id);
    form.current?.scrollIntoView({ behavior: prefersReducedMotion() ? "auto" : "smooth" });
    form.current?.querySelector("select")?.focus({ preventScroll: true });
  };
  const chosen = rentals.find((r) => r.id === home)!;

  return (
    <>
      <section className="wrap page-top grid gap-8 pb-14 lg:grid-cols-[1fr_400px] lg:items-end lg:gap-24 lg:pb-20">
        <div className="flex flex-col gap-6">
          <Eyebrow>RENTALS</Eyebrow>
          <h1 className="t-h1">Long-term rentals in Cape Town, for people who want to stay</h1>
        </div>
        <p className="text-mist">Twelve months or longer, with an owner we know and a repair team that turns up. Every card says when you can move in and what we agreed about pets.</p>
      </section>

      <section aria-labelledby="rentals" className="wrap pb-20 lg:pb-28">
        <h2 id="rentals" className="unseen">
          Homes to rent
        </h2>
        <ul>
          {rentals.map((r) => (
            <li key={r.id} className="grid gap-6 border-t border-line py-8 last:border-b md:grid-cols-[300px_1fr] lg:grid-cols-[360px_1fr_220px] lg:items-center lg:gap-14">
              <div className="relative aspect-[4/3] overflow-hidden rounded-kloof">
                <div data-settle className="absolute inset-0">
                  <Photo name={r.photo.name} alt={r.photo.alt} sizes="(min-width: 768px) 480px, 100vw" />
                </div>
              </div>
              <div className="flex flex-col gap-4">
                <p className="t-label text-sage">{r.place}</p>
                <h3 className="t-card">{r.title}</h3>
                <Specs bed={r.beds} bath={r.baths} size={r.size} />
                <dl className="t-small grid gap-x-6 gap-y-1 text-mist sm:grid-cols-[auto_1fr]">
                  <dt className="text-sand">Available</dt>
                  <dd>{r.from}</dd>
                  <dt className="text-sand">Lease</dt>
                  <dd>{r.terms}</dd>
                  <dt className="text-sand">Pets</dt>
                  <dd>{r.pets}</dd>
                </dl>
              </div>
              <div className="flex items-center justify-between gap-5 md:col-start-2 lg:col-start-3 lg:flex-col lg:items-end">
                <p className="font-display text-[1.375rem] leading-tight font-medium tracking-[-0.02em] lg:text-right">
                  {rand(r.rent)} <span className="t-small block font-sans font-normal tracking-normal text-mist">per month</span>
                </p>
                <Button tone="outline" onClick={() => ask(r.id)}>
                  Ask to view
                </Button>
              </div>
            </li>
          ))}
        </ul>
      </section>

      <section ref={form} id="enquire" aria-labelledby="enquire-title" className="scroll-mt-10 bg-panel">
        <div className="wrap section-y grid gap-10 lg:grid-cols-[1fr_640px] lg:gap-24">
          <div className="flex flex-col items-start gap-7">
            <h2 id="enquire-title" className="t-h2">
              Ask to view a rental
            </h2>
            <p className="max-w-[440px] text-mist">Lindiwe replies in the order people write. We never ask for bank statements or identity documents through a website.</p>
            <AgentCard slug="lindiwe" />
          </div>
          <EnquiryForm
            submit="Ask to view"
            doneTitle="Your request is complete"
            done={(name) => (
              <p>
                Thank you, {name}. You asked about {chosen.title}, available {chosen.from === "Now" ? "now" : `from ${chosen.from}`}. A real letting desk would now offer you two viewing times.
              </p>
            )}
            message={{ label: "Who will live there?", placeholder: "For example: two adults, one toddler and a calm greyhound" }}
          >
            <SelectField label="Which home?" value={home} onChange={setHome} options={rentals.map((r) => ({ value: r.id, label: `${r.title}, ${rand(r.rent)}` }))} />
          </EnquiryForm>
        </div>
      </section>

      <section id="owners" className="on-sand bg-sand text-night">
        <div className="wrap section-y flex flex-col gap-10 lg:gap-16">
          <Heading eyebrow="FOR OWNERS" tone="text-moss" title="You own it. We answer the Sunday phone calls." className="max-w-[820px]" />
          <ol className="grid gap-10 lg:grid-cols-3 lg:gap-6">
            {care.map((c, i) => (
              <li key={c.title} className="flex flex-col gap-4 border-t border-dune pt-7">
                <span className="font-mono text-xs leading-none text-earth">0{i + 1}</span>
                <h3 className="t-card">{c.title}</h3>
                <p className="grow text-earth">{c.text}</p>
                <p className="font-mono text-sm">{c.fee}</p>
              </li>
            ))}
          </ol>
          <div className="flex flex-wrap items-center gap-6">
            <Button to="/contact" tone="dark">
              Let your home with us
            </Button>
            <Note tone="sand" className="max-w-[420px]">Sample rentals and fees for a concept website. None of these homes is available.</Note>
          </div>
        </div>
      </section>
    </>
  );
}
