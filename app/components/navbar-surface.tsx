"use client";

import { useLayoutEffect, useRef, useState } from "react";

export default function NavbarSurface({ children, bannerId }: { children: React.ReactNode; bannerId?: string }) {
  const header = useRef<HTMLElement>(null);
  const [surface, setSurface] = useState<"clear" | "glass" | "frosted">("clear");

  useLayoutEffect(() => {
    const bar = header.current;
    if (!bar || !bannerId) return;

    const update = () => {
      // Project banners can mount after the route loading screen.
      const banner = document.getElementById(bannerId);
      if (!banner) return;
      const pastBanner = banner.getBoundingClientRect().bottom <= bar.getBoundingClientRect().bottom;
      setSurface(pastBanner ? "frosted" : window.scrollY > 0 ? "glass" : "clear");
    };

    update();
    const observer = new ResizeObserver(update);
    const banner = document.getElementById(bannerId);
    if (banner) observer.observe(banner);
    observer.observe(bar);
    window.addEventListener("scroll", update, { passive: true });
    return () => {
      observer.disconnect();
      window.removeEventListener("scroll", update);
    };
  }, [bannerId]);

  const appearance = {
    clear: "border-transparent bg-transparent text-white",
    glass: "border-white/20 bg-[rgba(8,15,17,0.2)] text-white shadow-[0_8px_28px_rgba(0,0,0,0.12)] backdrop-blur-[22px] backdrop-saturate-[1.6]",
    frosted: "border-primary/15 bg-white supports-backdrop-filter:bg-white/65 backdrop-blur-sm text-primary",
    white: "border-primary/15 bg-white text-primary",
  };

  return (
    <header
      ref={header}
      data-over-banner={!!bannerId && surface !== "frosted"}
      className={`sticky top-0 z-20 border-b [body:has(#page-error)_&]:mb-0 [body:has(#page-error)_&]:bg-white [body:has(#page-error)_&]:text-primary ${bannerId ? "-mb-[calc(4rem+1px)]" : ""} ${appearance[bannerId ? surface : "white"]}`}
    >
      {children}
    </header>
  );
}
