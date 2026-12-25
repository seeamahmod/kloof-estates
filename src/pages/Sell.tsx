import { useState } from "react";
import { CheckIcon } from "../components/icons";
import { Photo } from "../components/Photo";
import { Range } from "../components/Range";
import { Button, Eyebrow, Heading, TextLink } from "../components/ui";
import { ValuationStrip } from "../components/ValuationStrip";
import { steps } from "../data/process";
import { rand } from "../lib/format";

const detail = [
  { you: "Show us everything, the damp corner included.", we: "Measure, take notes and compare with what really sold nearby. The price opinion is two pages long and says how we got there." },
  { you: "Go through the repair list and pick what is worth doing.", we: "Book the certificates, the stylist and the film crew, and pay for the last two." },
  { you: "Keep the house ready for seven days, then for show days.", we: "Invite registered buyers one at a time. On day eight the campaign goes public." },
  { you: "Choose the offer you want to accept.", we: "Check that the money is there, put dates to every condition and phone the conveyancer weekly until it is done." },
];

const included = ["Film and photography", "Styling for the launch week", "Floor plan and measured areas", "Private preview for 4 200 registered buyers", "Show days with two specialists", "Weekly report with the buyers' own words", "Help with all compliance certificates", "One contact until transfer registers"];

const VAT = 0.15;

function Commission() {
  const [price, setPrice] = useState(18_000_000);
  const fee = (rate: number) => price * rate * (1 + VAT);
  const ours = fee(0.045);
  const rows = [
    { label: "Kloof, flat 4.5%", value: ours },
    { label: "Typical low, 5%", value: fee(0.05) },
    { label: "Typical high, 7.5%", value: fee(0.075) },
  ];
  return (
    <div className="flex flex-col gap-9 rounded-kloof bg-night p-6 text-sand sm:p-10">
      <Range label="Selling price" value={price} min={4_000_000} max={80_000_000} step={500_000} format={rand} onChange={setPrice} />
      <ul className="flex flex-col gap-6">
        {rows.map((r, i) => (
          <li key={r.label} className="flex flex-col gap-3">
            <span className="flex justify-between gap-4">
              <span className={i ? "text-mist" : "font-semibold"}>{r.label}</span>
              <span className="font-mono text-sm whitespace-nowrap">{rand(r.value)}</span>
            </span>
            <span className="h-1.5 bg-panel">
              <span className={`block h-full origin-left transition-transform duration-500 ease-out-soft ${i ? "bg-line" : "bg-sage"}`} style={{ transform: `scaleX(${r.value / rows[2].value})` }} />
            </span>
          </li>
        ))}
      </ul>
      <p className="border-t border-line pt-6 text-mist" aria-live="polite">
        You keep <strong className="font-semibold text-sand">{rand(rows[2].value - ours)}</strong> more than at the high end of the usual range. All amounts include 15% VAT.
      </p>
    </div>
  );
}

export const Sell = () => (
  <>
    <section className="wrap page-top grid gap-10 pb-16 lg:grid-cols-[1fr_520px] lg:gap-20 lg:pb-20">
      <div className="flex flex-col items-start justify-between gap-10">
        <div className="flex flex-col gap-6">
          <Eyebrow>SELL WITH KLOOF</Eyebrow>
          <h1 className="t-h1">Sell your Cape Town home once, and properly</h1>
        </div>
        <div className="flex max-w-[520px] flex-col items-start gap-8">
          <p className="text-mist">We take on fewer homes than we could. That leaves time for the things that move the price: preparation, a real launch and a quiet word with the right buyers first.</p>
          <div className="flex flex-wrap items-center gap-x-6 gap-y-3">
            <Button to="/valuation">Book a valuation</Button>
            <TextLink to="/stories">Read client stories</TextLink>
          </div>
        </div>
      </div>
      <div className="relative aspect-[4/3] overflow-hidden rounded-kloof lg:aspect-[4/5]">
        <div data-drift="0.7" className="absolute inset-0">
          <Photo name="fresnaye-villa" alt="White villa with a pool terrace in evening light" sizes="(min-width: 1024px) 560px, 100vw" priority />
        </div>
      </div>
    </section>

    <section aria-labelledby="process" className="bg-panel">
      <div className="wrap section-y flex flex-col gap-10 lg:gap-14">
        <h2 id="process" className="t-h2 max-w-[760px]">
          Who does what, from the first visit to transfer
        </h2>
        <ol>
          {steps.map((s, i) => (
            <li key={s.title} className="grid gap-x-6 gap-y-5 border-t border-line py-9 lg:grid-cols-[120px_1fr_1fr_1fr] lg:gap-x-12">
              <span className="font-display text-5xl leading-none tracking-[-0.04em] text-sage" aria-hidden="true">
                0{i + 1}
              </span>
              <div className="flex flex-col gap-3">
                <p className="t-eyebrow text-mist">{s.when}</p>
                <h3 className="t-card">{s.title}</h3>
              </div>
              <div className="flex flex-col gap-2">
                <h4 className="t-label uppercase text-sage">We</h4>
                <p className="text-mist">{detail[i].we}</p>
              </div>
              <div className="flex flex-col gap-2">
                <h4 className="t-label uppercase text-sage">You</h4>
                <p className="text-mist">{detail[i].you}</p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>

    <section id="commission" className="on-sand bg-sand text-night">
      <div className="wrap section-y grid gap-10 lg:grid-cols-[1fr_640px] lg:gap-24">
        <div className="flex flex-col gap-7">
          <Heading eyebrow="COMMISSION" tone="text-moss" title="One flat rate, paid at the end" />
          <p className="max-w-[460px] text-earth">You pay 4.5% plus VAT when transfer registers, and nothing before. If your home does not sell, the film, the photos and the styling are our problem.</p>
          <p className="max-w-[460px] text-earth">Move the slider to see what that means for your price, next to the usual range in Cape Town.</p>
        </div>
        <Commission />
      </div>
    </section>

    <section id="launch" className="bg-night">
      <div className="wrap section-y grid gap-10 lg:grid-cols-2 lg:gap-24">
        <div className="relative aspect-[4/3] overflow-hidden rounded-kloof">
          <div data-drift="0.8" className="absolute inset-0">
            <Photo name="concrete-terrace" alt="Terrace above the sea prepared for an evening viewing" sizes="(min-width: 1024px) 720px, 100vw" />
          </div>
        </div>
        <div className="flex flex-col gap-8">
          <h2 className="t-h2">What a proper launch includes</h2>
          <ul className="grid sm:grid-cols-2 sm:gap-x-6">
            {included.map((x) => (
              <li key={x} className="flex gap-3 border-t border-line py-4">
                <CheckIcon className="mt-1 shrink-0 text-sage" />
                {x}
              </li>
            ))}
          </ul>
          <TextLink to="/journal/what-happens-in-the-first-26-days" className="self-start">
            What happens in the first 26 days
          </TextLink>
        </div>
      </div>
    </section>
    <ValuationStrip title="Start with a number you can trust" text="One visit, a written price opinion within 48 hours, and no mandate to sign at the kitchen table." />
  </>
);
