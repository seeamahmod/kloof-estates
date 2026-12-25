import { useRef, useState, type MouseEvent, type PointerEvent } from "react";
import { Link } from "react-router-dom";
import { AreaPhoto } from "../components/AreaPhoto";
import { ArrowUpRightIcon } from "../components/icons";
import { Button, Heading } from "../components/ui";
import { areas } from "../data/areas";

export function AreaGuide() {
  const [active, setActive] = useState(0);
  // On touch screens the first tap shows the area and the second one opens its guide.
  const firstTap = useRef(false);
  const press = (e: PointerEvent, i: number) => (firstTap.current = e.pointerType !== "mouse" && i !== active);
  const click = (e: MouseEvent, i: number) => {
    if (firstTap.current) e.preventDefault();
    firstTap.current = false;
    setActive(i);
  };
  const area = areas[active];

  return (
    <section data-section="05" className="on-sand bg-sand text-night">
      <div className="wrap section-y grid gap-10 lg:grid-cols-[minmax(0,720fr)_minmax(0,520fr)] lg:gap-20">
        <div className="flex flex-col items-start gap-7">
          <Heading eyebrow="03 · AREA GUIDES" tone="text-moss" title="Cape Town neighbourhoods, explained by people who live there" className="gap-7" />
          <p className="text-earth">
            Prices, school runs, wind, traffic and the best coffee. Our free suburb guides are updated every quarter with real sales data from the Deeds Office.
          </p>
          <div className="w-full lg:hidden">
            <AreaPhoto area={area} />
          </div>
          <ul className="w-full border-b border-dune">
            {areas.map((a, i) => (
              <li key={a.slug} className="border-t border-dune">
                <Link
                  to={`/areas/${a.slug}`}
                  onPointerDown={(e) => press(e, i)}
                  onPointerEnter={(e) => e.pointerType === "mouse" && setActive(i)}
                  onFocus={() => !firstTap.current && setActive(i)}
                  onClick={(e) => click(e, i)}
                  className={`grid grid-cols-[15px_1fr_18px] items-center gap-x-5 gap-y-1.5 py-4 transition-opacity duration-300 sm:h-[69px] sm:grid-cols-[15px_1fr_auto_18px] sm:py-0 ${i === active ? "" : "opacity-48"}`}
                >
                  <span className="font-mono text-xs leading-none">0{i + 1}</span>
                  <span className="font-display text-[1.375rem] leading-[1.1] font-medium tracking-[-0.02em] sm:text-[1.625rem]">{a.name}</span>
                  <span className="font-mono text-xs leading-none max-sm:col-start-2 max-sm:row-start-2">
                    Median {a.median} · {a.days}
                  </span>
                  <ArrowUpRightIcon className="max-sm:col-start-3 max-sm:row-start-1" />
                </Link>
              </li>
            ))}
          </ul>
          <Button to={`/areas/${area.slug}`} tone="dark">
            Read the {area.short} guide
          </Button>
        </div>
        <div className="hidden lg:block">
          <div className="sticky top-20">
            <AreaPhoto area={area} />
          </div>
        </div>
      </div>
    </section>
  );
}
