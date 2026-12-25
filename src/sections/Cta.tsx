import { Link } from "react-router-dom";
import { PhoneIcon } from "../components/icons";
import { Photo } from "../components/Photo";
import { Button, Eyebrow } from "../components/ui";
import { phone } from "../data/nav";

export const Cta = () => (
  <section data-section="10" className="bg-night">
    <div className="wrap section-y">
      <div data-reveal className="on-sand flex flex-col gap-10 rounded-kloof bg-sage p-6 text-night sm:p-10 lg:flex-row lg:items-center lg:gap-16 lg:p-16">
        <div className="flex grow flex-col items-start gap-7">
          <Eyebrow tone="text-night">08 · FREE VALUATION</Eyebrow>
          <h2 className="font-display text-[clamp(2.125rem,1.45rem+2.25vw,3.25rem)] leading-[1.04] font-medium tracking-[-0.04em]">What is your home worth? Get a free valuation within 48 hours</h2>
          <p className="max-w-[520px] text-pine">
            A local specialist visits, walks the home with you and sends a written price opinion based on real sales in your street. No cost, no obligation.
          </p>
          <div className="flex flex-wrap gap-3 sm:gap-4">
            <Button to="/valuation" tone="dark">
              Book a valuation
            </Button>
            <Button to="/contact#phone" tone="ink" icon={PhoneIcon}>
              Call {phone}
            </Button>
          </div>
        </div>
        <Link to="/team#sipho" className="relative block h-[420px] w-full shrink-0 overflow-hidden rounded-kloof lg:h-[440px] lg:w-[360px]">
          <span data-settle className="absolute inset-0">
            <Photo name="sipho" alt="Sipho Dlamini on a coastal path" sizes="(min-width: 1024px) 400px, 92vw" className="object-[50%_20%] lg:object-center" />
          </span>
          <span className="absolute inset-x-4 bottom-4 flex flex-col gap-1.5 rounded-kloof bg-night/72 px-4 py-3.5 text-sand backdrop-blur-[10px]">
            <span className="leading-[1.2] font-semibold">Sipho Dlamini</span>
            <span className="t-label text-sage max-sm:leading-[1.4]">ATLANTIC SEABOARD · 11 YEARS</span>
          </span>
        </Link>
      </div>
    </div>
  </section>
);
