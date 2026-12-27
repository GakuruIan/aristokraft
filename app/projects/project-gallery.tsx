"use client";

import { useState } from "react";
import ProjectCard from "../components/project-card";
import { sectionHeading } from "../components/typography";
import type { FeaturedProject } from "./data";

const regionKey = (name: string) => name.trim().replace(/\s+/g, " ").toLowerCase();

export default function ProjectGallery({ projects }: { projects: FeaturedProject[] }) {
  const [selected, setSelected] = useState("");
  const regions = new Map<string, string>();
  for (const { location } of projects) {
    const key = regionKey(location);
    if (key && !regions.has(key)) regions.set(key, location.trim());
  }
  const names = [...regions.keys()].sort((a, b) => a.localeCompare(b, "en"));
  const gallery = projects.filter(project => !selected || regionKey(project.location) === selected);

  return (
    <section id="gallery" aria-labelledby="gallery-heading" className="scroll-mt-16">
      <div className="mx-auto w-[92%] max-w-6xl pt-14 lg:pt-20">
        <h2 id="gallery-heading" className={sectionHeading}>Projects by region</h2>
        <div role="group" aria-label="Filter projects by region" className="mt-8 flex flex-wrap gap-2 border-b border-slate-200 pb-5">
          {["", ...names].map(key => (
            <button key={key} type="button" aria-pressed={selected === key} onClick={() => setSelected(key)}
              className="min-h-11 cursor-pointer rounded-full border border-primary/20 px-4 py-2 font-medium wrap-anywhere hover:border-primary focus-visible:outline-offset-2 aria-pressed:bg-primary aria-pressed:text-white">
              {regions.get(key) ?? "All"}
            </button>
          ))}
        </div>
        {gallery.length > 0 && (
          <div className="mt-6 grid gap-x-6 gap-y-9 sm:grid-cols-2 lg:grid-cols-3">
            {gallery.map((project) => (
              <ProjectCard key={project.id} project={project} />
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
