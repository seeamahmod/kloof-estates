import { useRef, useState, type MouseEvent, type PointerEvent } from "react";
import { Link } from "react-router-dom";
import { AreaPhoto } from "../components/AreaPhoto";
import { ArrowLeftIcon, ArrowRightIcon, ArrowUpRightIcon } from "../components/icons";
import { Button, Heading, SquareButton, TextLink } from "../components/ui";
import { areas } from "../data/areas";
import { prefersReducedMotion } from "../lib/motion";

/** The list turns like a page: the five areas of the design first, the others after a swipe or an arrow. */
const PAGE = 5;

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

  const list = useRef<HTMLUListElement>(null);
  const [page, setPage] = useState(0);
  const turn = (to: number) => {
    const el = list.current!;
    el.scrollTo({ left: to * (el.scrollWidth - el.clientWidth), behavior: prefersReducedMotion() ? "auto" : "smooth" });
  };
  // The photo always belongs to an area that can be seen in the list.
  const settle = () => {
    const el = list.current!;
    const now = Math.round(el.scrollLeft / (el.scrollWidth - el.clientWidth || 1));
    if (now === page) return;
    setPage(now);
    if (Math.floor(active / PAGE) !== now) setActive(now * PAGE);
  };

  return (
    <section data-section="05" className="on-sand bg-sand text-night">
      <div className="wrap section-y grid gap-10 lg:grid-cols-[minmax(0,720fr)_minmax(0,520fr)] lg:gap-20">
        <div className="flex min-w-0 flex-col items-start gap-7">
          <Heading eyebrow="03 · AREA GUIDES" tone="text-moss" title="Cape Town neighbourhoods, explained by people who live there" className="gap-7" />
          <p className="text-earth">
            Prices, school runs, wind, traffic and the best coffee. Our free suburb guides are updated every quarter with real sales data from the Deeds Office.
          </p>
          <div className="w-full lg:hidden">
            <AreaPhoto area={area} />
          </div>
          <ul
            ref={list}
            onScroll={settle}
            aria-label="Area guides"
            className="rail relative grid w-full snap-x snap-mandatory auto-cols-[calc(100%-32px)] grid-flow-col grid-rows-5 gap-x-4 overflow-x-auto border-b border-dune sm:auto-cols-[100%] sm:gap-x-10"
          >
            {areas.map((a, i) => (
              <li key={a.slug} className="snap-start border-t border-dune">
                <Link
                  to={`/areas/${a.slug}`}
                  onPointerDown={(e) => press(e, i)}
                  onPointerEnter={(e) => e.pointerType === "mouse" && setActive(i)}
                  onFocus={() => !firstTap.current && setActive(i)}
                  onClick={(e) => click(e, i)}
                  className={`grid h-full grid-cols-[15px_1fr_18px] focus-visible:-outline-offset-2 items-center gap-x-5 gap-y-1.5 py-4 transition-opacity duration-300 sm:h-[69px] sm:grid-cols-[15px_1fr_auto_18px] sm:py-0 ${i === active ? "" : "opacity-48"}`}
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
            <li className="row-span-2 flex snap-start items-center border-t border-dune">
              <TextLink to="/areas" className="focus-visible:-outline-offset-2">Compare all eight areas side by side</TextLink>
            </li>
          </ul>
          <div className="flex w-full justify-between gap-4 max-sm:flex-col-reverse sm:items-center">
            <Button to={`/areas/${area.slug}`} tone="dark">
              Read the {area.short} guide
            </Button>
            <div className="flex gap-3">
              <SquareButton tone="ink" label="Previous areas" icon={ArrowLeftIcon} onClick={() => turn(0)} disabled={page === 0} />
              <SquareButton tone="ink" label="More areas" icon={ArrowRightIcon} onClick={() => turn(1)} disabled={page === 1} />
            </div>
          </div>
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
