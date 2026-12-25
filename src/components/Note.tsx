import type { ReactNode } from "react";
import { InfoIcon } from "./icons";

/** Plain statement where a visitor could mistake sample content for the real thing. */
export const Note = ({ children, tone = "dark", className = "" }: { children: ReactNode; tone?: "dark" | "sand"; className?: string }) => (
  <p className={`flex gap-3 text-sm leading-[1.5] ${tone === "sand" ? "text-earth" : "text-mist"} ${className}`}>
    <InfoIcon className="mt-0.5 shrink-0" />
    <span>{children}</span>
  </p>
);
