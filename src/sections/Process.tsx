import { Heading } from "../components/ui";
import { steps } from "../data/process";

/**
 * The contour line from the about section comes in from the left edge here and becomes the progress line.
 * Without motion the first step is marked, as in the design.
 */
export const Process = () => (
  <section data-section="07" className="overflow-x-clip bg-panel">
    <div className="wrap section-y flex flex-col gap-12 lg:gap-18">
      <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end lg:gap-10">
        <Heading eyebrow="05 · SELLING PROCESS" title="How selling your Cape Town home with Kloof works" className="lg:max-w-[700px]" />
        <p className="font-mono text-sm leading-[1.4] text-sage">Most of our homes sell within 6 weeks of launch.</p>
      </div>
      <ol data-progress className="process relative grid gap-10 sm:grid-cols-2 sm:gap-x-6 lg:grid-cols-4">
        {steps.map((s, i) => (
          <li key={s.title} data-step className="relative flex flex-col gap-4 pt-[34px]">
            <span className="absolute inset-x-0 top-0 h-0.5 bg-line" />
            {i === 0 && <span data-bar="0.3" aria-hidden="true" className="process-lead absolute top-0 right-full h-0.5 w-[max(20px,calc((100vw-1320px)/2))] origin-left bg-sage" />}
            <span data-bar aria-hidden="true" className={`process-bar absolute top-0 left-0 h-0.5 w-full origin-left bg-sage ${i > 0 ? "lg:-left-6 lg:w-[calc(100%+24px)]" : ""}`} />
            <span className="process-number font-display text-[4.5rem] leading-none tracking-[-0.04em]" aria-hidden="true">
              0{i + 1}
            </span>
            <p className="t-eyebrow text-mist">{s.when}</p>
            <h3 className="font-display text-2xl leading-[1.2] font-medium tracking-[-0.02em]">{s.title}</h3>
            <p className="text-sm leading-[1.6] text-mist">{s.text}</p>
          </li>
        ))}
      </ol>
    </div>
  </section>
);
