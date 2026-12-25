import type { Block } from "../data/journal";
import { keepAmounts } from "../lib/format";

/** Headed text blocks with optional lists. Used by articles and legal pages. */
export const Prose = ({ blocks }: { blocks: Block[] }) => (
  <div className="flex flex-col gap-10">
    {blocks.map((b, i) => (
      <section key={b.h ?? i} className="flex flex-col gap-4">
        {b.h && <h2 className="t-card">{b.h}</h2>}
        {/* Lists that a text introduces come after it; lists that carry the section come first. */}
        {(b.p ?? []).slice(0, b.list && b.p?.[0].endsWith(":") ? 1 : b.list ? 0 : undefined).map((p) => (
          <p key={p}>{keepAmounts(p)}</p>
        ))}
        {b.list && (
          <ul className="flex flex-col gap-3">
            {b.list.map((l) => (
              <li key={l} className="relative pl-7 before:absolute before:top-[0.72em] before:left-0 before:h-px before:w-4 before:bg-current before:opacity-60">
                {keepAmounts(l)}
              </li>
            ))}
          </ul>
        )}
        {b.list &&
          (b.p ?? []).slice(b.p?.[0].endsWith(":") ? 1 : 0).map((p) => <p key={p}>{keepAmounts(p)}</p>)}
      </section>
    ))}
  </div>
);
