import { Link } from "react-router-dom";
import { Prose } from "../components/Prose";
import { legalPages, type LegalPage } from "../data/legal";

export const Legal = ({ page }: { page: LegalPage }) => (
  <article key={page.path} className="wrap page-top grid gap-10 pb-20 lg:grid-cols-[312px_1fr] lg:gap-20 lg:pb-28">
    <nav aria-label="Legal pages" className="self-start lg:sticky lg:top-28">
      <ul className="flex flex-wrap gap-x-6 lg:flex-col">
        {legalPages.map((p) => (
          <li key={p.path}>
            <Link to={p.path} aria-current={p.path === page.path ? "page" : undefined} className="flex min-h-11 items-center text-mist transition-colors duration-300 hover:text-sand aria-[current=page]:text-sage">
              {p.title}
            </Link>
          </li>
        ))}
      </ul>
    </nav>
    <div className="flex max-w-[760px] flex-col gap-12">
      <header className="flex flex-col gap-6">
        <h1 className="t-h1">{page.title}</h1>
        <p className="t-statement text-[clamp(1.375rem,1.1rem+0.9vw,1.75rem)]">{page.lead}</p>
        <p className="font-mono text-xs text-mist">Last updated: {page.updated}</p>
      </header>
      <div className="text-mist [&_h2]:text-sand">
        <Prose blocks={page.blocks} />
      </div>
    </div>
  </article>
);
