import { ArrowUpRight, MapPin } from "lucide";
import Image from "next/image";
import Link from "next/link";
import Icon from "./lucide-icon";
import type { FeaturedProject } from "../projects/data";

type ProjectCardProps = {
  project: FeaturedProject;
  fetchPriority?: "low" | "auto";
};

export default function ProjectCard({ project, fetchPriority }: ProjectCardProps) {
  const { id, featured, location, sector, description, status } = project;
  const completed = status === "completed";
  const year = completed && "completed" in featured ? featured.completed.slice(-4) : null;

  return (
    <Link href={`/projects/${id}`} className="group flex min-w-0 flex-col overflow-hidden rounded-xl border border-slate-200 wrap-anywhere focus-visible:outline-offset-4">
      <div className="relative aspect-4/3 overflow-hidden">
        <Image src={featured.image} alt={featured.alt} fill fetchPriority={fetchPriority}
          sizes="(min-width: 1280px) 368px, (min-width: 1024px) 30vw, (min-width: 640px) 45vw, 92vw"
          className="object-cover motion-safe:transition-transform motion-safe:duration-300 motion-safe:group-hover:scale-105" />
        <span className={`absolute top-3 right-3 rounded-full px-3 py-1 text-sm font-medium ${completed ? "bg-emerald-100 text-emerald-900" : "bg-secondary text-primary"}`}>
          {completed ? "Completed" : "Ongoing"}
        </span>
      </div>
      <div className="mx-4 mt-4 flex justify-between text-sm text-slate-500">
        <span>{sector}</span>
        {year && <time dateTime={year}>{year}</time>}
      </div>
      <div className="mx-4 mt-2 flex items-baseline justify-between gap-3">
        <h3 className="text-base leading-tight font-medium text-black underline-offset-4 group-hover:underline group-focus-visible:underline">{featured.title}</h3>
        <p className="flex max-w-[45%] shrink-0 items-center gap-1 text-right text-sm text-gray-500 [&_svg]:shrink-0">
          <Icon icon={MapPin} size={16} />
          <span>{location}</span>
        </p>
      </div>
      <p className="mx-4 mt-2 line-clamp-2 leading-6 text-neutral-700">{description}</p>
      <span className="mt-auto inline-flex items-center gap-1.5 p-4 font-medium text-primary">
        View project
        <Icon icon={ArrowUpRight} size={18} />
      </span>
    </Link>
  );
}
