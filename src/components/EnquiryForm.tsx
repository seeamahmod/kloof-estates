import { useState, type FormEvent, type ReactNode } from "react";
import { contactErrors } from "../lib/validate";
import { DemoResult, TextArea, TextField } from "./Field";
import { ArrowRightIcon } from "./icons";
import { Button } from "./ui";

type Props = {
  /** Fields above the contact details, for example the home or the topic */
  children?: ReactNode;
  /** Returns true when the fields above are complete */
  check?: () => boolean;
  submit: string;
  doneTitle: string;
  done: (name: string) => ReactNode;
  message?: { label: string; placeholder: string };
  onReset?: () => void;
};

const empty = { name: "", email: "", phone: "", message: "" };

/** Contact details with validation. Shared by viewings, rentals, developments and the contact page. */
export function EnquiryForm({ children, check, submit, doneTitle, done, message, onReset }: Props) {
  const [values, setValues] = useState(empty);
  const [tried, setTried] = useState(false);
  const [sent, setSent] = useState(false);
  const errors = tried ? contactErrors(values) : {};
  const set = (key: keyof typeof empty) => (value: string) => setValues({ ...values, [key]: value });

  const onSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.currentTarget;
    setTried(true);
    const extraOk = check ? check() : true;
    if (extraOk && !Object.keys(contactErrors(values)).length) return setSent(true);
    // Wait for the messages to render, then go to the first field that needs attention.
    requestAnimationFrame(() => form.querySelector<HTMLElement>('[aria-invalid="true"], [data-invalid="true"] input')?.focus());
  };

  if (sent)
    return (
      <DemoResult
        title={doneTitle}
        onReset={() => {
          setValues(empty);
          setTried(false);
          setSent(false);
          onReset?.();
        }}
      >
        {done(values.name.trim().split(" ")[0])}
      </DemoResult>
    );

  return (
    <form noValidate onSubmit={onSubmit} className="flex flex-col gap-6">
      {children}
      <TextField label="Your name" autoComplete="name" value={values.name} onChange={set("name")} error={errors.name} />
      <div className="grid gap-6 sm:grid-cols-2">
        <TextField label="Email" type="email" autoComplete="email" value={values.email} onChange={set("email")} error={errors.email} />
        <TextField label="Phone, if you like" type="tel" autoComplete="tel" value={values.phone} onChange={set("phone")} error={errors.phone} />
      </div>
      {message && <TextArea label={message.label} placeholder={message.placeholder} value={values.message} onChange={set("message")} />}
      <div className="flex flex-wrap items-center gap-x-6 gap-y-3">
        <Button type="submit" icon={ArrowRightIcon}>
          {submit}
        </Button>
        <p className="t-small max-w-[280px] text-mist">Demo form: your details stay in this browser and are not sent.</p>
      </div>
    </form>
  );
}
