import { useState } from "react";
import { useParams } from "react-router-dom";
import { AgentCard } from "../components/AgentCard";
import { EnquiryForm } from "../components/EnquiryForm";
import { Choices } from "../components/Field";
import { Gallery } from "../components/Gallery";
import { CheckIcon } from "../components/icons";
import { ListingCard } from "../components/ListingCard";
import { Note } from "../components/Note";
import { Specs } from "../components/Specs";
import { Eyebrow, TextLink } from "../components/ui";
import { areaBySlug } from "../data/areas";
import { homeTypes, listingBySlug, listings, type Listing } from "../data/listings";
import { agentBySlug } from "../data/team";
import { rand } from "../lib/format";
import { transferDuty } from "../lib/transfer-duty";
import { NotFound } from "./NotFound";

const days = ["Weekday", "Saturday"].map((d) => ({ value: d, label: d }));
const times = ["Morning", "Midday", "Late light"].map((t) => ({ value: t, label: t }));

function Costs({ home }: { home: Listing }) {
  const rows = [
    { label: "Municipal rates", value: home.costs.rates },
    ...(home.costs.levy ? [{ label: "Body corporate levy", value: home.costs.levy }] : []),
    { label: "Electricity, water and refuse", value: home.costs.utilities },
    { label: home.type === "farm" ? "Garden, vines and pool" : "Garden, pool and upkeep", value: home.costs.care },
  ];
  const total = rows.reduce((sum, r) => sum + r.value, 0);
  const top = Math.max(...rows.map((r) => r.value));
  return (
    <section aria-labelledby="costs" className="flex flex-col gap-6">
      <h2 id="costs" className="t-h3">
        What it costs to run
      </h2>
      <ul className="flex flex-col">
        {rows.map((r) => (
          <li key={r.label} className="flex flex-col gap-3 border-t border-line py-4">
            <span className="flex justify-between gap-4">
              <span className="text-mist">{r.label}</span>
              <span className="font-mono text-sm">{rand(r.value)}</span>
            </span>
            <span className="h-0.5 bg-line">
              <span className="block h-full origin-left bg-sage" style={{ transform: `scaleX(${r.value / top})` }} />
            </span>
          </li>
        ))}
        <li className="flex justify-between gap-4 border-t border-sage py-5 font-semibold">
          <span>Total each month</span>
          <span className="font-mono text-sm">{rand(total)}</span>
        </li>
      </ul>
      <Note>Sample figures for a concept website. Once, at purchase: transfer duty of about {rand(transferDuty(home.price))} at the 2027 SARS rates.</Note>
    </section>
  );
}

function Viewing({ home }: { home: Listing }) {
  const [day, setDay] = useState("Weekday");
  const [time, setTime] = useState("Late light");
  const agent = agentBySlug(home.agent).name.split(" ")[0];
  return (
    <section id="viewing" aria-labelledby="viewing-title" className="bg-panel">
      <div className="wrap section-y grid gap-10 lg:grid-cols-[1fr_640px] lg:gap-24">
        <div className="flex flex-col items-start gap-7">
          <h2 id="viewing-title" className="t-h2 max-w-[520px]">
            See it in person
          </h2>
          <p className="max-w-[440px] text-mist">Viewings are one household at a time and last as long as you need. Tell us when it suits you, and {agent} will meet you at the gate.</p>
          <AgentCard slug={home.agent} />
        </div>
        <EnquiryForm
          submit="Request a viewing"
          doneTitle="Your request is complete"
          done={(name) => (
            <p>
              Thank you, {name}. You asked to see {home.title} ({home.ref}) on a {day === "Weekday" ? "weekday" : day}, {time.toLowerCase()}. At a real agency, {agent} would now call you to agree on the hour.
            </p>
          )}
          message={{ label: "Anything we should know?", placeholder: "For example: two of us, one dog, and we would like to see the garage" }}
        >
          <Choices label="Which day?" name="day" options={days} value={day} onChange={setDay} />
          <Choices label="What time?" name="time" options={times} value={time} onChange={setTime} />
        </EnquiryForm>
      </div>
    </section>
  );
}

export function HomeDetail() {
  const home = listingBySlug(useParams().slug);
  if (!home) return <NotFound />;
  const area = areaBySlug(home.area)!;
  const facts = [
    ["Reference", home.ref],
    ["Type", homeTypes[home.type]],
    ["Floor area", `${home.size} m²`],
    ...(home.plot ? [["Plot", home.plot]] : []),
    ["Parking", home.parking],
    ["Built", home.built],
  ];
  const others = [...listings.filter((l) => l.area === home.area), ...listings].filter((l, i, all) => l.slug !== home.slug && all.indexOf(l) === i).slice(0, 2);

  return (
    <article key={home.slug}>
      <header className="wrap page-top flex flex-col gap-8 pb-10">
        <TextLink to="/buy" className="-my-3 self-start text-mist">
          All homes for sale
        </TextLink>
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div className="flex flex-col gap-5">
            <Eyebrow>{home.place}</Eyebrow>
            <h1 className="t-h1 max-w-[860px]">{home.title}</h1>
          </div>
          <div className="flex flex-col gap-4 lg:items-end">
            <p className="font-display text-[2rem] leading-none font-medium tracking-[-0.03em] whitespace-nowrap">{rand(home.price)}</p>
            <Specs bed={home.beds} bath={home.baths} size={home.size} />
          </div>
        </div>
      </header>

      <div className="wrap">
        <Gallery shots={home.photos} label={`Photos of ${home.title}`} />
      </div>

      <div className="wrap section-y grid gap-14 lg:grid-cols-[1fr_440px] lg:gap-24">
        <div className="flex flex-col gap-14">
          <section aria-labelledby="about-home" className="flex flex-col gap-6">
            <h2 id="about-home" className="t-statement">
              {home.summary}
            </h2>
            {home.story.map((p) => (
              <p key={p} className="max-w-[680px] text-mist">
                {p}
              </p>
            ))}
          </section>
          <section aria-labelledby="features" className="flex flex-col gap-6">
            <h2 id="features" className="t-h3">
              What is here
            </h2>
            <ul className="grid sm:grid-cols-2 sm:gap-x-6">
              {home.features.map((f) => (
                <li key={f} className="flex gap-3 border-t border-line py-4">
                  <CheckIcon className="mt-1 shrink-0 text-sage" />
                  {f}
                </li>
              ))}
            </ul>
          </section>
          <aside className="on-sand flex flex-col gap-3 rounded-kloof bg-sand p-7 text-night">
            <h2 className="t-title">Know this first</h2>
            <p className="text-earth">{home.knowFirst}</p>
          </aside>
        </div>
        <div className="flex flex-col gap-14">
          <section aria-labelledby="facts" className="flex flex-col gap-6">
            <h2 id="facts" className="t-h3">
              The facts
            </h2>
            <dl>
              {facts.map(([k, v]) => (
                <div key={k} className="flex justify-between gap-6 border-t border-line py-4 last:border-b">
                  <dt className="text-mist">{k}</dt>
                  <dd className="text-right">{v}</dd>
                </div>
              ))}
            </dl>
            <TextLink to={`/areas/${area.slug}`} className="self-start">
              What {area.name} is like to live in
            </TextLink>
          </section>
          <Costs home={home} />
        </div>
      </div>

      <Viewing home={home} />

      <section aria-labelledby="others" className="wrap section-y flex flex-col gap-10 lg:gap-14">
        <h2 id="others" className="t-h2">
          You may also like
        </h2>
        <div className="grid gap-x-6 gap-y-14 md:grid-cols-2">
          {others.map((l) => (
            <ListingCard key={l.slug} home={l} sizes="(min-width: 768px) 720px, 100vw" />
          ))}
        </div>
      </section>
    </article>
  );
}
