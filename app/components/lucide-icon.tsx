import { createElement } from "react";
import type { IconNode } from "lucide";

export default function Icon({ icon, size = 24 }: { icon: IconNode; size?: number }) {
  return createElement("svg", {
    width: size, height: size, viewBox: "0 0 24 24", fill: "none",
    stroke: "currentColor", strokeWidth: 2, strokeLinecap: "round",
    strokeLinejoin: "round", "aria-hidden": true,
  }, icon.map(([tag, attributes], key) => createElement(tag, { ...attributes, key })));
}
