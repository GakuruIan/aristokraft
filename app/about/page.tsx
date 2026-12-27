import ActionLink from "../components/action-link";
import type { Metadata } from "next";
import Image from "next/image";
import { BadgeCheck, ClipboardCheck, Handshake, HardHat, Leaf, MessagesSquare } from "lucide";
import FaqSection from "../components/faq-section";
import Icon from "../components/lucide-icon";
import PageBanner from "../components/page-banner";
import ProjectCta from "../components/project-cta";
import { sectionHeading } from "../components/typography";

const title = "About AristoKraft | Construction Company in Kenya";
const description =
  "Meet the team at Footprint Aristokraft Holdings Ltd and see how we plan and supervise building projects, renovations and interior fit-outs in Kenya.";

export const metadata: Metadata = {
  title,
  description,
  openGraph: { title, description, type: "website", siteName: "AristoKraft", locale: "en_KE" },
  twitter: { card: "summary", title, description },
};

const coreValues = [
  {
    name: "Integrity",
    icon: Handshake,
    iconColors: "bg-violet-100 text-violet-800",
    detail: "We break down your quote so you can see what’s included. If you’re considering a change, we explain how it would affect the cost and completion date before you decide.",
  },
  {
    name: "Quality",
    icon: BadgeCheck,
    iconColors: "bg-indigo-100 text-indigo-800",
    detail: "We check the work against your drawings and agreed finishes as the build progresses. In a fit-out, that means looking closely at details like how the flooring meets the walls.",
  },
  {
    name: "Accountability",
    icon: ClipboardCheck,
    iconColors: "bg-sky-100 text-sky-800",
    detail: "You know who’s responsible for each part of the job. At handover, we walk through the finished space with you and identify any work that still needs attention.",
  },
  {
    name: "Safety",
    icon: HardHat,
    iconColors: "bg-amber-100 text-amber-800",
    detail: "When you’re living or working on site during a renovation, we plan deliveries and access around the areas you still use. That helps keep people clear of active work areas.",
  },
  {
    name: "Collaboration",
    icon: MessagesSquare,
    iconColors: "bg-orange-100 text-orange-800",
    detail: "Before we settle on a layout, we ask how you’ll use the space. A detail like where customers queue can change where a partition belongs or how wide an entrance needs to be.",
  },
  {
    name: "Sustainability",
    icon: Leaf,
    iconColors: "bg-emerald-100 text-emerald-800",
    detail: "When choosing finishes, we consider daily wear and the upkeep each material needs. A durable floor in a busy entrance can mean fewer replacements and less waste over time.",
  },
];

const clients = [
  ["Homeowners", "Tell us how you use each room and which finishes you prefer. If you’ll stay in the house during renovations, we plan around the rooms you need to keep using."],
  ["Developers", "We use your drawings and unit count to plan the trades, materials and supervision each phase needs."],
  ["Businesses", "For offices and shops, we plan the fit-out around deliveries, opening dates and areas that need to remain open to customers."],
  ["Public sector organisations", "We review the project brief, the intended use of the facility and the tender requirements to establish the scope of work."],
];

const stages = [
  ["Understand your brief", "We discuss the site, your budget and how people will use the building."],
  ["Plan the work", "We review drawings and measurements with you, agree on the scope and break down the costs in your quote."],
  ["Coordinate resources", "We schedule trades, equipment and material deliveries around site access and the order of work."],
  ["Build and fit out", "Our team carries out the agreed work, from structural steelwork to partitions, ceilings and flooring."],
  ["Check the workmanship", "We check progress against the design throughout the build and explain how any proposed changes affect cost and timing."],
  ["Hand over the project", "We walk through the finished work with you, compare it with the agreed scope and identify any outstanding items."],
];

export default function About() {
  const team: [string, string][] = [
    ["George Mwiti", "Managing Director"],
    ["Charles Mogere", "Construction Manager, Building and Civil Works"],
    ["Stephen Otieno", "Construction Manager, Interior Design"],
    ["Aisha Mbogo", "Construction Manager, Civil Works and Landscaping"],
  ];

  return (
    <main className="text-primary">
      <PageBanner
        id="about-banner"
        image="/construction-team-reviewing-blueprints.webp"
        imageAlt="Two construction supervisors reviewing blueprints inside an unfinished building"
        heading="About"
        highlight="AristoKraft"
        edgeColor="bg-white"
        introduction="We’re a privately owned construction company in Kenya. We build and refurbish homes, workplaces and community spaces."
      >
        <ActionLink href="/projects">Our projects</ActionLink>
        <ActionLink href="#clients" variant="glass">Who we serve</ActionLink>
      </PageBanner>

      <section id="story" aria-labelledby="story-heading" className="mx-auto grid w-[92%] max-w-6xl items-center gap-10 pt-14 md:grid-cols-[.95fr_1.05fr] lg:gap-20 lg:pt-20">
        <figure className="relative isolate mx-auto aspect-[5/6] w-full max-w-md lg:max-w-none">
          <Image src="/timber-veranda-carpentry.webp" alt="Two carpenters working on the timber frame of a veranda"
            width={828} height={1104} sizes="(min-width: 768px) 32vw, 66vw"
            className="absolute left-[3%] h-4/5 w-[70%] rounded-lg object-cover" />
          <div className="absolute top-[11%] right-0 flex items-center gap-3 rounded-lg bg-secondary px-4 py-3 shadow-sm lg:px-6 lg:py-4">
            <span className="font-heading text-4xl font-medium text-primary lg:text-5xl">20+</span>
            <span className="text-sm leading-tight font-semibold">years of<br />experience</span>
          </div>
          <div className="absolute top-1/2 left-0 flex items-center gap-2 rounded-lg bg-primary px-3 py-3 text-xs font-medium text-white lg:gap-3 lg:px-5 lg:py-4 lg:text-base">
            <span className="text-secondary"><Icon icon={HardHat} /></span>
            <span>From plans<br />to handover</span>
          </div>
          <div className="absolute right-[3%] bottom-0 h-[64%] w-[54%] overflow-hidden rounded-t-full border-[3px] border-white bg-white">
            <Image src="/site-supervisor-reviewing-floor-plan.webp" alt="Site supervisor in a yellow hard hat reading a floor plan inside a timber-framed building"
              width={640} height={853} sizes="(min-width: 768px) 24vw, 50vw" className="h-full w-full object-cover" />
          </div>
        </figure>
        <div>
          <h2 id="story-heading" className={sectionHeading}>Building around the way you live</h2>
          <div className="mt-5 space-y-4 leading-7 text-neutral-700">
            <p>Think about the busiest room in your home. It might be where the children do their homework, friends drop in for tea and everyone gathers at the end of the day.</p>
            <p>In Ruiru, our team fitted out a living room with a recessed feature wall and parquet flooring. The finished room is part of our story at AristoKraft. What happens in it every day is part of yours.</p>
            <p>That’s why we start by asking how you’ll use the space. Then we walk through the layout, materials and costs with you, so you know what to expect before work begins.</p>
          </div>
          <ActionLink href="/contact" className="mt-7">Discuss your project</ActionLink>
        </div>
      </section>

      <section id="values" aria-labelledby="values-heading" className="mx-auto w-[92%] max-w-6xl scroll-mt-16 py-16 lg:py-24">
        <h2 id="values-heading" className={sectionHeading}>The principles we build on</h2>
        <dl className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {coreValues.map(({ name, icon, iconColors, detail }) => (
            <div key={name} className="cursor-pointer rounded-xl border border-slate-200 p-4 hover:border-gray-300 motion-safe:transition-[border-color,translate] motion-safe:hover:-translate-y-1 motion-safe:duration-200 lg:p-5">
              <dt className="flex items-center gap-3 font-heading text-xl">
                <span className={`grid size-11 shrink-0 place-items-center rounded-full ${iconColors}`}>
                  <Icon icon={icon} size={22} />
                </span>
                {name}
              </dt>
              <dd className="mt-3 leading-7 text-neutral-700">{detail}</dd>
            </div>
          ))}
        </dl>
      </section>

      <section id="clients" aria-labelledby="clients-heading" className="scroll-mt-16 bg-surface-soft">
        <div className="mx-auto w-[92%] max-w-6xl py-14 lg:py-20">
          <h2 id="clients-heading" className={sectionHeading}>Who we serve</h2>
          <dl className="mt-8 divide-y divide-slate-300 border-y border-slate-300">
            {clients.map(([name, detail]) => (
              <div key={name} className="grid items-baseline gap-2 py-5 md:grid-cols-[2fr_3fr] md:gap-8">
                <dt className="font-heading text-xl">{name}</dt>
                <dd className="max-w-prose leading-7 text-neutral-700">{detail}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <section id="quality-and-safety" aria-labelledby="standards-heading" className="scroll-mt-16 bg-white text-primary">
        <div className="mx-auto grid w-[92%] max-w-6xl items-center gap-9 py-14 lg:grid-cols-[42%_1fr] lg:gap-x-12 lg:py-20 xl:gap-x-20">
          <div className="relative aspect-[4/3] overflow-hidden rounded-2xl sm:aspect-[2/1] lg:aspect-[6/5]">
            <Image src="/masonry-wall-quality-inspection.webp" alt="Inspector holding a spirit level against a block wall to check that it is vertical"
              fill sizes="(min-width: 1280px) 484px, (min-width: 1024px) 39vw, 92vw" className="object-cover object-[92%_center]" />
          </div>
          <div>
            <h2 id="standards-heading" className={sectionHeading}>Our commitment to quality and safety</h2>
            <p className="mt-5 max-w-prose leading-7 text-neutral-700">
              We check the work against your drawings and agreed finishes as the build progresses.
              If you’re living or working on site, we plan deliveries around the entrances you need
              to keep open. At handover, we walk through each room with you to flag anything that
              still needs attention.
            </p>
            <ul className="mt-8 grid grid-cols-3 gap-2 text-sm font-medium max-[23rem]:text-xs sm:flex sm:gap-7">
              <li className="flex flex-col items-center gap-2 text-center sm:flex-row sm:gap-3 sm:text-left">
                <Icon icon={BadgeCheck} size={32} />
                <span>Workmanship<br />checks</span>
              </li>
              <li className="flex flex-col items-center gap-2 text-center sm:flex-row sm:gap-3 sm:text-left">
                <Icon icon={HardHat} size={32} />
                <span>Safe site<br />access</span>
              </li>
              <li className="flex flex-col items-center gap-2 text-center sm:flex-row sm:gap-3 sm:text-left">
                <Icon icon={ClipboardCheck} size={32} />
                <span>Handover<br />walkthrough</span>
              </li>
            </ul>
            <ActionLink href="/services" className="mt-9">Explore our services</ActionLink>
          </div>
        </div>
      </section>

      <section id="approach" aria-labelledby="process-heading" className="mx-auto w-[92%] max-w-6xl scroll-mt-16 py-16 lg:py-24">
        <h2 id="process-heading" className={sectionHeading}>How we manage a build</h2>
        <ol className="mt-10 grid gap-x-10 gap-y-8 md:grid-cols-2 lg:grid-cols-3">
          {stages.map(([stage, detail], index) => (
            <li key={stage} className="border-t border-slate-300 pt-5">
              <span aria-hidden="true" className="font-medium text-primary tabular-nums">0{index + 1}</span>
              <h3 className="mt-3 text-xl">{stage}</h3>
              <p className="mt-3 leading-7 text-neutral-700">{detail}</p>
            </li>
          ))}
        </ol>
      </section>

      <section id="people" aria-labelledby="team-heading" className="scroll-mt-16 bg-surface-soft">
        <div className="mx-auto grid w-[92%] max-w-6xl gap-9 py-14 lg:grid-cols-2 lg:gap-20 lg:py-20">
          <div>
            <h2 id="team-heading" className={sectionHeading}>Our people and values</h2>
            <p className="mt-5 leading-8 text-neutral-700">
              For us, integrity starts with a clear quote. Accountability means keeping you
              informed as work progresses and explaining who is responsible for each part of the job.
            </p>
            <p className="mt-4 leading-8 text-neutral-700">
              Our managers bring building, civil works, interiors and landscaping together.
              They share responsibility for safe working practices and the quality of the finished work.
            </p>
          </div>
          <dl className="divide-y divide-slate-300 border-y border-slate-300">
            {team.map(([name, role]) => (
              <div key={name} className="py-4">
                <dt className="font-heading text-xl">{name}</dt>
                <dd className="mt-1 leading-7 text-neutral-700">{role}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>
      <div id="questions" className="mx-auto w-[92%] max-w-6xl scroll-mt-16 py-14 lg:py-20">
        <FaqSection />
      </div>
      <ProjectCta />
    </main>
  );
}
