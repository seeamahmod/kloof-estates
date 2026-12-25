import { Note } from "../components/Note";
import { Photo } from "../components/Photo";
import { Eyebrow } from "../components/ui";
import { ValuationStrip } from "../components/ValuationStrip";
import { patches, team } from "../data/team";

export const Team = () => (
  <>
    <section className="wrap page-top grid gap-8 pb-14 lg:grid-cols-[1fr_400px] lg:items-end lg:gap-24 lg:pb-20">
      <div className="flex flex-col gap-6">
        <Eyebrow>THE TEAM</Eyebrow>
        <h1 className="t-h1">Fourteen area specialists who live on their own patch</h1>
      </div>
      <div className="flex flex-col gap-5">
        <p className="text-mist">Nobody here covers the whole city. Each person knows a few streets very well, and hands you over to a colleague when you cross into theirs.</p>
        <Note>The team is invented for a concept website. The portraits do not show real agents.</Note>
      </div>
    </section>
    {patches.map((patch) => (
      <section key={patch.id} aria-labelledby={patch.id} className="wrap">
        <div className="grid gap-8 border-t border-line py-12 lg:grid-cols-[312px_1fr] lg:gap-6 lg:py-16">
          <h2 id={patch.id} className="t-card self-start lg:sticky lg:top-24">
            {patch.label}
          </h2>
          <ul data-stagger className="grid grid-cols-2 gap-x-4 gap-y-10 md:grid-cols-3 md:gap-x-6">
            {team
              .filter((a) => a.patch === patch.id)
              .map((a) => (
                <li key={a.slug} id={a.slug} className="flex flex-col gap-4">
                  <div className="relative aspect-[4/5] overflow-hidden rounded-kloof">
                    <Photo name={a.photo} alt={`Portrait of ${a.name}`} sizes="(min-width: 1024px) 380px, 50vw" className="object-top" />
                  </div>
                  <h3 className="t-title">{a.name}</h3>
                  <p className="t-label uppercase leading-[1.5] text-sage">
                    {a.area} · {a.years} years
                  </p>
                  <p className="t-small text-mist">{a.note}</p>
                </li>
              ))}
          </ul>
        </div>
      </section>
    ))}
    <ValuationStrip title="Know who you want to talk to?" text="Write to them by name. If you are not sure, tell us the street and we will match you." to="/contact" action="Get in touch" />
  </>
);
