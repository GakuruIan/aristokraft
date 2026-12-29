"use client";

import { useLayoutEffect, useState } from "react";
import { animate, motion, useMotionValue, useReducedMotion, useTransform, type MotionValue } from "motion/react";

const digits = [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 0];

function Dial({ progress, place }: { progress: MotionValue<number>; place: number }) {
  const width = useTransform(progress, [place - 1, place], ["0ch", "1ch"]);
  const y = useTransform(progress, (value) => {
    const whole = Math.floor(value);
    // The tens wheel ends on its trailing zero at 100, not its blank first row.
    const digit = place === 1 ? whole % 10 : Math.floor(whole / place);
    if (place > 1 && value < place) return `${Math.min(0, place - 1 - value)}em`;
    // Carry the next wheel only as the lower digits roll over from nine.
    const fraction = whole % place === place - 1 ? value - whole : 0;
    return `-${digit + Math.max(0, (fraction - 0.35) / 0.65)}em`;
  });

  return (
    <motion.span className="block h-[1em] overflow-hidden" style={{ width: place === 1 ? "1ch" : width }}>
      <motion.span className="block" style={{ y }}>
        {digits.map((digit, index) => (
          <span key={index} className="block h-[1em]">{index === 0 && place > 1 ? null : digit}</span>
        ))}
      </motion.span>
    </motion.span>
  );
}

function Letter({ progress, index, letter }: {
  progress: MotionValue<number>;
  index: number;
  letter: string;
}) {
  const start = index * 8;
  const y = useTransform(progress, [start, start + 20], ["105%", "0%"], { ease: (t) => 1 - (1 - t) ** 3 });
  return <motion.span style={{ y }}>{letter}</motion.span>;
}

export default function LoadingCounter() {
  const progress = useMotionValue(0);
  const y = useMotionValue("0%");
  const scaleX = useTransform(progress, [0, 100], [0, 1]);
  const percentage = useTransform(progress, (value) => Math.floor(value));
  const reduceMotion = useReducedMotion();
  const [visible, setVisible] = useState(true);

  useLayoutEffect(() => {
    // The root layout mounts once per document, even on a pre-rendered route.
    let opening = !reduceMotion;
    let pending: boolean | undefined;
    // Streamed fallbacks can disappear before React hydrates them.
    // Watch the marker from the persistent layout so the final roll can finish.
    function sync() {
      const marker = document.getElementById("route-pending");
      const loading = opening || (!!marker && !marker.closest("[hidden]"));
      if (pending === loading) return;
      pending = loading;
      progress.stop();
      y.stop();

      if (loading) {
        y.set("0%");
        progress.set(0);
        setVisible(true);
        // Next.js exposes readiness, not a byte count. Reserve 100% for completion.
        if (reduceMotion) {
          animate(progress, 96, { duration: 6, ease: "easeOut" });
        } else {
          animate(progress, opening ? [0, 9, 10, 60, 90, 96] : [0, 9, 10, 64, 88, 96], {
            duration: 6,
            times: opening ? [0, 0.04, 0.06, 0.16, 0.25, 1] : [0, 0.05, 0.07, 0.32, 0.64, 1],
            ease: "linear",
          });
        }
      } else if (reduceMotion || progress.get() === 0) {
        setVisible(false);
      } else {
        animate(progress, 100, {
          duration: 0.28,
          ease: "easeOut",
          onComplete: () => {
            animate(y, "-100%", {
              delay: 0.1,
              duration: 0.55,
              ease: [0.76, 0, 0.24, 1],
              onComplete: () => setVisible(false),
            });
          },
        });
      }
    }

    // Keep the first count visible on fast loads. A pending route can extend it.
    const intro = window.setTimeout(() => {
      opening = false;
      sync();
    }, 1500);
    const observer = new MutationObserver(sync);
    observer.observe(document.body, { childList: true, subtree: true });
    sync();
    return () => {
      window.clearTimeout(intro);
      observer.disconnect();
      progress.stop();
      y.stop();
    };
  }, [progress, y, reduceMotion]);

  if (!visible) return null;

  return (
    <motion.div
      id="page-loading"
      role="status"
      aria-label="Loading"
      style={{ y }}
      className="loading-screen [@media(scripting:none)]:hidden fixed inset-0 z-[100] grid h-screen place-items-center bg-white font-heading text-primary supports-[height:100dvh]:h-dvh"
    >
      <div aria-hidden="true" className="flex overflow-hidden pr-[0.06em] text-[min(12vw,15svh,7rem)] leading-tight font-bold tracking-[-0.06em] motion-reduce:hidden">
        {Array.from("AristoKraft", (letter, index) => (
          <Letter key={index} letter={letter} index={index} progress={progress} />
        ))}
      </div>
      <div aria-hidden="true" className="absolute bottom-[max(10%,env(safe-area-inset-bottom))] flex w-[clamp(8rem,12vw,13rem)] flex-col items-center gap-3 motion-reduce:hidden">
        <div className="flex items-center text-[clamp(1.75rem,3vw,3rem)] leading-none font-semibold tabular-nums">
          <Dial progress={progress} place={100} />
          <Dial progress={progress} place={10} />
          <Dial progress={progress} place={1} />
          <span className="ml-1 text-[0.8em]">%</span>
        </div>
        <div className="h-1 w-full overflow-hidden rounded-full bg-primary/10">
          <motion.div className="h-full origin-left rounded-full bg-primary" style={{ scaleX }} />
        </div>
      </div>
      <span aria-hidden="true" className="text-3xl font-semibold tabular-nums motion-safe:hidden">
        <motion.span>{percentage}</motion.span>%
      </span>
    </motion.div>
  );
}
