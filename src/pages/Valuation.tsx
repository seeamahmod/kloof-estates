import { useRef, useState, type FormEvent } from "react";
import { Choices, DemoResult, SelectField, TextField } from "../components/Field";
import { ArrowLeftIcon, ArrowRightIcon } from "../components/icons";
import { AgentCard } from "../components/AgentCard";
import { Button, Eyebrow } from "../components/ui";
import { areas, areaBySlug } from "../data/areas";
import { contactErrors, type Errors } from "../lib/validate";

const blank = { area: "", street: "", type: "", beds: "", when: "", visit: "", time: "", name: "", email: "", phone: "" };
type Values = typeof blank;

const pick = (...labels: string[]) => labels.map((l) => ({ value: l, label: l }));
const areaOptions = [...areas.map((a) => ({ value: a.slug as string, label: a.name })), { value: "other", label: "Somewhere else in Cape Town" }];

const stepNames = ["Your home", "Your plans", "Your details"];

function errorsFor(step: number, v: Values): Errors<Values> {
  const e: Errors<Values> = {};
  if (step === 0) {
    if (!v.area) e.area = "Choose the area your home is in";
    if (v.street.trim().length < 3) e.street = "Add a street name. The number can wait.";
    if (!v.type) e.type = "Choose the kind of home";
    if (!v.beds) e.beds = "Choose the number of bedrooms";
  }
  if (step === 1) {
    if (!v.when) e.when = "Choose the closest answer";
    if (!v.visit) e.visit = "Choose a day that usually works";
    if (!v.time) e.time = "Choose a time of day";
  }
  if (step === 2) return contactErrors(v, true);
  return e;
}

export function Valuation() {
  const [step, setStep] = useState(0);
  const [values, setValues] = useState(blank);
  const [tried, setTried] = useState(false);
  const top = useRef<HTMLHeadingElement>(null);
  const errors = tried ? errorsFor(step, values) : {};
  const set = (key: keyof Values) => (value: string) => setValues({ ...values, [key]: value });
  const agent = areaBySlug(values.area)?.agent ?? "sipho";

  const go = (to: number) => {
    setTried(false);
    setStep(to);
    requestAnimationFrame(() => top.current?.focus());
  };
  const next = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.currentTarget;
    if (Object.keys(errorsFor(step, values)).length) {
      setTried(true);
      requestAnimationFrame(() => (form.querySelector<HTMLElement>('[aria-invalid="true"]') ?? form.querySelector<HTMLElement>("input"))?.focus());
      return;
    }
    go(step + 1);
  };

  return (
    <section className="wrap page-top grid gap-12 pb-20 lg:grid-cols-[1fr_640px] lg:gap-24 lg:pb-28">
      <div className="flex flex-col gap-10 lg:gap-14">
        <div className="flex flex-col gap-6">
          <Eyebrow>FREE VALUATION</Eyebrow>
          <h1 className="t-h1">Find out what your home is worth</h1>
          <p className="max-w-[460px] text-mist">Three short steps. A specialist from your area visits and puts a price on paper within 48 hours, with the sales that support it.</p>
        </div>
        <ol className="flex flex-col max-lg:hidden">
          {[
            ["The visit", "About 45 minutes. We look at the light, the access, the roof and the neighbours."],
            ["The comparison", "We set your home against what really sold nearby, not against what is still advertised."],
            ["The paper", "Two pages: a likely price, a fast price and what we would fix first."],
          ].map(([t, x]) => (
            <li key={t} className="flex flex-col gap-1.5 border-t border-line py-5 last:border-b">
              <h2 className="font-semibold">{t}</h2>
              <p className="t-small text-mist">{x}</p>
            </li>
          ))}
        </ol>
        <div className="flex flex-col gap-4">
          <p className="t-label text-mist">{values.area ? "YOUR SPECIALIST WOULD BE" : "FOR EXAMPLE, ON THE ATLANTIC SEABOARD"}</p>
          <AgentCard slug={agent} />
        </div>
      </div>

      <div className="flex flex-col gap-9 self-start rounded-kloof border border-line p-6 sm:p-10">
        <ol className="grid grid-cols-3 gap-2" aria-label="Steps">
          {stepNames.map((n, i) => (
            <li key={n} aria-current={i === step ? "step" : undefined} className="flex flex-col gap-3">
              <span className="h-0.5 bg-line">
                <span className={`block h-full origin-left bg-sage transition-transform duration-700 ease-out-soft ${i <= step ? "scale-x-100" : "scale-x-0"}`} />
              </span>
              <span className={`t-small ${i === step ? "text-sand" : "text-mist"}`}>{n}</span>
            </li>
          ))}
        </ol>
        <h2 ref={top} tabIndex={-1} className="t-h3 outline-none">
          {["Tell us about the home", "What do you have in mind?", "Who should we call?", "That is everything we need"][step]}
        </h2>

        {step === 3 ? (
          <DemoResult
            title={`Thank you, ${values.name.trim().split(" ")[0]}`}
            onReset={() => {
              setValues(blank);
              go(0);
            }}
          >
            <p>
              You described a home with {values.beds.toLowerCase()} bedrooms on {values.street.trim()}, {areaOptions.find((a) => a.value === values.area)?.label}. You prefer a {values.visit === "Weekday" ? "weekday" : values.visit} visit, {values.time.toLowerCase()}.
            </p>
            <p>In real life, your specialist would now call {values.phone.trim()} to agree on the hour.</p>
          </DemoResult>
        ) : (
          <form noValidate onSubmit={next} className="flex flex-col gap-7">
            {step === 0 && (
              <>
                <SelectField label="Area" placeholder="Choose an area" options={areaOptions} value={values.area} onChange={set("area")} error={errors.area} />
                <TextField label="Street" autoComplete="off" placeholder="For example: Geneva Drive" value={values.street} onChange={set("street")} error={errors.street} />
                <Choices label="Kind of home" name="type" options={pick("House", "Apartment", "Farm", "Plot")} value={values.type} onChange={set("type")} error={errors.type} />
                <Choices label="Bedrooms" name="beds" options={pick("1 or 2", "3", "4", "5 or more")} value={values.beds} onChange={set("beds")} error={errors.beds} />
              </>
            )}
            {step === 1 && (
              <>
                <Choices label="When would you like to sell?" name="when" options={pick("As soon as possible", "Within six months", "Next year", "Just curious")} value={values.when} onChange={set("when")} error={errors.when} />
                <Choices label="Best day for a visit" name="visit" options={pick("Weekday", "Saturday")} value={values.visit} onChange={set("visit")} error={errors.visit} />
                <Choices label="Best time" name="time" options={pick("In the morning", "At midday", "In the afternoon")} value={values.time} onChange={set("time")} error={errors.time} />
              </>
            )}
            {step === 2 && (
              <>
                <TextField label="Your name" autoComplete="name" value={values.name} onChange={set("name")} error={errors.name} />
                <TextField label="Phone" type="tel" autoComplete="tel" hint="Only so that we can agree on a time" value={values.phone} onChange={set("phone")} error={errors.phone} />
                <TextField label="Email" type="email" autoComplete="email" value={values.email} onChange={set("email")} error={errors.email} />
              </>
            )}
            <div className="flex flex-wrap items-center gap-3">
              {step > 0 && (
                <button type="button" onClick={() => go(step - 1)} className="flex h-13 items-center gap-2.5 rounded-kloof border border-sand/32 px-6 font-semibold transition-colors duration-300 hover:border-sand">
                  <ArrowLeftIcon />
                  Back
                </button>
              )}
              <Button type="submit" icon={ArrowRightIcon}>
                {step === 2 ? "Finish" : "Continue"}
              </Button>
            </div>
            <p className="t-small text-mist">Demo form: your answers stay in this browser and are not sent.</p>
          </form>
        )}
      </div>
    </section>
  );
}
