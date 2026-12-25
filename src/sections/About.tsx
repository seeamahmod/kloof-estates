import { Fragment } from "react";
import { ContourLine } from "../components/Contour";
import { Eyebrow } from "../components/ui";

const bright = "We are 14 area specialists who live on the streets we sell.";
const dim = "We take on fewer homes, so every listing gets a proper launch, an honest price and a buyer list we have built over 15 years.";

const stats = [
  ["R 4.2bn", "in Cape Town homes sold since 2011"],
  ["312", "homes sold in the last three years"],
  ["41 days", "average time from launch to sale"],
  ["98%", "of asking price achieved, on average"],
];

export const About = () => (
  <section data-section="03" className="relative overflow-hidden bg-night">
    <div className="wrap section-y flex flex-col gap-14 lg:gap-24">
      <div className="flex flex-col justify-between gap-6 lg:flex-row lg:gap-10">
        <Eyebrow>01 · ABOUT KLOOF</Eyebrow>
        <h2 data-lit className="t-statement lg:max-w-[880px]">
          {bright}{" "}
          <span className="text-mist/56">
            {dim.split(" ").map((word, i) => (
              <Fragment key={i}>
                {i > 0 && " "}
                <span className="lit" data-word={word}>
                  {word}
                </span>
              </Fragment>
            ))}
          </span>
        </h2>
      </div>
      <dl data-stagger className="grid grid-cols-2 gap-x-5 gap-y-10 lg:grid-cols-4 lg:gap-6">
        {stats.map(([value, label]) => (
          <div key={value} className="flex flex-col-reverse justify-end gap-3 border-t border-line pt-5 lg:pt-7">
            <dt className="t-small text-mist">{label}</dt>
            <dd data-count className="font-display text-[2.125rem] leading-none font-medium tracking-[-0.04em] whitespace-nowrap sm:text-5xl sm:leading-none lg:text-[3.5rem] lg:leading-none">
              {value}
            </dd>
          </div>
        ))}
      </dl>
    </div>
    <ContourLine />
  </section>
);
