"use client";

import { ChevronDown } from "lucide";
import { useEffect, useRef, useState } from "react";
import Icon from "../components/lucide-icon";

type Section = { id: string; title: string };

export default function PolicyNavigation({ sections }: { sections: Section[] }) {
  const [active, setActive] = useState(0);
  const [open, setOpen] = useState(false);
  const toggle = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const targets = sections.map(({ id }) => document.getElementById(id));
    function update() {
      const readingLine = Math.max(150, window.innerHeight * 0.24);
      let current = 0;
      targets.forEach((target, index) => {
        if (target && target.getBoundingClientRect().top <= readingLine) current = index;
      });
      if (window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 1) {
        current = sections.length - 1;
      }
      setActive(current);
    }
    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, [sections]);

  return (
    <nav aria-label="On this page"
      className="sticky top-16 z-10 bg-white max-lg:border-b max-lg:border-primary/15 lg:top-28"
      onKeyDown={event => {
        if (event.key === "Escape" && open) {
          setOpen(false);
          toggle.current?.focus();
        }
      }}
      onBlur={event => {
        if (!event.currentTarget.contains(event.relatedTarget)) setOpen(false);
      }}
    >
      <h2 className="mb-5 hidden text-xl font-medium lg:block">On this page</h2>
      <button type="button" ref={toggle} aria-expanded={open} aria-controls="policy-links"
        onClick={() => setOpen(!open)}
        className="flex min-h-16 w-full cursor-pointer items-center justify-between gap-3 text-left font-medium lg:hidden">
        <span className="border-l-4 border-secondary pl-3">{sections[active].title}</span>
        <span className={open ? "rotate-180" : ""}><Icon icon={ChevronDown} size={20} /></span>
      </button>
      <ul id="policy-links" className={`max-h-[calc(100dvh-10rem)] overflow-y-auto max-lg:absolute max-lg:inset-x-0 max-lg:top-full max-lg:bg-white max-lg:pb-3 max-lg:shadow-lg ${open ? "" : "max-lg:hidden"}`}>
        {sections.map(({ id, title }, index) => (
          <li key={id}>
            <a href={`#${id}`} aria-current={active === index ? "location" : undefined}
              onClick={() => setOpen(false)}
              className="block border-l-4 border-primary/10 px-4 py-3 text-neutral-600 hover:bg-surface-soft focus-visible:outline-offset-[-2px] aria-[current=location]:border-secondary aria-[current=location]:bg-surface-soft aria-[current=location]:font-semibold aria-[current=location]:text-primary">
              {title}
            </a>
          </li>
        ))}
      </ul>
    </nav>
  );
}
