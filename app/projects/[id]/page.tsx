import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft } from "lucide";
import Icon from "../../components/lucide-icon";
import ProjectCta from "../../components/project-cta";
import { sectionHeading } from "../../components/typography";
import { projects } from "../data";

type ProjectProps = { params: Promise<{ id: string }> };

export function generateStaticParams() {
  return projects.map(({ id }) => ({ id }));
}

async function getProject(params: ProjectProps["params"]) {
  const { id } = await params;
  const project = projects.find(item => item.id === id);
  if (!project) notFound();

  const featured = "featured" in project ? project.featured : undefined;
  return {
    title: "title" in project ? project.title : project.featured.title,
    location: project.location,
    sector: project.sector,
    scope: featured?.scope ?? project.description,
    status: project.status === "ongoing" ? "Ongoing" : "Completed",
    featured,
  };
}

export async function generateMetadata({ params }: ProjectProps): Promise<Metadata> {
  const project = await getProject(params);
  const title = `${project.title} in ${project.location}, Kenya | AristoKraft`;
  return {
    title,
    description: project.scope,
    openGraph: { title, description: project.scope, type: "website", siteName: "AristoKraft", locale: "en_KE" },
  };
}

export default async function ProjectDetails({ params }: ProjectProps) {
  const { title, location, scope, sector, status, featured } = await getProject(params);

  return (
    <main className="text-primary">
      <article className="mx-auto w-[92%] max-w-6xl pt-6 pb-14 lg:pt-10 lg:pb-20">
        <Link href="/projects#gallery" className="inline-flex min-h-11 items-center gap-2 font-medium underline-offset-4 hover:underline">
          <Icon icon={ArrowLeft} size={18} /> All projects
        </Link>
        <div className={featured ? "mt-7 grid items-center gap-9 lg:grid-cols-[4fr_5fr] lg:gap-16" : "mt-7 max-w-2xl"}>
          <div>
            <h1 className={sectionHeading}>{title} in {location}</h1>
            <p className="mt-5 leading-7 text-neutral-700">{scope}</p>
            <dl className="mt-8 divide-y divide-slate-200 border-y border-slate-200">
              {[
                ["Location", location],
                ["Sector", sector],
                ["Status", status],
                ...(featured ? [["Completion date", featured.completed]] : []),
              ].map(([label, value]) => (
                <div key={label} className="flex flex-wrap justify-between gap-2 py-4">
                  <dt className="text-neutral-700">{label}</dt>
                  <dd className="font-medium">{value}</dd>
                </div>
              ))}
            </dl>
          </div>
          {featured && (
            <Image src={featured.image} alt={featured.alt} width={featured.width} height={featured.height}
              preload sizes="(min-width: 1280px) 605px, (min-width: 1024px) 48vw, 92vw"
              className="mx-auto h-auto max-h-[65dvh] w-auto max-w-full rounded-xl object-contain" />
          )}
        </div>
      </article>
      <ProjectCta />
    </main>
  );
}
