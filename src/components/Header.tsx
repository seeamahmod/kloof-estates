import { useCallback, useEffect, useRef, useState } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";
import { mainNav, moreNav, phone } from "../data/nav";
import { useLenis } from "../lib/motion";
import { CloseIcon, MenuIcon } from "./icons";
import { Logo } from "./Logo";
import { Button } from "./ui";

/* These pages open on sand, so the header starts with dark text there. */
const opensOnSand = (path: string) => /^\/(areas|stories|journal\/.)/.test(path);

/** Leaves while reading down the page and returns as soon as the visitor scrolls up. */
function useHeaderState() {
  const [state, setState] = useState({ hidden: false, raised: false });
  useEffect(() => {
    let last = window.scrollY;
    const onScroll = () => {
      const y = window.scrollY;
      if (Math.abs(y - last) < 6) return;
      setState({ hidden: y > last && y > 160, raised: y > 40 });
      last = y;
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);
  return state;
}

export function Header() {
  const { hidden, raised } = useHeaderState();
  const [open, setOpen] = useState(false);
  const { pathname } = useLocation();
  const dark = !raised && opensOnSand(pathname);
  const quiet = dark ? "text-earth hover:text-night" : "text-mist hover:text-sand";
  const close = useCallback(() => setOpen(false), []);
  useEffect(close, [pathname, close]);

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-40 border-b transition-[transform,background-color,border-color,color] duration-500 ease-out-soft ${hidden ? "-translate-y-full focus-within:translate-y-0" : ""} ${raised ? "border-line bg-night" : "border-transparent"} ${dark ? "on-sand text-night" : "text-sand"}`}
      >
        <div className={`wrap flex items-center justify-between gap-6 transition-[padding] duration-500 ease-out-soft ${raised ? "py-3" : "py-4 lg:py-6"}`}>
          <Logo dark={dark} />
          <nav aria-label="Main" className="hidden lg:block">
            <ul className="flex gap-6 desk:gap-9">
              {mainNav.map((l) => (
                <li key={l.to} className="flex">
                  <NavLink to={l.to} className={`link-line py-1.5 leading-none ${quiet} ${dark ? "aria-[current=page]:text-night" : "aria-[current=page]:text-sand"}`}>
                    {l.label}
                  </NavLink>
                </li>
              ))}
            </ul>
          </nav>
          <div className="hidden items-center gap-5 lg:flex">
            <Link to="/contact#phone" className={`hidden py-2.5 font-mono text-sm leading-none transition-colors duration-300 desk:block ${quiet}`}>
              {phone}
            </Link>
            <Button to="/valuation" tone={dark ? "dark" : "primary"}>Book a valuation</Button>
          </div>
          <button type="button" aria-label="Open menu" aria-expanded={open} onClick={() => setOpen(true)} className={`grid size-11 place-items-center rounded-kloof lg:hidden ${dark ? "bg-night text-sand" : "bg-sage text-night"}`}>
            <MenuIcon />
          </button>
        </div>
      </header>
      {open && <MobileMenu onClose={close} />}
    </>
  );
}

function MobileMenu({ onClose }: { onClose: () => void }) {
  const panel = useRef<HTMLDivElement>(null);
  const lenis = useLenis();

  useEffect(() => {
    const opener = document.activeElement as HTMLElement | null;
    const root = document.documentElement;
    root.style.overflow = "hidden";
    lenis?.stop();
    const items = () => Array.from(panel.current!.querySelectorAll<HTMLElement>("a,button"));
    items()[0]?.focus();
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") return onClose();
      if (e.key !== "Tab") return;
      const all = items();
      const edge = e.shiftKey ? all[0] : all[all.length - 1];
      if (document.activeElement !== edge) return;
      e.preventDefault();
      (e.shiftKey ? all[all.length - 1] : all[0]).focus();
    };
    // The panel only exists below the desktop layout.
    const wide = window.matchMedia("(width >= 1024px)");
    wide.addEventListener("change", onClose);
    document.addEventListener("keydown", onKey);
    return () => {
      wide.removeEventListener("change", onClose);
      document.removeEventListener("keydown", onKey);
      root.style.overflow = "";
      lenis?.start();
      opener?.focus?.();
    };
  }, [lenis, onClose]);

  return (
    <div ref={panel} data-lenis-prevent role="dialog" aria-modal="true" aria-label="Menu" className="fixed inset-0 z-50 flex animate-[menu-in_.45s_var(--ease-out-soft)] flex-col overflow-y-auto bg-night text-sand lg:hidden">
      <div className="wrap flex items-center justify-between py-4">
        <Logo />
        <button type="button" aria-label="Close menu" onClick={onClose} className="grid size-11 place-items-center rounded-kloof border border-sand/32">
          <CloseIcon />
        </button>
      </div>
      <nav aria-label="Mobile" className="wrap flex grow flex-col justify-between gap-8 pt-4 pb-8">
        <ul>
          {mainNav.map((l, i) => (
            <li key={l.to} className="border-b border-line">
              <NavLink to={l.to} onClick={onClose} className="flex items-baseline gap-5 py-3.5 font-display text-[1.75rem] leading-tight font-medium tracking-[-0.03em] aria-[current=page]:text-sage">
                <span className="t-label w-4 text-sage">0{i + 1}</span>
                {l.label}
              </NavLink>
            </li>
          ))}
        </ul>
        <ul className="grid grid-cols-2 gap-x-4">
          {moreNav.map((l) => (
            <li key={l.to}>
              <Link to={l.to} onClick={onClose} className="flex min-h-11 items-center text-mist">
                {l.label}
              </Link>
            </li>
          ))}
        </ul>
        <Button to="/valuation" onClick={onClose} className="w-full">
          Book a valuation
        </Button>
      </nav>
    </div>
  );
}
