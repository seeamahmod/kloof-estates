import { Accordion } from "../components/Accordion";
import { Button, Eyebrow } from "../components/ui";
import { homeFaq } from "../data/faq";

export const Faq = () => (
  <section data-section="09" className="bg-night">
    <div className="wrap section-y grid gap-10 lg:grid-cols-[400px_1fr] lg:gap-24">
      <div className="flex flex-col items-start gap-7 self-start lg:sticky lg:top-20">
        <Eyebrow>07 · FAQ</Eyebrow>
        <h2 className="font-display text-[clamp(2.125rem,1.5rem+2vw,3rem)] leading-[1.06] font-medium tracking-[-0.04em]">Questions Cape Town buyers and sellers ask us</h2>
        <p className="max-w-[380px] text-mist">Straight answers from our team. Ask us anything else on WhatsApp, we reply within the hour.</p>
        <Button to="/contact" tone="outline">
          Ask a specialist
        </Button>
      </div>
      <Accordion items={homeFaq} />
    </div>
  </section>
);
