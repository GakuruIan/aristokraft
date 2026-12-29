import "server-only";

// Public URLs use stable slugs. Numeric keys link records independently of URL changes.
type Project = {
  id: number;
  slug: string;
  title: string;
  location: string;
  county: string;
  sector: string;
  services: string[];
  description: string;
  status: "completed" | "ongoing";
  completedMonth: string | null;
  featured: boolean;
  coverPhotoId: number;
};

const records: Project[] = [
  {
    id: 1, slug: "nanyuki-development", title: "Residential Development",
    location: "Nanyuki", county: "Laikipia", sector: "Residential",
    services: ["Wet works", "Interior fit-out"],
    description: "This home in Nanyuki combines masonry construction with interior fit-out work. The photographs show recessed ceilings and concealed lighting in the living spaces.",
    status: "ongoing", completedMonth: null,
    featured: false, coverPhotoId: 58,
  },
  {
    id: 2, slug: "rumuruti-bank", title: "Bank Fit-Out",
    location: "Rumuruti", county: "Laikipia", sector: "Commercial",
    services: ["Interior fit-out", "Partitioning", "Finishing"],
    description: "We fitted out the bank lobby in Rumuruti with glazed partitions and tiled flooring. A suspended ceiling carries the lighting across the banking hall.",
    status: "completed", completedMonth: "2025-12",
    featured: true, coverPhotoId: 11,
  },
  {
    id: 3, slug: "nakuru-church", title: "Church Fit-Out",
    location: "Nakuru", county: "Nakuru", sector: "Community",
    services: ["Interior fit-out", "Finishing"],
    description: "The church in Nakuru has a raised platform and a curved ceiling with recessed lighting. The photographs follow the work from the exposed ceiling grid to the finished worship hall.",
    status: "completed", completedMonth: "2026-01",
    featured: true, coverPhotoId: 2,
  },
  {
    id: 4, slug: "ruiru-home", title: "Residential Fit-Out",
    location: "Ruiru", county: "Kiambu", sector: "Residential",
    services: ["Interior fit-out"],
    description: "In this Ruiru living room, parquet flooring runs from the glazed doors to a feature wall. Recessed lighting picks out the texture of the stone panels.",
    status: "completed", completedMonth: "2026-01",
    featured: true, coverPhotoId: 72,
  },
  {
    id: 5, slug: "juja-home", title: "Residential Fit-Out",
    location: "Juja", county: "Kiambu", sector: "Residential",
    services: ["Interior fit-out"],
    description: "The fit-out of this home in Juja included fitted kitchen cabinets, bedroom storage and polished floor tiles in the living areas.",
    status: "completed", completedMonth: "2025-11",
    featured: false, coverPhotoId: 78,
  },
];

export type Photo = { id: number; src: string; alt: string };

const projectPhotos: (Photo & { projectId: number })[] = [
  { id: 1, projectId: 3, src: "/projects/nakuru-church/red-carpeted-church-platform-beneath-curved-amber-ceiling-lights.webp", alt: "Red-carpeted church platform beneath curved amber ceiling lights" },
  { id: 2, projectId: 3, src: "/projects/nakuru-church/nakuru-church-seating-and-illuminated-ceiling-above-the-platform.webp", alt: "Nakuru church seating and illuminated ceiling above the platform" },
  { id: 3, projectId: 3, src: "/projects/nakuru-church/side-view-of-the-church-platform-and-patterned-backdrop.webp", alt: "Side view of the church platform and patterned backdrop" },
  { id: 4, projectId: 3, src: "/projects/nakuru-church/workers-fitting-ceiling-panels-above-the-church-hall.webp", alt: "Workers fitting ceiling panels above the church hall" },
  { id: 5, projectId: 3, src: "/projects/nakuru-church/exposed-ceiling-framework-and-scaffolding-in-the-church.webp", alt: "Exposed ceiling framework and scaffolding in the church" },
  { id: 6, projectId: 3, src: "/projects/nakuru-church/metal-ceiling-grid-above-the-unfinished-hall.webp", alt: "Metal ceiling grid above the unfinished hall" },
  { id: 7, projectId: 2, src: "/projects/rumuruti-bank/tiled-doorway-under-construction-in-the-bank.webp", alt: "Tiled doorway under construction in the bank" },
  { id: 8, projectId: 2, src: "/projects/rumuruti-bank/interior-doorway-with-unfinished-floor-edges.webp", alt: "Interior doorway with unfinished floor edges" },
  { id: 9, projectId: 2, src: "/projects/rumuruti-bank/timber-door-at-the-end-of-a-tiled-passage.webp", alt: "Timber door at the end of a tiled passage" },
  { id: 10, projectId: 2, src: "/projects/rumuruti-bank/bank-lobby-with-a-polished-floor-and-suspended-ceiling.webp", alt: "Bank lobby with a polished floor and suspended ceiling" },
  { id: 11, projectId: 2, src: "/projects/rumuruti-bank/glazed-partitions-beside-the-tiled-banking-hall.webp", alt: "Glazed partitions beside the tiled banking hall" },
  { id: 12, projectId: 2, src: "/projects/rumuruti-bank/exterior-wall-finish-in-progress.webp", alt: "Exterior wall finish in progress" },
  { id: 13, projectId: 2, src: "/projects/rumuruti-bank/washbasin-with-open-shelves-and-a-wall-mirror.webp", alt: "Washbasin with open shelves and a wall mirror" },
  { id: 14, projectId: 2, src: "/projects/rumuruti-bank/panelled-timber-door-opening-into-a-tiled-room.webp", alt: "Panelled timber door opening into a tiled room" },
  { id: 15, projectId: 2, src: "/projects/rumuruti-bank/glass-doors-leading-to-a-bank-corridor.webp", alt: "Glass doors leading to a bank corridor" },
  { id: 16, projectId: 2, src: "/projects/rumuruti-bank/tiled-lobby-with-glass-partitions-and-recessed-lighting.webp", alt: "Tiled lobby with glass partitions and recessed lighting" },
  { id: 17, projectId: 2, src: "/projects/rumuruti-bank/finished-exterior-wall-and-paved-walkway.webp", alt: "Finished exterior wall and paved walkway" },
  { id: 54, projectId: 1, src: "/projects/nanyuki-development/recessed-living-room-ceiling-with-warm-strip-lighting.webp", alt: "Recessed living room ceiling with warm strip lighting" },
  { id: 55, projectId: 1, src: "/projects/nanyuki-development/bedroom-with-fitted-headboard-and-perimeter-lighting.webp", alt: "Bedroom with fitted headboard and perimeter lighting" },
  { id: 56, projectId: 1, src: "/projects/nanyuki-development/rectangular-ceiling-recess-with-a-central-pendant.webp", alt: "Rectangular ceiling recess with a central pendant" },
  { id: 57, projectId: 1, src: "/projects/nanyuki-development/illuminated-ceiling-light-and-inset-border.webp", alt: "Illuminated ceiling light and inset border" },
  { id: 58, projectId: 1, src: "/projects/nanyuki-development/layered-ceiling-above-an-arched-doorway.webp", alt: "Layered ceiling above an arched doorway" },
  { id: 59, projectId: 1, src: "/projects/nanyuki-development/pendant-fixture-and-coloured-accent-lighting.webp", alt: "Pendant fixture and coloured accent lighting" },
  { id: 60, projectId: 1, src: "/projects/nanyuki-development/geometric-ceiling-recess-with-ring-pendant-lights.webp", alt: "Geometric ceiling recess with ring pendant lights" },
  { id: 61, projectId: 1, src: "/projects/nanyuki-development/long-rectangular-ceiling-detail-and-circular-light.webp", alt: "Long rectangular ceiling detail and circular light" },
  { id: 62, projectId: 1, src: "/projects/nanyuki-development/ceiling-channels-with-concealed-lighting.webp", alt: "Ceiling channels with concealed lighting" },
  { id: 63, projectId: 1, src: "/projects/nanyuki-development/wide-view-of-the-recessed-ceiling-and-spotlights.webp", alt: "Wide view of the recessed ceiling and spotlights" },
  { id: 64, projectId: 1, src: "/projects/nanyuki-development/pendant-light-framed-by-two-ceiling-borders.webp", alt: "Pendant light framed by two ceiling borders" },
  { id: 65, projectId: 1, src: "/projects/nanyuki-development/corner-view-of-the-layered-ceiling.webp", alt: "Corner view of the layered ceiling" },
  { id: 66, projectId: 1, src: "/projects/nanyuki-development/living-room-ceiling-with-downlights-and-pendant.webp", alt: "Living room ceiling with downlights and pendant" },
  { id: 67, projectId: 1, src: "/projects/nanyuki-development/warm-ceiling-lighting-beside-a-barred-window.webp", alt: "Warm ceiling lighting beside a barred window" },
  { id: 68, projectId: 1, src: "/projects/nanyuki-development/central-pendant-between-parallel-ceiling-channels.webp", alt: "Central pendant between parallel ceiling channels" },
  { id: 69, projectId: 4, src: "/projects/ruiru-home/timber-television-surround-with-illuminated-shelves.webp", alt: "Timber television surround with illuminated shelves" },
  { id: 70, projectId: 4, src: "/projects/ruiru-home/parquet-floor-and-built-in-shelving-in-the-living-room.webp", alt: "Parquet floor and built-in shelving in the living room" },
  { id: 71, projectId: 4, src: "/projects/ruiru-home/ruiru-living-room-with-parquet-flooring-and-glazed-doors.webp", alt: "Ruiru living room with parquet flooring and glazed doors" },
  { id: 72, projectId: 4, src: "/projects/ruiru-home/glazed-doors-beside-an-illuminated-stone-feature-wall.webp", alt: "Glazed doors beside an illuminated stone feature wall" },
  { id: 73, projectId: 4, src: "/projects/ruiru-home/recessed-stone-wall-panels-beside-an-arched-doorway.webp", alt: "Recessed stone wall panels beside an arched doorway" },
  { id: 74, projectId: 5, src: "/projects/juja-home/twin-washbasins-above-a-fitted-vanity.webp", alt: "Twin washbasins above a fitted vanity" },
  { id: 75, projectId: 5, src: "/projects/juja-home/fitted-wardrobes-with-drawers-and-open-shelving.webp", alt: "Fitted wardrobes with drawers and open shelving" },
  { id: 76, projectId: 5, src: "/projects/juja-home/polished-tiled-floor-facing-a-recessed-feature-wall.webp", alt: "Polished tiled floor facing a recessed feature wall" },
  { id: 77, projectId: 5, src: "/projects/juja-home/open-wardrobe-with-hanging-space-and-shelving.webp", alt: "Open wardrobe with hanging space and shelving" },
  { id: 78, projectId: 5, src: "/projects/juja-home/juja-kitchen-with-white-cabinets-and-a-patterned-splashback.webp", alt: "Juja kitchen with white cabinets and a patterned splashback" },
  { id: 79, projectId: 5, src: "/projects/juja-home/tall-cupboards-in-a-tiled-room.webp", alt: "Tall cupboards in a tiled room" },
  { id: 80, projectId: 5, src: "/projects/juja-home/glossy-floor-tiles-and-decorative-wall-niches.webp", alt: "Glossy floor tiles and decorative wall niches" },
  { id: 81, projectId: 5, src: "/projects/juja-home/finished-living-area-with-glazed-doors-and-recessed-lights.webp", alt: "Finished living area with glazed doors and recessed lights" },
];

export const specialisedWorks: (Photo & { category: string })[] = [
  { id: 18, category: "Kitchens", src: "/projects/specialised-services/light-kitchen-cabinets-beneath-a-window.webp", alt: "Light kitchen cabinets beneath a window" },
  { id: 19, category: "Ceilings", src: "/projects/specialised-services/linear-lighting-above-a-narrow-passage.webp", alt: "Linear lighting above a narrow passage" },
  { id: 20, category: "Cabinetry", src: "/projects/specialised-services/open-timber-display-shelves-beside-a-doorway.webp", alt: "Open timber display shelves beside a doorway" },
  { id: 21, category: "Kitchens", src: "/projects/specialised-services/corner-kitchen-with-dark-worktops-and-pendant-lighting.webp", alt: "Corner kitchen with dark worktops and pendant lighting" },
  { id: 22, category: "Kitchens", src: "/projects/specialised-services/illuminated-kitchen-cabinets-above-a-breakfast-counter.webp", alt: "Illuminated kitchen cabinets above a breakfast counter" },
  { id: 23, category: "Cabinetry", src: "/projects/specialised-services/wall-of-fitted-grey-wardrobes.webp", alt: "Wall of fitted grey wardrobes" },
  { id: 24, category: "Ceilings", src: "/projects/specialised-services/recessed-white-ceiling-with-black-lighting-tracks.webp", alt: "Recessed white ceiling with black lighting tracks" },
  { id: 25, category: "Ceilings", src: "/projects/specialised-services/illuminated-perimeter-ceiling-over-a-furnished-living-room.webp", alt: "Illuminated perimeter ceiling over a furnished living room" },
  { id: 26, category: "Kitchens", src: "/projects/specialised-services/pale-kitchen-cabinets-and-a-tiled-splashback.webp", alt: "Pale kitchen cabinets and a tiled splashback" },
  { id: 27, category: "Cabinetry", src: "/projects/specialised-services/wardrobe-and-open-shelving-beside-a-doorway.webp", alt: "Wardrobe and open shelving beside a doorway" },
  { id: 28, category: "Kitchens", src: "/projects/specialised-services/fitted-kitchen-units-beneath-two-windows.webp", alt: "Fitted kitchen units beneath two windows" },
  { id: 29, category: "Ceilings", src: "/projects/specialised-services/long-recessed-ceiling-channels-and-spotlights.webp", alt: "Long recessed ceiling channels and spotlights" },
  { id: 30, category: "Kitchens", src: "/projects/specialised-services/kitchen-worktop-and-built-in-oven-during-installation.webp", alt: "Kitchen worktop and built-in oven during installation" },
  { id: 31, category: "Ceilings", src: "/projects/specialised-services/pendant-light-below-a-recessed-ceiling-border.webp", alt: "Pendant light below a recessed ceiling border" },
  { id: 32, category: "Bathrooms", src: "/projects/specialised-services/washbasin-and-mirrors-against-patterned-bathroom-tiles.webp", alt: "Washbasin and mirrors against patterned bathroom tiles" },
  { id: 33, category: "Ceilings", src: "/projects/specialised-services/layered-ceiling-lights-above-glazed-patio-doors.webp", alt: "Layered ceiling lights above glazed patio doors" },
  { id: 34, category: "Staircases", src: "/projects/specialised-services/timber-staircase-with-matching-handrail.webp", alt: "Timber staircase with matching handrail" },
  { id: 35, category: "Kitchens", src: "/projects/specialised-services/dark-kitchen-worktops-beneath-grey-wall-cabinets.webp", alt: "Dark kitchen worktops beneath grey wall cabinets" },
  { id: 36, category: "Kitchens", src: "/projects/specialised-services/kitchen-cabinetry-and-reflective-splashback.webp", alt: "Kitchen cabinetry and reflective splashback" },
  { id: 37, category: "Kitchens", src: "/projects/specialised-services/wraparound-kitchen-cabinets-and-a-built-in-oven.webp", alt: "Wraparound kitchen cabinets and a built-in oven" },
  { id: 38, category: "Exteriors", src: "/projects/specialised-services/stone-clad-entrance-and-projecting-roofline.webp", alt: "Stone-clad entrance and projecting roofline" },
  { id: 39, category: "Cabinetry", src: "/projects/specialised-services/white-wardrobe-doors-and-black-handles.webp", alt: "White wardrobe doors and black handles" },
  { id: 40, category: "Cabinetry", src: "/projects/specialised-services/fitted-cupboards-surrounding-a-dressing-area.webp", alt: "Fitted cupboards surrounding a dressing area" },
  { id: 41, category: "Staircases", src: "/projects/specialised-services/decorative-metal-balustrade-beside-dark-stair-treads.webp", alt: "Decorative metal balustrade beside dark stair treads" },
  { id: 42, category: "Cabinetry", src: "/projects/specialised-services/white-bedroom-wardrobes-with-overhead-storage.webp", alt: "White bedroom wardrobes with overhead storage" },
  { id: 43, category: "Staircases", src: "/projects/specialised-services/patterned-metal-railing-above-a-stairwell.webp", alt: "Patterned metal railing above a stairwell" },
  { id: 44, category: "Staircases", src: "/projects/specialised-services/stair-landing-with-a-cut-out-metal-railing.webp", alt: "Stair landing with a cut-out metal railing" },
  { id: 45, category: "Cabinetry", src: "/projects/specialised-services/full-height-storage-units-beside-a-timber-door.webp", alt: "Full-height storage units beside a timber door" },
  { id: 46, category: "Ceilings", src: "/projects/specialised-services/curved-ceiling-detail-above-a-tiled-passage.webp", alt: "Curved ceiling detail above a tiled passage" },
  { id: 47, category: "Staircases", src: "/projects/specialised-services/leaf-pattern-metal-screen-along-a-landing.webp", alt: "Leaf-pattern metal screen along a landing" },
  { id: 48, category: "Cabinetry", src: "/projects/specialised-services/narrow-dressing-area-with-built-in-cupboards.webp", alt: "Narrow dressing area with built-in cupboards" },
  { id: 49, category: "Ceilings", src: "/projects/specialised-services/illuminated-decorative-ceiling-panels-in-a-hallway.webp", alt: "Illuminated decorative ceiling panels in a hallway" },
  { id: 50, category: "Staircases", src: "/projects/specialised-services/dark-metal-stair-railing-viewed-from-the-lower-floor.webp", alt: "Dark metal stair railing viewed from the lower floor" },
  { id: 51, category: "Exteriors", src: "/projects/specialised-services/paved-courtyard-with-contrasting-stone-borders.webp", alt: "Paved courtyard with contrasting stone borders" },
  { id: 52, category: "Exteriors", src: "/projects/specialised-services/stone-house-and-unfinished-entrance-steps.webp", alt: "Stone house and unfinished entrance steps" },
  { id: 53, category: "Cabinetry", src: "/projects/specialised-services/recessed-television-wall-with-a-fireplace-below.webp", alt: "Recessed television wall with a fireplace below" },
];

// Only card fields cross the client boundary. Gallery rows stay off the project cards.
export const projects = records.map(({ id, slug, title, location, sector, description, status, completedMonth, featured, coverPhotoId }) => {
  const cover = projectPhotos.find(photo => photo.projectId === id && photo.id === coverPhotoId);
  if (!cover) throw new Error(`Missing cover for ${slug}`);
  return { id, slug, title, location, sector, description, status, completedMonth, featured, cover };
});

export type ProjectSummary = (typeof projects)[number];
export const featuredProjects = projects.filter(project => project.featured);

export function getProjectBySlug(slug: string) {
  const project = projects.find(item => item.slug === slug);
  if (!project) return;
  const record = records.find(item => item.id === project.id)!;
  const photos = projectPhotos.filter(photo => photo.projectId === project.id && photo.id !== project.cover.id);
  return { ...project, county: record.county, services: record.services, photos };
}
