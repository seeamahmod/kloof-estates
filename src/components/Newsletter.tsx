import { useId, useState, type FormEvent } from "react";
import { isEmail } from "../lib/validate";
import { ArrowRightIcon } from "./icons";
import { Button } from "./ui";

export function Newsletter() {
  const id = useId();
  const [email, setEmail] = useState("");
  const [state, setState] = useState<"idle" | "error" | "done">("idle");
  const submit = (e: FormEvent) => {
    e.preventDefault();
    setState(isEmail(email) ? "done" : "error");
  };
  const note = {
    idle: "One email every Friday. Unsubscribe any time.",
    error: "Enter an email address such as name@example.com.",
    done: "That works. This is a demo form, so nothing was sent.",
  }[state];

  return (
    <div className="flex w-full flex-col gap-6 lg:max-w-[535px]">
      <h2 className="max-w-[440px] font-display text-2xl leading-[1.2] font-medium tracking-[-0.02em] sm:text-[1.75rem]">Get new Cape Town listings before they go public</h2>
      <form noValidate onSubmit={submit} className="flex flex-col gap-3 sm:flex-row">
        <label htmlFor={id} className="unseen">
          Your email address
        </label>
        <input
          id={id}
          type="email"
          autoComplete="email"
          placeholder="Your email address"
          value={email}
          onChange={(e) => {
            setEmail(e.target.value);
            setState("idle");
          }}
          aria-invalid={state === "error"}
          aria-describedby={`${id}-note`}
          className={`h-13 w-full min-w-0 grow rounded-kloof border bg-panel px-5 text-sand transition-colors duration-300 placeholder:text-mist hover:border-mist focus:border-sage ${state === "error" ? "border-ember" : "border-line"}`}
        />
        <Button type="submit" icon={ArrowRightIcon}>
          Subscribe
        </Button>
      </form>
      <p id={`${id}-note`} role="status" className={`font-mono text-xs leading-[1.4] ${state === "error" ? "text-ember" : state === "done" ? "text-sage" : "text-mist"}`}>
        {note}
      </p>
    </div>
  );
}
