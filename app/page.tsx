import ActionLink from "./components/action-link";
import PageBanner from "./components/page-banner";
import ProjectCta from "./components/project-cta";
import { sectionHeading } from "./components/typography";
import {
  CalendarCheck,
  HardHat,
  MessagesSquare,
  ReceiptText,
  ShieldCheck,
  Wrench,
} from "lucide";
import Image from "next/image";
import ProjectCard from "./components/project-card";
import { featuredProjects, projects } from "./projects/data";
import Icon from "./components/lucide-icon";
import FaqSection from "./components/faq-section";
import Testimonials from "./components/testimonials";
import { services } from "./services/data";

const stats = [
  [
    "Completed projects",
    projects.filter(({ status }) => status === "completed").length,
  ],
  [
    "Ongoing projects",
    projects.filter(({ status }) => status === "ongoing").length,
  ],
  ["Project locations", new Set(projects.map(({ location }) => location)).size],
  ["Sectors served", new Set(projects.map(({ sector }) => sector)).size],
] as const;

const reasons = [
  {
    icon: HardHat,
    iconColors: "bg-amber-100 text-amber-800",
    title: "Experienced and skilled team",
    description:
      "Our team brings hands-on experience in construction, interior fit-outs and site supervision.",
  },
  {
    icon: ShieldCheck,
    iconColors: "bg-emerald-100 text-emerald-800",
    title: "Quality and durability",
    description:
      "We check workmanship throughout construction to help each building stand up to years of use.",
  },
  {
    icon: CalendarCheck,
    iconColors: "bg-sky-100 text-sky-800",
    title: "Timely project completion",
    description:
      "We plan and coordinate the work around the completion date we agree with you.",
  },
  {
    icon: ReceiptText,
    iconColors: "bg-teal-100 text-teal-800",
    title: "Competitive and transparent pricing",
    description:
      "We provide a clear cost breakdown so you can see what’s included in your quote.",
  },
  {
    icon: Wrench,
    iconColors: "bg-orange-100 text-orange-800",
    title: "Modern construction techniques",
    description:
      "We combine modern building methods and technology with practical site experience to work efficiently.",
  },
  {
    icon: MessagesSquare,
    iconColors: "bg-indigo-100 text-indigo-800",
    title: "Client communication and support",
    description:
      "We keep you informed as work progresses and stay available to answer questions throughout the project.",
  },
];

export default function Home() {
  return (
    <main>
      <PageBanner
        id="home-banner"
        image="/multi-storey-building-construction-kenya.webp"
        mobileImage="/multi-storey-building-construction-kenya-mobile.avif"
        imageAlt="Tower crane above the concrete frame of a multi-storey building under construction"
        heading="Construction for"
        highlight="a growing Kenya."
        edgeColor="bg-surface-soft"
        introduction="Footprint builds and renovates homes, offices and commercial spaces. We also manage projects and supervise work on site."
      >
        <ActionLink href="/about">About us</ActionLink>
        <ActionLink href="/about#clients" variant="glass">
          Who we serve
        </ActionLink>
      </PageBanner>
      <section
        aria-label="Project portfolio at a glance"
        className="bg-surface-soft text-primary max-md:relative max-md:-mt-px"
      >
        <dl className="mx-auto grid w-[92%] max-w-6xl grid-cols-2 gap-y-6 py-4 text-center md:grid-cols-4 md:py-5">
          {stats.map(([label, value]) => (
            <div
              key={label}
              className="flex flex-col-reverse justify-end gap-1 border-slate-300 even:border-l md:not-first:border-l"
            >
              <dt className="text-sm leading-4 text-slate-600">{label}</dt>
              <dd className="text-4xl leading-none font-semibold tabular-nums">
                {value}
              </dd>
            </div>
          ))}
        </dl>
      </section>
      <section
        aria-labelledby="about-heading"
        className="mx-auto grid w-[92%] max-w-6xl items-center gap-8 py-16 md:grid-cols-2 lg:gap-20 lg:py-24"
      >
        <div>
          <h2 id="about-heading" className={sectionHeading}>
            About Footprint
          </h2>
          <p className="mt-5 leading-8 text-neutral-700">
            Footprint Aristokraft Holdings Ltd is a privately owned construction
            company in Kenya. Our team plans, manages and supervises building
            projects, from structural steelwork to interior fit-outs and
            refurbishments.
          </p>
          <p className="mt-4 leading-8 text-neutral-700">
            We work with clients to understand their requirements, coordinate
            resources and check the quality of work on site. Our aim is to
            deliver durable, modern buildings that fit each client’s budget.
          </p>
          <ActionLink href="/about" className="mt-6">
            More about us
          </ActionLink>
        </div>
        <figure className="relative">
          <Image
            src="/building-site-drawing-review.webp"
            alt="Two construction professionals in high-visibility vests checking a building plan on site"
            width={1536}
            height={1024}
            fetchPriority="low"
            sizes="(min-width: 1280px) 536px, (min-width: 768px) 45vw, 92vw"
            className="rounded-lg"
          />
        </figure>
      </section>
      <section
        aria-labelledby="services-heading"
        className="[content-visibility:auto] [contain-intrinsic-height:auto_820px] md:[contain-intrinsic-height:auto_510px] bg-surface-soft text-primary"
      >
        <div className="mx-auto w-[92%] max-w-6xl py-14 lg:py-20">
          <div className="flex flex-wrap items-center justify-between gap-5">
            <h2 id="services-heading" className={sectionHeading}>
              Our Services
            </h2>
            <ActionLink href="/contact">Request a Quote</ActionLink>
          </div>
          <div className="mt-9 grid gap-px border-y border-slate-300 bg-slate-300 sm:grid-cols-2 xl:grid-cols-4">
            {services.map(
              ({ name, shortName, description, icon, iconColor }) => (
                <div
                  key={name}
                  className="grid grid-cols-[auto_1fr] items-start gap-x-4 gap-y-3 bg-surface-soft py-7 sm:row-span-3 sm:grid-cols-1 sm:grid-rows-subgrid sm:px-3 lg:py-9"
                >
                  <span className={iconColor}>
                    <Icon icon={icon} size={32} />
                  </span>
                  <h3 className="text-lg leading-7 font-normal text-balance">
                    {shortName ?? name}
                  </h3>
                  <p className="col-start-2 leading-7 text-neutral-700 sm:col-start-1">
                    {description}
                  </p>
                </div>
              ),
            )}
          </div>
        </div>
      </section>
      <section
        aria-labelledby="projects-heading"
        className="[content-visibility:auto] [contain-intrinsic-height:auto_1650px] sm:[contain-intrinsic-height:auto_1170px] lg:[contain-intrinsic-height:auto_680px] bg-white text-primary"
      >
        <div className="mx-auto w-[92%] max-w-6xl py-14 lg:py-20">
          <div className="flex flex-wrap items-center justify-between gap-5">
            <h2 id="projects-heading" className={sectionHeading}>
              Featured Projects
            </h2>
            <ActionLink href="/projects">View all projects</ActionLink>
          </div>
          <div className="mt-9 grid gap-x-6 gap-y-9 sm:grid-cols-2 lg:grid-cols-3">
            {featuredProjects.map((project) => (
              <ProjectCard
                key={project.id}
                project={project}
                fetchPriority="low"
              />
            ))}
          </div>
        </div>
      </section>
      <section
        aria-labelledby="why-heading"
        className="[content-visibility:auto] [contain-intrinsic-height:auto_1550px] md:[contain-intrinsic-height:auto_810px] bg-surface-soft text-primary"
      >
        <div className="mx-auto w-[92%] max-w-6xl py-14 lg:py-20">
          <h2 id="why-heading" className={sectionHeading}>
            Why Choose Us
          </h2>
          <ul className="mt-9 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {reasons.map(({ icon, iconColors, title, description }) => (
              <li
                key={title}
                className="rounded-xl border border-slate-300 p-5 sm:p-6"
              >
                <span className={`flex w-fit rounded-lg p-2.5 ${iconColors}`}>
                  <Icon icon={icon} />
                </span>
                <h3 className="mt-4 text-xl leading-7 font-normal text-balance">
                  {title}
                </h3>
                <p className="mt-3 leading-7 text-neutral-700">{description}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>
      <Testimonials />
      <div className="mx-auto w-[92%] max-w-6xl py-14 lg:py-20">
        <FaqSection />
      </div>
      <ProjectCta />
    </main>
  );
}
