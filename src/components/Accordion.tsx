import { useId, useState } from "react";
import type { Faq } from "../data/faq";
import { keepAmounts } from "../lib/format";
import { MinusIcon, PlusIcon } from "./icons";

/** One answer open at a time. The first one starts open, as in the design. */
export function Accordion({ items, startOpen = 0, as: Tag = "h3" }: { items: Faq[]; startOpen?: number; as?: "h3" | "h4" }) {
  const id = useId();
  const [open, setOpen] = useState(startOpen);
  return (
    <div className="border-b border-line">
      {items.map((item, i) => {
        const isOpen = open === i;
        return (
          <div key={item.q} className="border-t border-line">
            <Tag>
              <button
                type="button"
                aria-expanded={isOpen}
                aria-controls={`${id}-${i}`}
                onClick={() => setOpen(isOpen ? -1 : i)}
                className="group flex w-full items-center gap-6 py-6 text-left lg:pt-7 lg:pb-7"
              >
                <span className="grow font-display text-lg leading-[1.3] font-medium tracking-[-0.02em] sm:text-[1.375rem]">{item.q}</span>
                <span
                  className={`grid size-10 shrink-0 place-items-center rounded-full border transition-colors duration-300 ${isOpen ? "border-sage bg-sage text-night" : "border-sand/32 group-hover:border-sand"}`}
                >
                  {isOpen ? <MinusIcon /> : <PlusIcon />}
                </span>
              </button>
            </Tag>
            <div id={`${id}-${i}`} aria-hidden={!isOpen} className={`fold ${isOpen ? "-mt-3" : ""}`} data-open={isOpen}>
              <div>
                <p className="max-w-[620px] pb-7 text-mist">{keepAmounts(item.a)}</p>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
