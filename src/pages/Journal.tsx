import { useState } from "react";
import { Link } from "react-router-dom";
import { Photo } from "../components/Photo";
import { Eyebrow } from "../components/ui";
import { articles } from "../data/journal";
import { agentBySlug } from "../data/team";

const topics = ["All", ...new Set(articles.map((a) => a.topic))];

export function Journal() {
  const [topic, setTopic] = useState("All");
  const list = articles.filter((a) => topic === "All" || a.topic === topic);
  return (
    <div className="wrap page-top flex flex-col gap-10 pb-20 lg:gap-14 lg:pb-28">
      <div className="flex flex-col gap-6">
        <Eyebrow>JOURNAL</Eyebrow>
        <h1 className="t-h1 max-w-[900px]">The Cape Town property journal, minus the sales talk</h1>
      </div>
      <div role="group" aria-label="Filter articles by topic" className="flex flex-wrap gap-2">
        {topics.map((t) => (
          <button
            key={t}
            type="button"
            aria-pressed={t === topic}
            onClick={() => setTopic(t)}
            className="h-11 rounded-kloof border border-sand/32 px-5 leading-none transition-colors duration-300 hover:border-sand aria-pressed:border-sage aria-pressed:bg-sage aria-pressed:text-night"
          >
            {t}
          </button>
        ))}
      </div>
      <ul>
        {list.map((a, i) => (
          <li key={a.slug} className="group relative grid gap-x-10 gap-y-5 border-t border-line py-8 last:border-b md:grid-cols-[1fr_280px] lg:grid-cols-[200px_1fr_360px] lg:gap-x-16 lg:py-10">
            <div className="flex gap-4 max-lg:md:col-start-1 lg:flex-col">
              <p className="t-label uppercase text-sage">{a.topic}</p>
              <p className="font-mono text-xs leading-none text-mist">{a.dateLabel}</p>
            </div>
            <div className="flex flex-col gap-4 max-lg:md:col-start-1">
              <h2 className="t-h3 max-w-[620px]">
                <Link to={`/journal/${a.slug}`} className="after:absolute after:inset-0">
                  {a.title}
                </Link>
              </h2>
              <p className="max-w-[560px] text-mist">{a.intro}</p>
              <p className="t-small text-mist">
                {agentBySlug(a.author).name} · {a.minutes} minutes
              </p>
            </div>
            <div className="relative aspect-[3/2] overflow-hidden rounded-kloof max-md:order-first md:col-start-2 md:row-span-2 md:row-start-1 lg:col-start-3">
              <Photo name={a.photo} alt={a.alt} sizes="(min-width: 768px) 420px, 100vw" priority={i === 0} className="transition-transform duration-1000 ease-out-soft group-hover:scale-[1.04]" />
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}
