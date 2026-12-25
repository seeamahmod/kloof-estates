import { createContext, useContext, useEffect, useState, type ReactNode, type RefObject } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Lenis from "lenis";

if (typeof window !== "undefined") gsap.registerPlugin(ScrollTrigger);

export const prefersReducedMotion = () =>
  typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

const LenisContext = createContext<Lenis | null>(null);
export const useLenis = () => useContext(LenisContext);

/** Lenis runs on the GSAP ticker so scroll-linked effects and the page never drift apart. */
export function SmoothScroll({ children }: { children: ReactNode }) {
  const [lenis, setLenis] = useState<Lenis | null>(null);

  useEffect(() => {
    if (prefersReducedMotion()) return;
    document.documentElement.classList.add("fx", "fx-ready");
    const instance = new Lenis({ duration: 1.1, smoothWheel: true });
    instance.on("scroll", ScrollTrigger.update);
    const tick = (time: number) => instance.raf(time * 1000);
    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);
    setLenis(instance);
    return () => {
      gsap.ticker.remove(tick);
      instance.destroy();
      setLenis(null);
    };
  }, []);

  return <LenisContext.Provider value={lenis}>{children}</LenisContext.Provider>;
}

/*
 * Scroll effects, set with data attributes:
 *   data-reveal, data-stagger   fade and rise once (CSS, class "in")
 *   data-seen                   only gets the class "in", for effects written in CSS
 *   data-drift="0.8"            photo moves slower than its frame ([parallax n] in the design)
 *   data-float="1.2"            card moves faster than the page
 *   data-settle                 photo scales down to rest ([scale-on-scroll])
 *   data-count                  number counts up from zero
 *   data-lit                    words brighten one by one
 *   data-contour                line is uncovered from left to right
 *   data-progress               steps fill one after another
 */
const each = (root: HTMLElement, selector: string, run: (el: HTMLElement) => void) =>
  root.querySelectorAll<HTMLElement>(selector).forEach(run);

function watchEntrances(root: HTMLElement) {
  const io = new IntersectionObserver(
    (entries) =>
      entries.forEach((e) => {
        if (!e.isIntersecting) return;
        e.target.classList.add("in");
        io.unobserve(e.target);
      }),
    { threshold: 0.12, rootMargin: "0px 0px -6% 0px" },
  );
  each(root, "[data-reveal],[data-stagger]", (el) => io.observe(el));

  // The hero light waits until nearly half of the photo is on screen.
  const seen = new IntersectionObserver((entries) => entries.forEach((e) => e.isIntersecting && e.target.classList.add("in")), { threshold: 0.45 });
  each(root, "[data-seen]", (el) => seen.observe(el));
  return () => {
    io.disconnect();
    seen.disconnect();
  };
}

const scrubbed = (trigger: Element, start = "top bottom", end = "bottom top") => ({ trigger, start, end, scrub: true });

function drift(el: HTMLElement) {
  // Slower speed means more travel, capped so the photo always covers its frame.
  const travel = Math.min(6, (1 - parseFloat(el.dataset.drift || "0.8")) * 12);
  gsap.fromTo(el, { scale: 1 + travel / 45, yPercent: -travel }, { yPercent: travel, ease: "none", scrollTrigger: scrubbed(el.parentElement!) });
}

function float(el: HTMLElement) {
  const travel = Math.abs(1 - parseFloat(el.dataset.float || "1.1")) * 130;
  gsap.fromTo(el, { y: travel }, { y: -travel, ease: "none", scrollTrigger: scrubbed(el.parentElement!) });
}

function settle(el: HTMLElement) {
  gsap.fromTo(el, { scale: 1.1 }, { scale: 1, ease: "none", scrollTrigger: scrubbed(el.parentElement!, "top bottom", "top 25%") });
}

function count(el: HTMLElement) {
  const text = el.textContent ?? "";
  const match = text.match(/^(\D*)(\d+(?:\.\d+)?)(.*)$/);
  if (!match) return;
  const [, before, raw, after] = match;
  const decimals = raw.split(".")[1]?.length ?? 0;
  const state = { value: 0 };
  gsap.to(state, {
    value: parseFloat(raw),
    duration: 1.6,
    ease: "power3.out",
    scrollTrigger: { trigger: el, start: "top 88%", once: true },
    onUpdate: () => (el.textContent = before + state.value.toFixed(decimals) + after),
    onComplete: () => (el.textContent = text),
  });
}

function light(el: HTMLElement) {
  const words = el.querySelectorAll(".lit");
  gsap.fromTo(words, { "--lit": 0 }, { "--lit": 1, ease: "none", stagger: 0.4, scrollTrigger: scrubbed(el, "top 68%", "bottom 42%") });
}

function contour(el: HTMLElement) {
  gsap.fromTo(el, { clipPath: "inset(-4px 100% -4px 0)" }, { clipPath: "inset(-4px 0% -4px 0)", ease: "none", scrollTrigger: scrubbed(el, "top 98%", "top 45%") });
}

function progress(el: HTMLElement) {
  const bars = el.querySelectorAll<HTMLElement>("[data-bar]");
  const timeline = gsap.timeline({ scrollTrigger: scrubbed(el, "top 86%", "top 32%") });
  gsap.set(bars, { scaleX: 0 });
  bars.forEach((bar) => {
    timeline.to(bar, { scaleX: 1, ease: "none", duration: parseFloat(bar.dataset.bar || "1") });
  });
  const steps = el.querySelectorAll<HTMLElement>("[data-step]");
  timeline.eventCallback("onUpdate", () => {
    steps.forEach((step, i) => step.classList.toggle("reached", timeline.progress() > (i + 0.15) / steps.length));
  });
}

/** Wires every effect inside `root`. Runs again when the route changes. */
export function useScrollFx(rootRef: RefObject<HTMLElement | null>, key: string) {
  useEffect(() => {
    const root = rootRef.current;
    if (!root || prefersReducedMotion()) return;
    const stopWatching = watchEntrances(root);
    const ctx = gsap.context(() => {
      each(root, "[data-drift]", drift);
      each(root, "[data-float]", float);
      each(root, "[data-settle]", settle);
      each(root, "[data-count]", count);
      each(root, "[data-lit]", light);
      each(root, "[data-contour]", contour);
      each(root, "[data-progress]", progress);
    }, root);
    const refresh = () => ScrollTrigger.refresh();
    document.fonts.ready.then(refresh);
    return () => {
      stopWatching();
      ctx.revert();
    };
  }, [rootRef, key]);
}
