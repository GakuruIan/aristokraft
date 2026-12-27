import { sectionHeading } from "./typography";
import { Plus } from "lucide";
import Icon from "./lucide-icon";

const questions = [
  [
    "How do I request a construction quote?",
    "Call, email or message us on WhatsApp using the contact details below. Include the site location, the work you need, the approximate project size and your preferred start date. Share any drawings or a bill of quantities if you have them.",
  ],
  [
    "Do you renovate existing buildings?",
    "Yes. We renovate homes, offices and commercial spaces. We can also fit out interiors with partitions, flooring, ceilings and signage.",
  ],
  [
    "Do I need drawings to start planning?",
    "You can start with the site location and intended use. Gather any drawings, sketches or measurements you have and note which decisions are still open.",
  ],
  [
    "How do I prepare for a site visit?",
    "Share a location pin, directions and access instructions. Identify existing buildings and any areas that must stay in use during construction.",
  ],
  [
    "How should I compare construction quotes?",
    "Check each quote against the same drawings and bill of quantities. Compare materials, finishes, exclusions, timelines and how changes will be priced.",
  ],
];

export default function FaqSection() {
  return (
    <section aria-labelledby="faq-heading" className="@container text-primary">
      <div className="grid gap-8 @4xl:grid-cols-[2fr_3fr] @4xl:gap-14">
        <h2 id="faq-heading" className={sectionHeading}>
          Frequently asked questions
        </h2>
        <div className="divide-y divide-slate-200 border-y border-slate-200">
          {questions.map(([question, answer]) => (
            <details key={question} className="group">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-4 py-5 font-medium [&::-webkit-details-marker]:hidden">
                {question}
                <span className="shrink-0 text-banner-overlay group-open:rotate-45 motion-safe:transition-transform">
                  <Icon icon={Plus} size={20} />
                </span>
              </summary>
              <p className="max-w-prose pb-5 leading-7 text-neutral-700">{answer}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
