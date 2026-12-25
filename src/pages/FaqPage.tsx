import { Accordion } from "../components/Accordion";
import { Eyebrow } from "../components/ui";
import { ValuationStrip } from "../components/ValuationStrip";
import { faqGroups } from "../data/faq";

export const FaqPage = () => (
  <>
    <section className="wrap page-top flex flex-col gap-8 pb-10">
      <Eyebrow>QUESTIONS</Eyebrow>
      <h1 className="t-h1 max-w-[900px]">Cape Town property questions, answered without small print</h1>
      <ul className="flex flex-wrap gap-2">
        {faqGroups.map((g) => (
          <li key={g.id}>
            <a href={`#${g.id}`} className="flex h-11 items-center rounded-kloof border border-sand/32 px-5 leading-none transition-colors duration-300 hover:border-sand">
              {g.title}
            </a>
          </li>
        ))}
      </ul>
    </section>
    {faqGroups.map((g, i) => (
      <section key={g.id} id={g.id} aria-labelledby={`${g.id}-title`} className="wrap grid gap-8 py-10 lg:grid-cols-[400px_1fr] lg:gap-24 lg:py-14">
        <h2 id={`${g.id}-title`} className="t-h3 self-start lg:sticky lg:top-24">
          {g.title}
        </h2>
        <Accordion items={g.items} startOpen={i ? -1 : 0} />
      </section>
    ))}
    <div className="h-10 lg:h-16" />
    <ValuationStrip title="Yours is not here?" text="Ask it anyway. If three people ask the same thing, it goes on this page." to="/contact" action="Ask a specialist" />
  </>
);
