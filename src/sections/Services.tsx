import type { ComponentType } from "react";
import { Link } from "react-router-dom";
import { ArrowUpRightIcon, GlobeIcon, HouseIcon, KeyIcon, type IconProps } from "../components/icons";
import { Photo } from "../components/Photo";
import { Button, Heading } from "../components/ui";

const tiles: { to: string; icon: ComponentType<IconProps>; label: string; title: string; text: string }[] = [
  { to: "/buy", icon: HouseIcon, label: "BUY", title: "Buy with an agent on your side", text: "We find off-market homes, check title deeds and negotiate for you, not for the seller." },
  { to: "/rent", icon: KeyIcon, label: "RENT", title: "Long-term rentals, fully managed", text: "Vetted tenants, monthly statements and a local maintenance team on call every day." },
  { to: "/invest", icon: GlobeIcon, label: "INVEST", title: "Buy from abroad with no surprises", text: "Help with non-resident bonds, transfer duty, exchange control and a trusted conveyancer." },
];

export const Services = () => (
  <section data-section="06" className="bg-night">
    <div className="wrap section-y flex flex-col gap-10 lg:gap-16">
      <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end lg:gap-10">
        <Heading eyebrow="04 · WHAT WE DO" title="Buying, selling and renting in Cape Town, under one roof" className="lg:max-w-[700px]" />
        <p className="max-w-[560px] text-mist lg:max-w-[360px]">
          One team handles the whole move, from the first valuation to the day the conveyancer registers transfer. You always speak to the same person.
        </p>
      </div>
      <div data-stagger className="grid gap-4 lg:grid-cols-[816fr_480fr] lg:gap-6">
        <article className="relative flex min-h-[560px] flex-col items-start justify-end gap-5 overflow-hidden rounded-kloof p-6 sm:p-10 lg:h-[640px]">
          <div data-drift="0.6" className="absolute inset-0">
            <Photo name="terrace-golden" alt="Stone terrace with two loungers and an olive tree above the coast at golden hour" sizes="(min-width: 1024px) 1220px, 1000px" />
          </div>
          <div className="absolute inset-0 bg-night/50" />
          <p className="t-eyebrow relative text-sage">SELL</p>
          <h3 className="t-h3 relative max-w-[460px]">Sell your home with a proper launch, not just a listing</h3>
          <p className="relative max-w-[440px]">
            Film, photography, styling and a private preview for our 4 200 registered buyers. Flat 4.5% commission, and nothing if it does not sell.
          </p>
          <Button to="/valuation" className="relative mt-2">
            Get a free valuation
          </Button>
        </article>
        <div className="grid gap-4 lg:gap-6">
          {tiles.map(({ to, icon: Glyph, label, title, text }) => (
            <article key={to} className="group relative flex gap-5 rounded-kloof border border-line bg-panel p-6 transition-colors duration-300 hover:border-sage/48 sm:gap-6 sm:p-7">
              <span className="grid size-13 shrink-0 place-items-center rounded-kloof border border-sage/48 text-sage">
                <Glyph size={20} />
              </span>
              <div className="flex grow flex-col gap-2.5">
                <p className="t-eyebrow text-mist">{label}</p>
                <h3 className="t-title">
                  <Link to={to} className="after:absolute after:inset-0">
                    {title}
                  </Link>
                </h3>
                <p className="t-small text-mist">{text}</p>
              </div>
              <ArrowUpRightIcon size={20} className="shrink-0 transition-transform duration-500 ease-out-soft group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </article>
          ))}
        </div>
      </div>
    </div>
  </section>
);
