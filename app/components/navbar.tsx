"use client";

import { useRef, useState } from "react";
import { Menu, X } from "lucide";
import Icon from "./lucide-icon";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import ActionLink from "./action-link";
import NavbarSurface from "./navbar-surface";
import { navigationLinks, whatsapp } from "./navigation-links";

const bannerIds: Record<string, string | undefined> = {
  "/": "home-banner",
  "/about": "about-banner",
  "/services": "services-banner",
  "/projects": "projects-banner",
  "/contact": "contact-banner",
  "/privacy": "privacy-banner",
};

export default function Navbar() {
  const pathname = usePathname();
  return (
    <NavbarSurface bannerId={pathname.startsWith("/projects/") ? "project-banner" : bannerIds[pathname]}>
      <Navigation key={pathname} pathname={pathname} />
    </NavbarSurface>
  );
}

function Navigation({ pathname }: { pathname: string }) {
  const [open, setOpen] = useState(false);
  const toggle = useRef<HTMLButtonElement>(null);

  return (
    <div
      className={open ? "max-lg:bg-white max-lg:text-primary" : ""}
      onKeyDown={(event) => {
        if (open && event.key === "Escape") {
          setOpen(false);
          toggle.current?.focus();
        }
      }}
      onBlur={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget)) setOpen(false);
      }}
    >
      <div className="relative mx-auto flex w-[92%] max-w-6xl items-center justify-between py-1">
        <Link href="/" onClick={() => setOpen(false)} className="inline-flex items-center">
          <Image
            src="/footprint-aristokraft-logo.webp"
            alt="Footprint Aristokraft Holdings Ltd — Home"
            width={546}
            height={354}
            loading="eager"
            unoptimized
            className={`h-14 w-auto [header[data-over-banner=true]_&]:brightness-0 [header[data-over-banner=true]_&]:invert [body:has(#page-error)_&]:filter-none ${open ? "max-lg:filter-none!" : ""}`}
          />
        </Link>
        <button
          ref={toggle}
          type="button"
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
          aria-controls="main-navigation"
          onClick={() => setOpen(!open)}
          className="grid size-11 cursor-pointer place-items-center rounded-full lg:hidden"
        >
          <Icon icon={open ? X : Menu} />
        </button>
        <nav
          id="main-navigation"
          aria-label="Main"
          className={`${open ? "flex" : "hidden"} flex-col font-medium max-lg:gap-3 max-lg:absolute max-lg:top-full max-lg:left-1/2 max-lg:h-[calc(100dvh-100%)] max-lg:w-screen max-lg:-translate-x-1/2 max-lg:overflow-y-auto max-lg:overscroll-contain max-lg:border-t max-lg:border-slate-200 max-lg:bg-white max-lg:px-[4vw] max-lg:py-3 max-lg:text-primary max-lg:shadow-lg lg:flex lg:flex-row lg:items-center lg:gap-6 xl:gap-8`}
        >
          {navigationLinks.map(([label, href]) => (
            <Link key={href} href={href} aria-current={pathname === href ? "page" : undefined}
              onClick={() => setOpen(false)}
              className="py-2.5 max-lg:text-2xl max-lg:font-bold tracking-wide decoration-secondary decoration-2 underline-offset-8 hover:underline focus-visible:underline aria-[current=page]:underline">
              {label}
            </Link>
          ))}
          <ActionLink href={pathname === "/contact" ? whatsapp : "/contact"} onClick={() => setOpen(false)} className="max-lg:my-2">
            {pathname === "/contact" ? "Chat on WhatsApp" : "Request a Quote"}
          </ActionLink>
        </nav>
      </div>
    </div>
  );
}
