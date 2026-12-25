import type { ComponentType, ReactNode } from "react";
import { Link } from "react-router-dom";
import { ArrowUpRightIcon, type IconProps } from "./icons";

const tones = {
  primary: "bg-sage text-night hover:bg-sand",
  dark: "bg-night text-sand hover:bg-pine",
  outline: "border border-sand/32 text-sand hover:border-sand hover:bg-sand hover:text-night",
  ink: "border border-night/40 text-night hover:border-night hover:bg-night hover:text-sand",
};

type ButtonProps = {
  children: ReactNode;
  tone?: keyof typeof tones;
  icon?: ComponentType<IconProps> | null;
  to?: string;
  onClick?: () => void;
  type?: "button" | "submit";
  className?: string;
};

export function Button({ children, tone = "primary", icon: Glyph = ArrowUpRightIcon, to, onClick, type = "button", className = "" }: ButtonProps) {
  const look = `group inline-flex h-13 shrink-0 items-center justify-center gap-2.5 rounded-kloof pr-5 pl-6 leading-none font-semibold whitespace-nowrap transition-colors duration-300 ${tones[tone]} ${className}`;
  const inner = (
    <>
      {children}
      {Glyph && <Glyph className="shrink-0 transition-transform duration-500 ease-out-soft group-hover:translate-x-0.5" />}
    </>
  );
  return to ? (
    <Link to={to} onClick={onClick} className={look}>
      {inner}
    </Link>
  ) : (
    <button type={type} onClick={onClick} className={look}>
      {inner}
    </button>
  );
}

type SquareButtonProps = { label: string; icon: ComponentType<IconProps>; onClick: () => void; disabled?: boolean; tone?: "outline" | "ink"; size?: string };

/** Uses aria-disabled, so that a keyboard user who reaches the end of a list does not lose the focus. */
export const SquareButton = ({ label, icon: Glyph, onClick, disabled = false, tone = "outline", size = "size-13" }: SquareButtonProps) => (
  <button
    type="button"
    aria-label={label}
    aria-disabled={disabled}
    onClick={disabled ? undefined : onClick}
    className={`grid shrink-0 place-items-center rounded-kloof transition-[color,background-color,border-color,opacity] duration-300 aria-disabled:pointer-events-none aria-disabled:opacity-40 ${size} ${tones[tone]}`}
  >
    <Glyph size={20} />
  </button>
);

/** Small arrow link used inside cards and text. */
export const TextLink = ({ to, children, className = "" }: { to: string; children: ReactNode; className?: string }) => (
  <Link to={to} className={`group inline-flex min-h-11 items-center gap-2 font-medium ${className}`}>
    <span className="link-line pb-0.5">{children}</span>
    <ArrowUpRightIcon size={16} className="transition-transform duration-500 ease-out-soft group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
  </Link>
);

export const Eyebrow = ({ children, tone = "text-sage" }: { children: ReactNode; tone?: string }) => <p className={`t-eyebrow ${tone}`}>{children}</p>;

/** Eyebrow and heading pair used by most sections. */
export const Heading = ({ eyebrow, title, id, className = "", tone, as: Tag = "h2" }: { eyebrow?: string; title: string; id?: string; className?: string; tone?: string; as?: "h1" | "h2" }) => (
  <div className={`flex flex-col gap-6 ${className}`}>
    {eyebrow && <Eyebrow tone={tone}>{eyebrow}</Eyebrow>}
    <Tag id={id} className={Tag === "h1" ? "t-h1" : "t-h2"}>
      {title}
    </Tag>
  </div>
);
