import { useRef, useState } from "react";
import { AgentCard } from "../components/AgentCard";
import { EnquiryForm } from "../components/EnquiryForm";
import { SelectField } from "../components/Field";
import { Note } from "../components/Note";
import { Photo } from "../components/Photo";
import { Button, Eyebrow } from "../components/ui";
import { developments, stages, type Development } from "../data/developments";
import { prefersReducedMotion } from "../lib/motion";

const Stage = ({ stage }: { stage: number }) => (
  <div className="flex flex-col gap-3">
    <ol className="flex gap-1.5" aria-label="Build stage">
      {stages.map((s, i) => (
        <li key={s} className={`h-1 grow ${i <= stage ? "bg-sage" : "bg-line"}`} aria-current={i === stage ? "step" : undefined}>
          <span className="unseen">{s}</span>
        </li>
      ))}
    </ol>
    <p className="t-label uppercase text-sage">
      Stage {stage + 1} of {stages.length}: {stages[stage]}
    </p>
  </div>
);

const Block = ({ dev, index, onAsk }: { dev: Development; index: number; onAsk: () => void }) => (
  <article id={dev.id} className="scroll-mt-24 border-t border-line">
    <div className={`wrap section-y grid gap-10 lg:gap-20 ${index % 2 ? "lg:grid-cols-[1fr_560px]" : "lg:grid-cols-[560px_1fr]"}`}>
      <div className={`relative aspect-[4/5] overflow-hidden rounded-kloof max-sm:aspect-square ${index % 2 ? "lg:order-2" : ""}`}>
        <div data-drift="0.7" className="absolute inset-0">
          <Photo name={dev.photo.name} alt={dev.photo.alt} sizes="(min-width: 1024px) 940px, 100vw" />
        </div>
      </div>
      <div className="flex flex-col gap-7">
        <Eyebrow>{dev.place}</Eyebrow>
        <h2 className="t-h2">{dev.name}</h2>
        <p className="t-card max-w-[560px] text-balance">{dev.line}</p>
        <p className="max-w-[600px] text-mist">{dev.text}</p>
        <Stage stage={dev.stage} />
        <table className="w-full text-left">
          <caption className="unseen">Home types at {dev.name}</caption>
          <thead>
            <tr className="t-label text-mist uppercase">
              <th className="pb-3 font-normal">Home</th>
              <th className="pb-3 font-normal">Size</th>
              <th className="pb-3 text-right font-normal">Price</th>
            </tr>
          </thead>
          <tbody>
            {dev.plans.map((p) => (
              <tr key={p.type} className="border-t border-line">
                <td className="py-3.5 pr-3">{p.type}</td>
                <td className="py-3.5 pr-3 whitespace-nowrap text-mist">{p.size}</td>
                <td className="py-3.5 text-right font-mono text-sm whitespace-nowrap">{p.price}</td>
              </tr>
            ))}
          </tbody>
        </table>
        <p className="border-l-2 border-sage pl-5">
          <strong className="font-semibold">The awkward question.</strong> <span className="text-mist">{dev.ask}</span>
        </p>
        <div className="flex flex-wrap items-center gap-x-8 gap-y-4">
          <Button onClick={onAsk}>Register interest</Button>
          <p className="t-small text-mist">
            {dev.homes} · Ready {dev.ready.charAt(0).toLowerCase() + dev.ready.slice(1)}
          </p>
        </div>
      </div>
    </div>
  </article>
);

export function NewDevelopments() {
  const [project, setProject] = useState(developments[0].id);
  const form = useRef<HTMLElement>(null);
  const chosen = developments.find((d) => d.id === project)!;
  const ask = (id: string) => {
    setProject(id);
    form.current?.scrollIntoView({ behavior: prefersReducedMotion() ? "auto" : "smooth" });
    form.current?.querySelector("select")?.focus({ preventScroll: true });
  };
  return (
    <>
      <section className="wrap page-top flex flex-col gap-10 pb-16 lg:gap-14 lg:pb-20">
        <div className="flex flex-col gap-6">
          <Eyebrow>NEW DEVELOPMENTS</Eyebrow>
          <h1 className="t-h1 max-w-[980px]">New developments in Cape Town that we would buy into ourselves</h1>
        </div>
        <div className="grid gap-8 lg:grid-cols-[1fr_400px] lg:items-end lg:gap-24">
          <ul className="flex flex-col">
            {developments.map((d) => (
              <li key={d.id} className="border-t border-line last:border-b">
                <a href={`#${d.id}`} className="grid grid-cols-[1fr_auto] items-baseline gap-x-6 gap-y-1 py-4 transition-colors duration-300 hover:text-sage sm:grid-cols-[1fr_1fr_auto]">
                  <span className="t-card">{d.name}</span>
                  <span className="t-small text-mist max-sm:order-3 max-sm:col-span-2">{d.homes}</span>
                  <span className="font-mono text-xs whitespace-nowrap">{d.from}</span>
                </a>
              </li>
            ))}
          </ul>
          <div className="flex flex-col gap-5">
            <p className="text-mist">We say no to most projects. The three we do sell are small, have a builder with finished work you can visit, and come with rules we have read to the end.</p>
            <Note>Sample projects for a concept website. None of them is being built.</Note>
          </div>
        </div>
      </section>
      {developments.map((d, i) => (
        <Block key={d.id} dev={d} index={i} onAsk={() => ask(d.id)} />
      ))}
      <section ref={form} aria-labelledby="interest" className="scroll-mt-10 bg-panel">
        <div className="wrap section-y grid gap-10 lg:grid-cols-[1fr_640px] lg:gap-24">
          <div className="flex flex-col items-start gap-7">
            <h2 id="interest" className="t-h2">
              Get the plans and the rules
            </h2>
            <p className="max-w-[440px] text-mist">Mei sends the floor plans together with the levy forecast and the finishes schedule. Read the last two first.</p>
            <AgentCard slug="mei" />
          </div>
          <EnquiryForm
            submit="Register interest"
            doneTitle="You are on the list, in theory"
            done={(name) => (
              <p>
                Thank you, {name}. You picked {chosen.name} in {chosen.place.charAt(0) + chosen.place.slice(1).toLowerCase()}. In real life, the plans, the levy forecast and the rules would now be on their way to you.
              </p>
            )}
          >
            <SelectField label="Which project?" value={project} onChange={setProject} options={developments.map((d) => ({ value: d.id, label: `${d.name}, ${d.homes}` }))} />
          </EnquiryForm>
        </div>
      </section>
    </>
  );
}
