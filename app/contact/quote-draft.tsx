"use client";

import Link from "next/link";
import { useState, type FormEvent } from "react";

const field = "mt-2 block w-full rounded-lg border border-primary/45 bg-white px-4 py-3 font-normal text-primary placeholder:text-neutral-500 focus:outline-2 focus:outline-primary";

type QuoteDraftProps = {
  services: string[];
  email: string;
  whatsapp: string;
};

export default function QuoteDraft({ services, email, whatsapp }: QuoteDraftProps) {
  const [location, setLocation] = useState("");
  const [service, setService] = useState("");
  const [details, setDetails] = useState("");

  function openDraft(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const message = encodeURIComponent([
      "Hello Footprint, I’d like a quote for my project.",
      "",
      `Site location: ${location.trim()}`,
      `Service: ${service}`,
      details.trim(),
    ].join("\n"));
    const { submitter } = event.nativeEvent as SubmitEvent;
    window.location.href = submitter?.getAttribute("value") === "email"
      ? `mailto:${email}?subject=Construction%20quote%20request&body=${message}`
      : `${whatsapp}?text=${message}`;
  }

  return (
    <form id="quote" aria-labelledby="quote-heading" aria-describedby="quote-privacy" onSubmit={openDraft}
      className="grid min-w-0 scroll-mt-20 gap-5 rounded-2xl bg-surface-soft p-5 sm:p-8 lg:p-10">
      <h2 id="quote-heading" className="text-2xl font-medium tracking-tight sm:text-3xl">Request a quote</h2>
      <label className="font-medium">
        Site location
        <input type="text" value={location} onChange={event => setLocation(event.target.value)} required pattern=".*\S.*" title="Enter a town or county" maxLength={90}
          placeholder="Town or county" className={field} />
      </label>
      <label className="min-w-0 font-medium">
        Service
        <select className={field} value={service} onChange={event => setService(event.target.value)} required>
          <option value="" disabled>Choose a service</option>
          {services.map(name => <option key={name}>{name}</option>)}
          <option>Help me choose</option>
        </select>
      </label>
      <label className="font-medium">
        Project details
        <textarea rows={4} maxLength={600} required className={field}
          value={details}
          onChange={event => {
            setDetails(event.target.value);
            event.target.setCustomValidity(event.target.value.trim() ? "" : "Describe the work you need.");
          }}
          placeholder="Describe the work, the approximate size and when you’d like to start." />
      </label>
      <p id="quote-privacy" className="text-sm leading-6">
        Review your draft in email or WhatsApp before sending. Opening WhatsApp shares the draft with WhatsApp through a link.
        Leave out ID numbers, bank details and access codes.{" "}
        <Link href="/privacy" className="font-medium underline underline-offset-4">Privacy policy</Link>
      </p>
      <div className="flex flex-wrap gap-3">
        <button type="submit" value="whatsapp" className="min-h-12 cursor-pointer rounded-full bg-primary px-6 py-3 font-semibold text-white hover:brightness-125 focus-visible:outline-offset-4 max-sm:w-full">
          Send on WhatsApp
        </button>
        <button type="submit" value="email" className="min-h-12 cursor-pointer rounded-full bg-secondary px-6 py-3 font-semibold hover:brightness-95 focus-visible:outline-offset-4 max-sm:w-full">
          Send by email
        </button>
      </div>
    </form>
  );
}
