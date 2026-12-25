import { useEffect, useState, type RefObject } from "react";
import { prefersReducedMotion } from "./motion";

/** Previous and next for a sideways scrolling list. Reports when either end is reached, also after a swipe. */
export function useRail(rail: RefObject<HTMLElement | null>) {
  const [ends, setEnds] = useState({ start: true, end: false });

  useEffect(() => {
    const el = rail.current!;
    const read = () => {
      const start = el.scrollLeft < 8;
      const end = el.scrollLeft > el.scrollWidth - el.clientWidth - 8;
      setEnds((now) => (now.start === start && now.end === end ? now : { start, end }));
    };
    read();
    const resize = new ResizeObserver(read);
    resize.observe(el);
    el.addEventListener("scroll", read, { passive: true });
    return () => {
      resize.disconnect();
      el.removeEventListener("scroll", read);
    };
  }, [rail]);

  const move = (direction: 1 | -1) => {
    const el = rail.current!;
    const [first, second] = el.children as unknown as HTMLElement[];
    el.scrollBy({ left: direction * (second.offsetLeft - first.offsetLeft), behavior: prefersReducedMotion() ? "auto" : "smooth" });
  };
  return { ...ends, move };
}
