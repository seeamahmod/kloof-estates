import { Fragment } from "react";
import { Link } from "react-router-dom";
import { footerColumns, legalNav, moreNav } from "../data/nav";
import { InstagramIcon, LinkedinIcon, YoutubeIcon } from "./icons";
import { Newsletter } from "./Newsletter";

const social = [
  { label: "Instagram", icon: InstagramIcon },
  { label: "LinkedIn", icon: LinkedinIcon },
  { label: "YouTube", icon: YoutubeIcon },
];

const quiet = "text-mist transition-colors duration-300 hover:text-sand";

export const Footer = () => (
  <footer data-section="11" className="overflow-x-clip border-t border-line bg-night text-sand">
    <div className="wrap flex flex-col gap-14 pt-16 pb-10 lg:gap-20 lg:pt-24">
      <div className="flex flex-col justify-between gap-12 lg:flex-row lg:gap-16">
        <Newsletter />
        <nav aria-label="Footer" className="grid grid-cols-2 gap-x-6 gap-y-10 sm:flex sm:justify-between lg:gap-10 desk:gap-18">
          {footerColumns.map((c) => (
            <div key={c.title} className="flex flex-col gap-2.5 last:col-span-2">
              <h2 className="t-eyebrow text-sage uppercase">{c.title}</h2>
              <ul className="flex flex-col gap-1.5">
                {c.links.map((l) => (
                  <li key={l.label} className="flex">
                    <Link to={l.to} className={`link-line py-1 text-sm leading-5 whitespace-nowrap ${quiet}`}>
                      {l.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </nav>
      </div>

      <div className="@container" aria-hidden="true">
        {/* 227.4px on the 1320px container, as in the design */}
        <p className="font-display text-[17.2254cqw] leading-none font-medium tracking-[-0.04em] whitespace-nowrap">Kloof Estates</p>
      </div>

      <div className="flex flex-col gap-6 border-t border-line pt-6 font-mono text-xs">
        <div className="flex flex-col gap-4 text-mist lg:flex-row lg:items-center lg:justify-between">
          <p className="leading-[1.5] lg:leading-none">© 2026 Kloof Estates (Pty) Ltd · PPRA registered agency · FFC 2026 014832</p>
          <ul className="-ml-2 flex lg:-my-3 lg:ml-0">
            {social.map(({ label, icon: Glyph }) => (
              <li key={label}>
                <Link to="/contact#social" aria-label={`${label}: why there is no account`} className="grid size-9 place-items-center text-sand transition-colors duration-300 hover:text-sage">
                  <Glyph size={18} />
                </Link>
              </li>
            ))}
          </ul>
          <p className="flex flex-wrap items-center">
            {legalNav.map((l, i) => (
              <Fragment key={l.to}>
                {i > 0 && <span className="px-[0.6em]">·</span>}
                <Link to={l.to} className={`inline-flex min-h-6 items-center lg:-my-3 ${quiet}`}>
                  {l.label}
                </Link>
              </Fragment>
            ))}
          </p>
        </div>
        <div className="flex flex-col gap-4 text-mist lg:flex-row lg:items-center lg:justify-between">
          <p className="leading-[1.5] text-balance">Concept website. Designed and developed by ZynexLab. Not a real estate agency, and the homes are not real listings.</p>
          <ul className="flex flex-wrap gap-x-5">
            {moreNav.map((l) => (
              <li key={l.to}>
                <Link to={l.to} className={`flex min-h-6 items-center ${quiet}`}>
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  </footer>
);
