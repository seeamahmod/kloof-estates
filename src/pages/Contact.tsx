import { useState } from "react";
import { AgentCard } from "../components/AgentCard";
import { EnquiryForm } from "../components/EnquiryForm";
import { Choices, SelectField } from "../components/Field";
import { Note } from "../components/Note";
import { Eyebrow, TextLink } from "../components/ui";
import { areaBySlug, areas } from "../data/areas";
import { phone } from "../data/nav";
import { agentBySlug } from "../data/team";

const topics = ["Buying", "Selling", "Renting", "Buying from abroad"].map((t) => ({ value: t, label: t }));

const channels = [
  { id: "phone", label: "Phone", value: phone, text: "Shown as it appears in the design. It is not a working line for this concept, so it is not a link you can call." },
  { id: "email", label: "Email", value: "hello@kloofestates.co.za", text: "Part of the design as well. Please do not write to it, because we do not run that address." },
  { id: "whatsapp", label: "WhatsApp", value: "Not connected", text: "A working agency would open a chat here. We will not send you to a number that may belong to somebody else." },
  { id: "social", label: "Instagram, LinkedIn, YouTube", value: "No accounts", text: "Kloof Estates is a concept brand and has no profiles. An account with this name is not ours." },
  { id: "office", label: "Office", value: "38 Kloof Street, Gardens, Cape Town 8001", text: "Mon to Sat, 8 am to 6 pm in the design. There is no office to visit." },
];

export function Contact() {
  const [topic, setTopic] = useState("Buying");
  const [area, setArea] = useState("");
  const slug = topic === "Renting" ? "lindiwe" : topic === "Buying from abroad" ? "priya" : (areaBySlug(area)?.agent ?? "sipho");
  const first = agentBySlug(slug).name.split(" ")[0];
  return (
    <>
      <section className="wrap page-top grid gap-12 pb-20 lg:grid-cols-[1fr_640px] lg:gap-24">
        <div className="flex flex-col gap-10">
          <div className="flex flex-col gap-6">
            <Eyebrow>CONTACT</Eyebrow>
            <h1 className="t-h1">Talk to the person who knows your street</h1>
            <p className="max-w-[460px] text-mist">Choose a topic and an area, and you will see who would answer. A first call takes ten minutes and ends without a contract.</p>
          </div>
          <div className="flex flex-col gap-4" aria-live="polite">
            <p className="t-label text-mist">YOU WOULD SPEAK TO</p>
            <AgentCard slug={slug} />
          </div>
          <TextLink to="/faq" className="self-start">
            Or look for a quick answer first
          </TextLink>
        </div>
        <EnquiryForm
          submit="Send to my specialist"
          doneTitle="Your message is complete"
          done={(name) => (
            <p>
              Thank you, {name}. In real life, {first} would now reply within the hour about {topic.toLowerCase()}
              {area && area !== "open" ? ` in ${areaBySlug(area)!.name}` : ""}.
            </p>
          )}
          message={{ label: "Your question", placeholder: "Ask it the way you would ask a neighbour" }}
        >
          <Choices label="What is it about?" name="topic" options={topics} value={topic} onChange={setTopic} />
          <SelectField label="Area" placeholder="Choose an area" options={[...areas.map((a) => ({ value: a.slug as string, label: a.name })), { value: "open", label: "I am still open" }]} value={area} onChange={setArea} />
        </EnquiryForm>
      </section>
      <section aria-labelledby="channels" className="bg-panel">
        <div className="wrap section-y flex flex-col gap-10">
          <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
            <h2 id="channels" className="t-h2">
              Other ways in the design
            </h2>
            <Note className="max-w-[420px]">Kloof Estates is not a real agency. These details come from the design and do not lead to anyone.</Note>
          </div>
          <dl>
            {channels.map((c) => (
              <div key={c.id} id={c.id} className="grid gap-x-10 gap-y-2 border-t border-line py-6 last:border-b target:border-sage md:grid-cols-[200px_1fr] desk:grid-cols-[240px_1fr_440px]">
                <dt className="t-label uppercase leading-[1.6] text-sage">{c.label}</dt>
                <dd className="t-title break-words">{c.value}</dd>
                <dd className="t-small text-mist md:col-start-2 desk:col-start-3">{c.text}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>
    </>
  );
}
