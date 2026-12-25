import { Link } from "react-router-dom";

/** Two peaks, drawn from the brand mark in the design. */
export const Mark = ({ className = "" }: { className?: string }) => (
  <svg viewBox="0 0 26 26" width="26" height="26" fill="none" stroke="currentColor" strokeWidth="1.625" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" className={className}>
    <path d="M2.17 21.13 9.75 8.13 14.08 14.63 17.33 10.29 23.83 21.13H2.17Z" />
  </svg>
);

export const Logo = ({ dark }: { dark?: boolean }) => (
  <Link to="/" className="flex h-11 items-center gap-2.5" aria-label="Kloof Estates, home">
    <Mark className={dark ? "text-moss" : "text-sage"} />
    <span className="font-display text-[1.375rem] leading-none font-semibold tracking-[-0.02em]">Kloof Estates</span>
  </Link>
);
