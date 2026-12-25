import { useSearchParams } from "react-router-dom";
import { SelectField } from "../components/Field";
import { ListingCard } from "../components/ListingCard";
import { Note } from "../components/Note";
import { Button, Eyebrow } from "../components/ui";
import { ValuationStrip } from "../components/ValuationStrip";
import { filterOptions, listings, noFilters, searchListings, type Filters } from "../data/listings";
import { useHydrated } from "../lib/useHydrated";

const controls: { key: keyof Filters; label: string; any: string }[] = [
  { key: "area", label: "Area", any: "All areas" },
  { key: "type", label: "Property type", any: "Any type" },
  { key: "price", label: "Price range", any: "Any price" },
  { key: "beds", label: "Bedrooms", any: "Any number" },
  { key: "sort", label: "Sort by", any: "Our selection" },
];

const valid = (key: keyof Filters, value: string | null) => (value && filterOptions[key].some((o) => o.value === value) ? value : "");

export function Buy() {
  const [params, setParams] = useSearchParams();
  // The built page has no query string, so the choices are applied right after it takes over.
  const ready = useHydrated();
  const filters = ready ? (Object.fromEntries(controls.map(({ key }) => [key, valid(key, params.get(key))])) as Filters) : noFilters;
  const found = searchListings(filters);
  const filtered = controls.some(({ key }) => key !== "sort" && filters[key]);

  const change = (key: keyof Filters, value: string) => {
    const next = new URLSearchParams(params);
    if (value) next.set(key, value);
    else next.delete(key);
    setParams(next, { replace: true, preventScrollReset: true });
  };
  const clear = () => setParams({}, { replace: true, preventScrollReset: true });

  return (
    <>
      <section className="wrap page-top flex flex-col gap-10 pb-10 lg:gap-14">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div className="flex flex-col gap-6">
            <Eyebrow>HOMES FOR SALE</Eyebrow>
            <h1 className="t-h1 max-w-[820px]">Homes for sale from Clifton to Constantia</h1>
          </div>
          <Note className="max-w-[360px]">You are looking at a selection of {listings.length} from the 86 listings named on our home page. All of them are sample homes for a concept website.</Note>
        </div>
        <form aria-label="Filter homes" onSubmit={(e) => e.preventDefault()} className="grid grid-cols-2 gap-x-4 gap-y-2 border-t border-line pt-8 md:grid-cols-3 lg:grid-cols-5">
          {controls.map(({ key, label, any }) => (
            <SelectField key={key} label={label} placeholder={any} options={filterOptions[key]} value={filters[key]} onChange={(v) => change(key, v)} />
          ))}
        </form>
        <div className="flex min-h-11 flex-wrap items-center justify-between gap-x-6">
          <p role="status" className="font-mono text-sm text-mist">
            {found.length === 1 ? "1 home matches" : `${found.length} homes match`}
          </p>
          {filtered && (
            <button type="button" onClick={clear} className="link-line min-h-11 font-medium">
              Clear all filters
            </button>
          )}
        </div>
      </section>
      <section aria-labelledby="results" className="wrap pb-20 lg:pb-28">
        <h2 id="results" className="unseen">
          Results
        </h2>
        {found.length > 0 ? (
          <ul className="grid gap-x-6 gap-y-14 md:grid-cols-2 lg:gap-y-20">
            {found.map((home, i) => (
              <li key={home.slug}>
                <ListingCard home={home} index={String(i + 1).padStart(2, "0")} sizes="(min-width: 768px) 720px, 100vw" />
              </li>
            ))}
          </ul>
        ) : (
          <div className="flex flex-col items-start gap-6 rounded-kloof border border-line bg-panel p-7 sm:p-12">
            <h3 className="t-h3 max-w-[560px]">Nothing on this list fits all of that</h3>
            <p className="max-w-[520px] text-mist">Try a wider price range or one bedroom fewer. If you know exactly what you want, tell a specialist. Many of our homes find a buyer before they are listed.</p>
            <div className="flex flex-wrap gap-3">
              <button type="button" onClick={clear} className="h-13 rounded-kloof border border-sand/32 px-6 font-semibold transition-colors duration-300 hover:bg-sand hover:text-night">
                Show all homes
              </button>
              <Button to="/contact">Describe your home to us</Button>
            </div>
          </div>
        )}
      </section>
      <ValuationStrip title="Selling before you buy?" text="Find out what your current home is worth first. It makes every conversation about price a shorter one." />
    </>
  );
}
