import { useState, type FormEvent } from "react";
import { useNavigate } from "react-router-dom";
import { filterOptions } from "../data/listings";
import { ChevronDownIcon, SearchIcon } from "./icons";
import { Button } from "./ui";

const fields = [
  { name: "area", label: "AREA", any: "All areas", start: "atlantic-seaboard" },
  { name: "type", label: "PROPERTY TYPE", any: "Any type", start: "house" },
  { name: "price", label: "PRICE RANGE", any: "Any price", start: "15-40" },
  { name: "beds", label: "BEDROOMS", any: "Any number", start: "4" },
] as const;

/** Works without JavaScript too: the form opens /buy with the choices in the address. */
export function SearchBar() {
  const navigate = useNavigate();
  const [values, setValues] = useState<Record<string, string>>(Object.fromEntries(fields.map((f) => [f.name, f.start])));
  const submit = (e: FormEvent) => {
    e.preventDefault();
    const query = new URLSearchParams(Object.entries(values).filter(([, v]) => v));
    navigate(`/buy${query.size ? `?${query}` : ""}`);
  };
  return (
    <form action="/buy" method="get" onSubmit={submit} aria-label="Search homes for sale" className="grid rounded-kloof border border-line bg-panel p-2 sm:grid-cols-2 lg:grid-cols-[repeat(4,1fr)_auto]">
      {fields.map((f) => (
        <label key={f.name} className="relative flex h-[62px] flex-col justify-center gap-1.5 border-b border-line px-5 last-of-type:border-b-0 has-focus-visible:outline-2 has-focus-visible:outline-sage lg:h-[57px] lg:border-r lg:border-b-0 sm:odd:border-r">
          <span className="font-mono text-xs leading-none tracking-[0.06em] text-mist">{f.label}</span>
          <span className="leading-[1.2]" aria-hidden="true">
            {filterOptions[f.name].find((o) => o.value === values[f.name])?.label ?? f.any}
          </span>
          {/* The real select covers the whole field, so the full area opens the native list. */}
          <select
            name={f.name}
            value={values[f.name]}
            onChange={(e) => setValues({ ...values, [f.name]: e.target.value })}
            className="absolute inset-0 size-full appearance-none bg-panel opacity-0"
          >
            <option value="">{f.any}</option>
            {filterOptions[f.name].map((o) => (
              <option key={o.value} value={o.value}>
                {o.label}
              </option>
            ))}
          </select>
          <ChevronDownIcon className="pointer-events-none absolute top-1/2 right-5 -translate-y-1/2 text-mist" />
        </label>
      ))}
      <div className="flex items-center pt-2 sm:col-span-2 lg:col-span-1 lg:pt-0 lg:pl-2">
        <Button type="submit" icon={SearchIcon} className="w-full">
          Search homes
        </Button>
      </div>
    </form>
  );
}
