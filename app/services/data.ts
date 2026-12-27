import { Building2, ClipboardCheck, PaintRoller, Wrench } from "lucide";

export const services = [
  {
    name: "Building construction",
    description: "We carry out wet works, civil works for buildings and structural steel construction.",
    scope: "For homeowners and developers starting a new build, we take on building and civil works, including wet works and structural steel construction. We can manage the full build or work on an agreed part of it.",
    quoteGuide: "Send the site location, approximate floor area and preferred start date. Include any drawings or bill of quantities you already have.",
    icon: Building2,
    iconColor: "text-violet-700",
  },
  {
    name: "Fit-outs and refurbishments",
    description: "We design and renovate interiors for homes, offices and commercial spaces, including partitions, floors, ceilings and signage.",
    scope: "We help homeowners and businesses adapt existing rooms to new uses. From dividing an open office into private rooms to updating a shopfront, we plan and install partitions, flooring, ceilings and signage.",
    quoteGuide: "Tell us which rooms need work and what needs to stay open during the renovation. Photos, dimensions and examples of finishes help us understand the changes.",
    icon: PaintRoller,
    iconColor: "text-yellow-800",
  },
  {
    name: "Project management and supervision",
    shortName: "Project Management",
    description: "If you have your own site team, we can coordinate the work, monitor progress and check quality against the design.",
    scope: "Already have a site team? We coordinate trades and deliveries, monitor progress and check workmanship against the drawings. We explain how proposed changes could affect your budget and programme.",
    quoteGuide: "Describe the current stage of the project, who is working on site and what you need us to supervise. Share your programme and drawings if available.",
    icon: ClipboardCheck,
    iconColor: "text-emerald-700",
  },
  {
    name: "Specialised subcontracting",
    description: "We take on specialist work as a subcontractor. Share the scope of your project so we can confirm how we can help.",
    scope: "For main contractors who need a specialist team, we review the drawings and agree which part of the build we’ll take on. We plan our work around the other trades on site.",
    quoteGuide: "Share the work package, specifications, site access arrangements and dates when the work needs to start and finish.",
    icon: Wrench,
    iconColor: "text-zinc-700",
  },
];
