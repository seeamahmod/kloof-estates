import { useState } from "react";
import { AgentCard } from "../components/AgentCard";
import { Photo } from "../components/Photo";
import { Range } from "../components/Range";
import { Button, Eyebrow, Heading, TextLink } from "../components/ui";
import { ValuationStrip } from "../components/ValuationStrip";
import { rand } from "../lib/format";
import { dutyBandFor, dutyBands, transferDuty } from "../lib/transfer-duty";

const path = [
  { when: "Weeks 1 to 4", title: "Choose from where you are", text: "We walk through homes on a video call and point the camera at the parts nobody films. You fly in once, for the two or three that survive." },
  { when: "Week 5", title: "Offer and signature", text: "The offer to purchase is binding, so every condition gets a date. You sign at home. Some papers need a notary, and we tell you which." },
  { when: "Weeks 5 to 7", title: "Money arrives on record", text: "Your bank sends the funds to the conveyancer's trust account. Keep the proof of payment. It is your ticket out again." },
  { when: "Weeks 7 to 10", title: "Bond, if you want one", text: "Banks usually lend a non-resident up to half of the price. We introduce you to a broker who does this every week." },
  { when: "Weeks 10 to 14", title: "Duty, transfer, title deed", text: "The conveyancer pays the transfer duty and registers the home. Then your bank has the title deed endorsed as non-resident." },
];

function DutyCalculator() {
  const [price, setPrice] = useState(24_500_000);
  const duty = transferDuty(price);
  const band = dutyBandFor(price);
  return (
    <div className="flex flex-col gap-9 rounded-kloof bg-night p-6 text-sand sm:p-10">
      <Range label="Purchase price" value={price} min={1_000_000} max={90_000_000} step={250_000} format={rand} onChange={setPrice} />
      <div className="flex flex-col gap-3" aria-live="polite">
        <p className="t-label uppercase text-mist">Transfer duty</p>
        <p className="font-display text-[clamp(2.125rem,1.4rem+2.6vw,3.5rem)] leading-none font-medium tracking-[-0.04em] whitespace-nowrap text-sage">{rand(duty)}</p>
        <p className="text-mist">{duty ? `${((duty / price) * 100).toFixed(1)}% of the price` : "No duty at this price"}</p>
      </div>
      <table className="t-small w-full text-left">
        <caption className="t-label pb-4 text-left uppercase text-mist">How SARS works it out</caption>
        <tbody>
          {dutyBands.map((b, i) => {
            const upper = dutyBands[i + 1]?.from;
            return (
              <tr key={b.from} className={`border-t border-line ${b === band ? "text-sand" : "text-mist"}`} aria-current={b === band ? "true" : undefined}>
                <td className="py-3 pr-3">{upper ? `Up to ${rand(upper)}` : `Above ${rand(b.from)}`}</td>
                <td className="py-3 text-right">
                  {b === band && <span className="mr-2 inline-block size-1.5 rounded-full bg-sage align-middle" />}
                  {b.rate ? `${b.base ? `${rand(b.base)} + ` : ""}${Math.round(b.rate * 100)}% above ${rand(b.from)}` : "0%"}
                </td>
              </tr>
            );
          })}
        </tbody>
      </table>
      <p className="t-small text-mist">
        Rates for the 2027 tax year, unchanged since 1 April 2025. Checked on 25 December 2026 at{" "}
        <a href="https://www.sars.gov.za/tax-rates/transfer-duty/" target="_blank" rel="noopener noreferrer" className="text-sand underline underline-offset-4">
          sars.gov.za
        </a>
        . An estimate, not tax advice.
      </p>
    </div>
  );
}

export const Invest = () => (
  <>
    <section className="wrap page-top flex flex-col gap-10 pb-16 lg:gap-14 lg:pb-20">
      <div className="grid gap-8 lg:grid-cols-[1fr_400px] lg:items-end lg:gap-24">
        <div className="flex flex-col gap-6">
          <Eyebrow>BUYING FROM ABROAD</Eyebrow>
          <h1 className="t-h1">Buy a home in Cape Town while you live somewhere else</h1>
        </div>
        <div className="flex flex-col items-start gap-6">
          <p className="text-mist">You may own a home here without living here. The skill lies in the order of the steps and in two pieces of paper that let you leave with your money.</p>
          <Button to="/contact">Talk to Priya</Button>
        </div>
      </div>
      <div className="relative h-[320px] overflow-hidden rounded-kloof sm:h-[440px] lg:h-[520px]">
        <div data-drift="0.6" className="absolute inset-0">
          <Photo name="villa-pool" alt="Villa with a long pool on a green cliff above the sea" sizes="(min-width: 1366px) 1452px, 100vw" priority />
        </div>
      </div>
    </section>

    <section aria-labelledby="path" className="bg-panel">
      <div className="wrap section-y grid gap-10 lg:grid-cols-[400px_1fr] lg:gap-24">
        <div className="flex flex-col gap-7 self-start lg:sticky lg:top-24">
          <h2 id="path" className="t-h2">
            Fourteen weeks, in order
          </h2>
          <p className="text-mist">A normal purchase from abroad takes about this long. Paying in cash saves two to three weeks.</p>
          <AgentCard slug="priya" />
        </div>
        <ol>
          {path.map((s, i) => (
            <li key={s.title} className="grid gap-x-8 gap-y-3 border-t border-line py-8 last:border-b sm:grid-cols-[150px_1fr]">
              <p className="t-label uppercase leading-[1.5] text-sage">{s.when}</p>
              <div className="flex flex-col gap-3">
                <h3 className="t-card">
                  {i + 1}. {s.title}
                </h3>
                <p className="text-mist">{s.text}</p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>

    <section id="duty" className="on-sand bg-sand text-night">
      <div className="wrap section-y grid gap-10 lg:grid-cols-[1fr_640px] lg:gap-24">
        <div className="flex flex-col items-start gap-7">
          <Heading eyebrow="TRANSFER DUTY CALCULATOR" tone="text-moss" title="The cost most buyers forget" />
          <p className="max-w-[460px] text-earth">Transfer duty is the same for residents and non-residents. The buyer pays it before the home can be registered.</p>
          <p className="max-w-[460px] text-earth">Buying new from a developer with a VAT number? Then VAT is in the price and this tax does not apply.</p>
          <TextLink to="/journal/transfer-duty-explained">See worked examples</TextLink>
        </div>
        <DutyCalculator />
      </div>
    </section>

    <section aria-labelledby="papers" className="bg-night">
      <div className="wrap section-y flex flex-col gap-10 lg:gap-14">
        <h2 id="papers" className="t-h2 max-w-[760px]">
          Two papers you will be glad you kept
        </h2>
        <div className="grid gap-4 lg:grid-cols-2 lg:gap-6">
          {[
            ["The deal receipt", "Your South African bank confirms that foreign money came in, when, and how much. Without it, nobody can show later that the money was yours to take back."],
            ["The endorsed title deed", "A note on the deed says that a non-resident owns the home. Banks look for it when you sell and want to send the proceeds abroad."],
          ].map(([t, x], i) => (
            <div key={t} className="flex flex-col gap-4 rounded-kloof border border-line bg-panel p-7 sm:p-10">
              <span className="font-display text-5xl leading-none tracking-[-0.04em] text-sage" aria-hidden="true">
                0{i + 1}
              </span>
              <h3 className="t-card">{t}</h3>
              <p className="text-mist">{x}</p>
            </div>
          ))}
        </div>
        <TextLink to="/journal/buying-a-cape-town-home-from-abroad" className="self-start">
          Read the full guide to the paperwork
        </TextLink>
      </div>
    </section>
    <ValuationStrip title="Bring your awkward questions" text="Time zones, trusts, two passports, a brother-in-law who wants a share. We have met most of them." to="/contact" action="Ask a specialist" />
  </>
);
