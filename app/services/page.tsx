import type { Metadata } from "next";
import { ChevronDown } from "lucide";
import ActionLink from "../components/action-link";
import FaqSection from "../components/faq-section";
import Icon from "../components/lucide-icon";
import PageBanner from "../components/page-banner";
import ProjectCta from "../components/project-cta";
import { sectionHeading } from "../components/typography";
import { services } from "./data";
import { Capabilities, ConstructionProcess, EngagementOptions, WorkingTogether } from "./sections";

const title = "Construction & Interior Fit-Out Services in Kenya | AristoKraft";
const description =
  "Explore building construction, interior fit-outs, site supervision and specialised subcontracting in Kenya. See what to share for a quote from AristoKraft.";

export const metadata: Metadata = {
  title,
  description,
  openGraph: { title, description, type: "website", siteName: "AristoKraft", locale: "en_KE" },
  twitter: { card: "summary", title, description },
};

export default function Services() {
  return (
    <main className="text-primary">
      <PageBanner
        id="services-banner"
        image="/structural-steel-beam-welding.webp"
        imageAlt="Welder in a protective helmet and gloves joining structural steel beams"
        heading="Construction"
        highlight="services"
        edgeColor="bg-white"
        introduction="Building a home, renovating a workplace or managing a site in Kenya? Choose the work you need us to take on."
      >
        <ActionLink href="/contact">Request a quote</ActionLink>
        <ActionLink href="#services" variant="glass">Our services</ActionLink>
      </PageBanner>

      <section id="services" aria-labelledby="services-heading" className="mx-auto w-[92%] max-w-6xl scroll-mt-16 py-14 lg:py-20">
        <div className="grid gap-4">
          <h2 id="services-heading" className={sectionHeading}>What does your project need?</h2>
          <p className="max-w-prose leading-7 text-neutral-700">
            You can ask us to handle the full build, take on one part of the work or supervise
            your existing team. Choose a service to see what to send for a quote.
          </p>
        </div>
        <div className="mt-7 grid gap-5 md:grid-cols-2 lg:mt-10 lg:gap-6">
          {services.map(({ name, icon, iconColor, scope, quoteGuide }) => (
            <article key={name} className="flex flex-col rounded-xl border border-slate-200 p-5 transition-colors hover:border-slate-300 lg:p-7">
              <h3 className="flex flex-col gap-4 text-xl leading-tight font-medium text-balance sm:flex-row sm:items-center lg:text-2xl">
                <span className={`grid size-12 shrink-0 place-items-center rounded-xl bg-current/8 ${iconColor}`}>
                  <Icon icon={icon} size={26} />
                </span>
                {name}
              </h3>
              <p className="mt-4 mb-5 leading-7 text-neutral-700">{scope}</p>
              <details className="group mt-auto border-t border-slate-200 pt-3">
                <summary className="flex min-h-11 cursor-pointer list-none items-center justify-between gap-3 font-medium underline-offset-4 hover:underline [&::-webkit-details-marker]:hidden">
                  What to share for a quote<span className="sr-only"> for {name.toLowerCase()}</span>
                  <span className="grid size-8 shrink-0 place-items-center rounded-full bg-secondary group-open:rotate-180 motion-safe:transition-transform">
                    <Icon icon={ChevronDown} size={18} />
                  </span>
                </summary>
                <div className="mt-2 rounded-xl bg-surface-soft p-5">
                  <p className="leading-7 text-neutral-700">{quoteGuide}</p>
                  <ActionLink href="/contact" className="mt-4">Request a quote</ActionLink>
                </div>
              </details>
            </article>
          ))}
        </div>
      </section>

      <Capabilities />
      <EngagementOptions />
      <ConstructionProcess />
      <WorkingTogether />
      <div className="mx-auto w-[92%] max-w-6xl py-14 lg:py-20">
        <FaqSection />
      </div>
      <ProjectCta />
    </main>
  );
}
