import { Link, useParams } from "react-router-dom";
import { AgentCard } from "../components/AgentCard";
import { Note } from "../components/Note";
import { Photo } from "../components/Photo";
import { Prose } from "../components/Prose";
import { Button, TextLink } from "../components/ui";
import { articleBySlug, articles } from "../data/journal";
import { NotFound } from "./NotFound";

export function ArticlePage() {
  const article = articleBySlug(useParams().slug);
  if (!article) return <NotFound />;
  const at = articles.indexOf(article);
  const more = [1, 2].map((n) => articles[(at + n) % articles.length]);
  return (
    <article key={article.slug} className="on-sand bg-sand text-night">
      <header className="wrap page-top grid gap-10 pb-14 lg:grid-cols-[1fr_480px] lg:gap-20 lg:pb-20">
        <div className="flex flex-col justify-between gap-8">
          <TextLink to="/journal" className="-my-3 self-start text-earth">
            All articles
          </TextLink>
          <div className="flex flex-col gap-6">
            <p className="t-eyebrow uppercase text-moss">
              {article.topic} · {article.minutes} minutes
            </p>
            <h1 className="t-h1">{article.title}</h1>
            <p className="t-small text-earth">
              <time dateTime={article.date}>{article.dateLabel}</time>
            </p>
          </div>
        </div>
        <div className="relative aspect-[4/3] overflow-hidden rounded-kloof lg:aspect-square">
          <div data-drift="0.8" className="absolute inset-0">
            <Photo name={article.photo} alt={article.alt} sizes="(min-width: 1024px) 660px, 100vw" priority />
          </div>
        </div>
      </header>
      <div className="wrap grid gap-14 pb-20 lg:grid-cols-[312px_1fr] lg:gap-20 lg:pb-28">
        <aside className="flex flex-col gap-8 self-start max-lg:order-2 lg:sticky lg:top-24">
          <AgentCard slug={article.author} tone="sand" />
          <Note tone="sand">General information, checked in December 2026. Ask a conveyancer or a tax adviser about your own case.</Note>
        </aside>
        <div className="flex max-w-[720px] flex-col gap-10">
          <p className="t-statement">{article.intro}</p>
          <Prose blocks={article.body} />
          <div className="flex flex-col items-start gap-6 rounded-kloof bg-night p-7 text-sand sm:p-9">
            <p className="t-label text-sage">IN ONE SENTENCE</p>
            <p className="t-card">{article.takeaway}</p>
            <Button to={article.next.to}>{article.next.label}</Button>
          </div>
        </div>
      </div>
      <section aria-labelledby="read-next" className="border-t border-dune">
        <div className="wrap section-y grid gap-10 lg:grid-cols-[312px_1fr_1fr] lg:gap-6">
          <h2 id="read-next" className="t-card">
            Read next
          </h2>
          {more.map((a) => (
            <div key={a.slug} className="relative flex flex-col gap-3 border-t border-dune pt-5">
              <p className="t-label uppercase text-moss">{a.topic}</p>
              <h3 className="t-title">
                <Link to={`/journal/${a.slug}`} className="after:absolute after:inset-0">
                  {a.title}
                </Link>
              </h3>
            </div>
          ))}
        </div>
      </section>
    </article>
  );
}
