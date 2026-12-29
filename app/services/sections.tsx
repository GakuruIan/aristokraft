import Image from "next/image";
import {
  Building2, Check, ClipboardCheck, Columns2, FileText, HardHat,
  KeyRound, MessagesSquare, PaintRoller, Ruler, Wrench,
} from "lucide";
import ActionLink from "../components/action-link";
import Icon from "../components/lucide-icon";
import { sectionHeading } from "../components/typography";

const capabilities = [
  { name: "Structural works", icon: HardHat, detail: "Structural steelwork, wet works and civil works for buildings." },
  { name: "Building works", icon: Building2, detail: "New homes, residential developments and buildings for businesses." },
  { name: "Interior fit-outs", icon: Columns2, detail: "Partitions, ceilings, flooring and signage for homes and workplaces." },
  { name: "Renovations", icon: PaintRoller, detail: "Changes to room layouts and interior finishes in existing buildings." },
  { name: "Site coordination", icon: ClipboardCheck, detail: "Trade scheduling, delivery planning, progress reviews and site supervision." },
  { name: "Specialist work", icon: Wrench, detail: "Subcontracted work based on the main contractor’s drawings and specifications." },
];

export function Capabilities() {
  return (
    <section aria-labelledby="capabilities-heading" className="bg-surface-soft">
      <div className="mx-auto grid w-[92%] max-w-6xl gap-9 py-14 lg:grid-cols-[1fr_2fr] lg:gap-14 lg:py-20">
        <div>
          <h2 id="capabilities-heading" className={sectionHeading}>What we bring to your project</h2>
          <p className="mt-4 max-w-prose leading-7 text-neutral-700">
            Use this list to identify the work you need, from the structure of a new building to the finishes in a single room.
          </p>
        </div>
        <ul className="grid gap-x-9 gap-y-6 sm:grid-cols-2 lg:gap-y-9">
          {capabilities.map(({ name, icon, detail }) => (
            <li key={name} className="grid grid-cols-[auto_1fr] gap-x-4 gap-y-2">
              <span className="mt-0.5"><Icon icon={icon} size={24} /></span>
              <h3 className="text-xl font-medium">{name}</h3>
              <p className="col-start-2 leading-7 text-neutral-700">{detail}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

const options = [
  ["Complete project delivery", "Starting a build without a site team? We organise the trades, materials and construction work from the first site activities through to handover."],
  ["Specific construction works", "If your contractor is already on site, we can take on one part of the job, such as the office fit-out, and agree where our work meets theirs."],
  ["Management and supervision", "Keep your own builders and ask us to oversee their work. We coordinate trades, review progress and check the work against your plans."],
];

export function EngagementOptions() {
  return (
    <section aria-labelledby="options-heading" className="mx-auto w-[92%] max-w-6xl py-14 lg:py-20">
      <h2 id="options-heading" className={sectionHeading}>One project. Different ways we can help.</h2>
      <ol className="mt-9 grid gap-7 md:grid-cols-3 lg:gap-12">
        {options.map(([name, detail], index) => (
          <li key={name} className="border-t border-primary/20 pt-5">
            <span aria-hidden="true" className="font-heading text-3xl font-medium">0{index + 1}</span>
            <h3 className="mt-4 text-xl font-medium text-balance lg:text-2xl">{name}</h3>
            <p className="mt-3 leading-7 text-neutral-700">{detail}</p>
          </li>
        ))}
      </ol>
      <ActionLink href="/contact" className="mt-8">Discuss your project</ActionLink>
    </section>
  );
}

const stages = [
  { name: "First conversation", icon: MessagesSquare, style: "bg-primary/7 lg:mt-28", detail: "Tell us where you’re building, how you’ll use the space and what you plan to spend." },
  { name: "Site assessment", icon: Ruler, style: "bg-primary/17 lg:mt-21", detail: "We review site access, measurements and any drawings you have." },
  { name: "Scope and quote", icon: FileText, style: "bg-primary/80 text-white lg:mt-14", detail: "We set out the work and costs so you can review what’s included before you agree." },
  { name: "Construction", icon: HardHat, style: "bg-primary text-white lg:mt-7", detail: "We schedule trades and deliveries, carry out the work and check progress against the plans." },
  { name: "Handover", icon: KeyRound, style: "bg-secondary", detail: "We walk through the finished space with you and agree on any items that still need attention." },
];

export function ConstructionProcess() {
  return (
    <section aria-labelledby="process-heading" className="bg-surface-soft">
      <div className="mx-auto w-[92%] max-w-6xl pt-14 lg:pt-20">
        <h2 id="process-heading" className={`${sectionHeading} max-w-xl lg:w-7/12 lg:max-w-none lg:text-4xl xl:text-[42px]`}>
          From the first conversation to project completion
        </h2>
        <ol className="mt-8 grid gap-2 lg:-mt-6 lg:min-h-116 lg:grid-cols-5">
          {stages.map(({ name, icon, detail, style }, index) => (
            <li key={name} className={`grid grid-cols-[auto_1fr] gap-x-5 gap-y-2 rounded-sm p-5 last:rounded-b-none sm:gap-x-7 sm:p-6 lg:flex lg:flex-col lg:gap-0 lg:rounded-b-none lg:px-4 lg:py-6 xl:px-5 ${style}`}>
              <span aria-hidden="true" className="text-4xl leading-none lg:text-[56px]">{index + 1}</span>
              <h3 className="self-center text-xl font-medium lg:mt-5 lg:self-start lg:text-lg xl:text-xl">{name}</h3>
              <p className="col-start-2 row-start-2 leading-relaxed lg:mt-3 lg:mb-6">{detail}</p>
              <span className="col-start-1 row-start-2 mt-auto">
                <Icon icon={icon} size={28} />
              </span>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

const reasons = [
  ["Workmanship", "We check details such as the joints between flooring and walls against the finishes you chose."],
  ["Coordination", "We plan when each trade needs access so the next team can start work."],
  ["Clear communication", "If you’re considering a change, we explain the effect on cost and timing before you decide."],
  ["Practical planning", "If your business stays open during a fit-out, we plan deliveries around the entrances customers use."],
  ["Site supervision", "We compare work on site with your drawings and flag anything that needs attention."],
];

export function WorkingTogether() {
  return (
    <section aria-labelledby="reasons-heading" className="bg-white">
      <div className="mx-auto grid w-[92%] max-w-6xl items-center gap-9 py-14 lg:grid-cols-[5fr_6fr] lg:gap-16 lg:py-20">
        <div className="relative aspect-3/2 overflow-hidden rounded-2xl sm:aspect-2/1 lg:aspect-4/5">
          <Image src="/building-site-drawing-review.webp" alt="Site supervisors checking a construction drawing beside exposed steel reinforcement"
            fill sizes="(min-width: 1280px) 495px, (min-width: 1024px) 40vw, 92vw" className="object-cover" />
        </div>
        <div>
          <h2 id="reasons-heading" className={sectionHeading}>Why work with Footprint?</h2>
          <ul className="mt-7 grid gap-5">
            {reasons.map(([name, detail]) => (
              <li key={name} className="flex items-start gap-4">
                <span className="mt-1 grid size-6 shrink-0 place-items-center rounded-full bg-primary text-white"><Icon icon={Check} size={16} /></span>
                <p className="leading-7 text-neutral-700"><strong className="font-semibold text-primary">{name}. </strong>{detail}</p>
              </li>
            ))}
          </ul>
          <ActionLink href="/projects" className="mt-7">View our projects</ActionLink>
        </div>
      </div>
    </section>
  );
}
