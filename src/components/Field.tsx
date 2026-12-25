import { useId, type InputHTMLAttributes, type ReactNode } from "react";
import { CheckIcon, ChevronDownIcon } from "./icons";

const box = "w-full rounded-kloof border bg-panel px-5 text-sand transition-colors duration-300 placeholder:text-mist hover:border-mist focus:border-sage";
const edge = (error?: string) => (error ? "border-ember" : "border-line");

type A11y = { id: string; "aria-invalid": boolean; "aria-describedby": string };
type FieldProps = { label: string; hint?: string; error?: string; children: (a11y: A11y) => ReactNode };

/** Label, control, then hint or error, wired together for screen readers. */
function Field({ label, hint, error, children }: FieldProps) {
  const id = useId();
  return (
    <div className="flex flex-col gap-2.5">
      <label htmlFor={id} className="t-label uppercase text-mist">
        {label}
      </label>
      {children({ id, "aria-invalid": Boolean(error), "aria-describedby": `${id}-note` })}
      <p id={`${id}-note`} className={`t-small empty:hidden ${error ? "text-ember" : "text-mist"}`}>
        {error || hint}
      </p>
    </div>
  );
}

type Common = { label: string; hint?: string; error?: string; value: string; onChange: (value: string) => void };

export const TextField = ({ label, hint, error, value, onChange, ...rest }: Common & Omit<InputHTMLAttributes<HTMLInputElement>, "value" | "onChange">) => (
  <Field label={label} hint={hint} error={error}>
    {(a11y) => <input {...rest} {...a11y} value={value} onChange={(e) => onChange(e.target.value)} className={`h-13 ${box} ${edge(error)}`} />}
  </Field>
);

export const TextArea = ({ label, hint, error, value, onChange, placeholder }: Common & { placeholder?: string }) => (
  <Field label={label} hint={hint} error={error}>
    {(a11y) => <textarea {...a11y} rows={4} placeholder={placeholder} value={value} onChange={(e) => onChange(e.target.value)} className={`py-4 ${box} ${edge(error)}`} />}
  </Field>
);

export type Option = { value: string; label: string };

export const SelectField = ({ label, hint, error, value, onChange, options, placeholder }: Common & { options: Option[]; placeholder?: string }) => (
  <Field label={label} hint={hint} error={error}>
    {(a11y) => (
      <span className="relative block">
        <select {...a11y} value={value} onChange={(e) => onChange(e.target.value)} className={`h-13 appearance-none truncate pr-12 ${box} ${edge(error)}`}>
          {placeholder && <option value="">{placeholder}</option>}
          {options.map((o) => (
            <option key={o.value} value={o.value}>
              {o.label}
            </option>
          ))}
        </select>
        <ChevronDownIcon className="pointer-events-none absolute top-1/2 right-5 -translate-y-1/2 text-mist" />
      </span>
    )}
  </Field>
);

/** Radio group shown as a row of tiles. */
export function Choices({ label, name, value, onChange, options, error }: Common & { name: string; options: Option[] }) {
  const id = useId();
  return (
    <fieldset aria-describedby={`${id}-note`} className="flex flex-col gap-2.5">
      <legend className="t-label mb-2.5 uppercase text-mist">{label}</legend>
      <div className="flex flex-wrap gap-3">
        {options.map((o) => (
          <label
            key={o.value}
            className={`relative flex h-13 cursor-pointer items-center rounded-kloof border px-5 leading-none transition-colors duration-300 has-checked:border-sage has-checked:bg-sage has-checked:text-night has-focus-visible:outline-2 has-focus-visible:outline-offset-3 has-focus-visible:outline-sage hover:border-mist ${edge(error)}`}
          >
            <input type="radio" name={name} value={o.value} checked={value === o.value} onChange={() => onChange(o.value)} className="absolute inset-0 cursor-pointer opacity-0" />
            {o.label}
          </label>
        ))}
      </div>
      <p id={`${id}-note`} className="t-small text-ember empty:hidden">
        {error}
      </p>
    </fieldset>
  );
}

/** On-page answer after a form. Every form on this site is a demo, and this says so. */
export const DemoResult = ({ title, children, onReset, resetLabel = "Start again" }: { title: string; children: ReactNode; onReset?: () => void; resetLabel?: string }) => (
  <div role="status" className="flex flex-col items-start gap-5 rounded-kloof border border-sage bg-panel p-7 text-sand sm:p-9">
    <span className="grid size-10 place-items-center rounded-full bg-sage text-night">
      <CheckIcon />
    </span>
    <p className="t-card">{title}</p>
    <div className="flex flex-col gap-3 text-mist">{children}</div>
    <p className="t-small text-sage">Demo form: nothing was sent and nothing was stored.</p>
    {onReset && (
      <button type="button" onClick={onReset} className="link-line min-h-11 font-medium">
        {resetLabel}
      </button>
    )}
  </div>
);
