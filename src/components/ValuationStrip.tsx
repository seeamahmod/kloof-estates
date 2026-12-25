import { Button } from "./ui";

/** Short closing line for inner pages. */
export const ValuationStrip = ({ title, text, to = "/valuation", action = "Book a valuation" }: { title: string; text: string; to?: string; action?: string }) => (
  <section className="on-sand bg-sage text-night">
    <div className="wrap flex flex-col items-start justify-between gap-7 py-14 lg:flex-row lg:items-center lg:py-18">
      <div className="flex max-w-[760px] flex-col gap-3">
        <h2 className="t-h3">{title}</h2>
        <p className="text-pine">{text}</p>
      </div>
      <Button to={to} tone="dark">
        {action}
      </Button>
    </div>
  </section>
);
