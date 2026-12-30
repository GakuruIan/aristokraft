"use client";

import { useAnimationFrame, useInView, useReducedMotion } from "motion/react";
import { useEffect, useRef, useState, type ReactNode } from "react";

export default function TestimonialTrack({ children }: { children: ReactNode }) {
  const viewport = useRef<HTMLDivElement>(null);
  const [focused, setFocused] = useState(false);
  const [touching, setTouching] = useState(false);
  const resumeTimer = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);
  const [hovered, setHovered] = useState(false);
  const [overflow, setOverflow] = useState(false);
  const visible = useInView(viewport);
  const reduced = useReducedMotion();
  const loop = overflow && !reduced;

  useEffect(() => {
    const element = viewport.current!;
    const observer = new ResizeObserver(() => {
      const list = element.querySelector("ul")!;
      setOverflow(list.scrollWidth > element.clientWidth + parseFloat(getComputedStyle(list.firstElementChild!).paddingRight) + 1);
    });
    observer.observe(element);
    observer.observe(element.querySelector("ul")!);
    return () => {
      observer.disconnect();
      clearTimeout(resumeTimer.current);
    };
  }, []);

  return (
    <div ref={viewport} tabIndex={overflow ? 0 : undefined} role="group" aria-labelledby="testimonials-heading"
      className="@container mt-9 overflow-x-auto [scrollbar-width:none] focus-visible:outline-offset-4"
      onPointerEnter={event => setHovered(event.pointerType === "mouse")} onPointerLeave={() => setHovered(false)}
      onFocus={event => setFocused(event.currentTarget.matches(":focus-visible"))}
      onBlur={() => setFocused(false)}
      onTouchStart={() => {
        clearTimeout(resumeTimer.current);
        setTouching(true);
      }}
      onTouchEnd={() => {
        resumeTimer.current = setTimeout(() => setTouching(false), 3000);
      }}
      onTouchCancel={() => setTouching(false)}
    >
      <div className="flex w-max">
        <ul className="flex shrink-0">{children}</ul>
        {loop && <ul aria-hidden="true" className="flex shrink-0">{children}</ul>}
      </div>
      {loop && visible && !focused && !touching && !hovered && <AutoScroll viewport={viewport} />}
    </div>
  );
}

function AutoScroll({ viewport }: { viewport: React.RefObject<HTMLDivElement | null> }) {
  const fraction = useRef(0);
  useAnimationFrame((_, delta) => {
    const element = viewport.current;
    if (!element) return;
    const distance = fraction.current + Math.min(delta, 64) * 0.028;
    fraction.current = distance % 1;
    const cycle = element.scrollWidth / 2;
    element.scrollTo({ left: (element.scrollLeft + Math.floor(distance)) % cycle });
  });
  return null;
}
