import type { Metadata } from "next";
import ActionLink from "../components/action-link";
import FaqSection from "../components/faq-section";
import PageBanner from "../components/page-banner";
import ProjectCta from "../components/project-cta";
import PhotoGallery from "./photo-gallery";
import { sectionHeading } from "../components/typography";
import { projects, specialisedWorks } from "./data";
import ProjectGallery from "./project-gallery";

const title = "Construction Projects & Interior Fit-Outs in Kenya | Footprint";
const description =
  "See Footprint’s bank fit-out in Rumuruti, church interior in Nakuru and residential fit-out in Ruiru, Kenya.";

export const metadata: Metadata = {
  title,
  description,
  openGraph: { title, description, type: "website", siteName: "Footprint", locale: "en_KE" },
  twitter: { card: "summary", title, description },
};

export default function Projects() {
  return (
    <main className="text-primary">
      <PageBanner
        id="projects-banner"
        image="/stone-house-construction-kenya.webp"
        imageAlt="Two masons laying stone blocks at a two-storey house under construction"
        heading="Our projects"
        highlight="in Kenya"
        edgeColor="bg-white"
        introduction="Browse our construction and interior fit-out projects by region, from private homes to banks and community spaces."
      >
        <ActionLink href="#gallery">View projects</ActionLink>
        <ActionLink href="/contact" variant="glass">Get in touch</ActionLink>
      </PageBanner>

      <ProjectGallery projects={projects} />
      <section aria-labelledby="specialised-heading" className="mt-14 bg-slate-50 py-14 lg:mt-20 lg:py-20">
        <div className="mx-auto w-[92%] max-w-6xl">
          <h2 id="specialised-heading" className={sectionHeading}>Specialised Subcontracted Services</h2>
          <p className="mt-4 max-w-2xl leading-7 text-neutral-700">
            Explore the parts of a build our team takes on for other contractors, from kitchen cabinets to staircase railings and ceiling finishes.
          </p>
          <PhotoGallery photos={specialisedWorks} />
        </div>
      </section>
      <div className="mx-auto w-[92%] max-w-6xl py-14 lg:py-20">
        <FaqSection />
      </div>
      <ProjectCta />
    </main>
  );
}
