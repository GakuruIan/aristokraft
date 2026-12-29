import { Building2, CircleCheck, HardHat, MapPin, ClipboardList } from "lucide";
import Icon from "../../components/lucide-icon";
import { Suspense } from "react";
import Loading from "../../loading";
import type { Metadata } from "next";
import PageBanner from "../../components/page-banner";
import { notFound } from "next/navigation";
import ProjectCta from "../../components/project-cta";
import { sectionHeading } from "../../components/typography";
import PhotoGallery from "../photo-gallery";
import { getProjectBySlug, projects } from "../data";

type ProjectProps = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return projects.map(({ slug }) => ({ slug }));
}

async function getProject(params: ProjectProps["params"]) {
  const { slug } = await params;
  const project = getProjectBySlug(slug);
  if (!project) notFound();
  return project;
}

export async function generateMetadata({ params }: ProjectProps): Promise<Metadata> {
  const project = await getProject(params);
  const title = `${project.title} in ${project.location}, Kenya | Footprint`;
  return {
    title,
    description: project.description,
    openGraph: { title, description: project.description, type: "website", siteName: "Footprint", locale: "en_KE" },
  };
}

export default function ProjectPage(props: ProjectProps) {
  return (
    <Suspense fallback={<Loading />}>
      <ProjectDetails {...props} />
    </Suspense>
  );
}

async function ProjectDetails({ params }: ProjectProps) {
  const { title, location, description, sector, status, cover, photos, county, services, completedMonth } = await getProject(params);

  const completed = status === "completed";
  const details = [
    { label: "Location", icon: MapPin, value: `${location}, ${county} County` },
    { label: "Sector", icon: Building2, value: sector },
    { label: "Scope of work", icon: ClipboardList, value: services.join(", ") },
    {
      label: "Project status",
      icon: completed ? CircleCheck : HardHat,
      value: (
        <>
          {completed ? "Completed" : "Ongoing"}
          {completed && completedMonth && (
            <time dateTime={completedMonth} className="block text-sm font-normal text-neutral-600">
              {new Date(completedMonth + "-01").toLocaleDateString("en-KE", {
                month: "long", year: "numeric", timeZone: "UTC",
              })}
            </time>
          )}
        </>
      ),
    },
  ];

  return (
    <main className="text-primary">
      <PageBanner
        id="project-banner"
        image={cover.src}
        imageAlt={cover.alt}
        centerImage
        heading={title}
        highlight={`in ${location}`}
        introduction={description}
        edgeColor="bg-white"
      />
      <article className="mx-auto w-[92%] max-w-6xl py-14 lg:py-20">
        <dl aria-label="Project details" className="grid rounded-2xl border border-primary/10 bg-surface-soft px-5 sm:grid-cols-2 sm:gap-y-6 sm:px-0 sm:py-6 lg:grid-cols-[1.1fr_0.9fr_1.25fr_1fr] lg:py-8">
          {details.map(({ label, icon, value }) => (
            <div key={label} className="grid grid-cols-[auto_1fr] content-start gap-x-3 gap-y-1 border-primary/15 py-4 max-sm:not-last:border-b sm:px-5 sm:py-0 sm:even:border-l lg:not-first:border-l xl:px-7">
              <dt className="contents">
                <span className="row-span-2 grid size-10 place-items-center rounded-full bg-white text-primary">
                  <Icon icon={icon} size={20} />
                </span>
                <span className="text-sm text-neutral-600">{label}</span>
              </dt>
              <dd className="col-start-2 font-medium leading-6">{value}</dd>
            </div>
          ))}
        </dl>
        {photos.length > 0 && (
          <section id="project-gallery" aria-labelledby="photos-heading" className="mt-14 scroll-mt-24 lg:mt-20">
            <h2 id="photos-heading" className={sectionHeading}>Project gallery</h2>
            <PhotoGallery photos={photos} />
          </section>
        )}
      </article>
      <ProjectCta />
    </main>
  );
}
