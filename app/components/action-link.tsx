import { ArrowRight } from "lucide";
import Link from "next/link";
import Icon from "./lucide-icon";

type ActionLinkProps = {
  href: string;
  children: string;
  variant?: "yellow" | "glass" | "white";
  className?: string;
  onClick?: () => void;
};

const surfaces = {
  yellow: "bg-secondary text-primary hover:brightness-95",
  glass: "bg-white/15 text-white ring-1 ring-inset ring-white/35 backdrop-blur-md hover:bg-white/25",
  white: "bg-white text-primary hover:brightness-95",
};

export default function ActionLink({ href, children, variant = "yellow", className = "", onClick }: ActionLinkProps) {
  const circle = variant === "glass" ? "bg-secondary text-primary" : "bg-primary text-secondary";
  return (
    <Link href={href} onClick={onClick}
      className={`group inline-flex w-fit shrink-0 items-center gap-3 rounded-full p-1 pl-4 text-base font-medium whitespace-nowrap focus-visible:outline-offset-4 ${surfaces[variant]} ${className}`}>
      {children}
      <span className={`grid size-9 place-items-center rounded-full motion-safe:transition-transform group-hover:-rotate-45 ${circle}`}>
        <Icon icon={ArrowRight} size={18} />
      </span>
    </Link>
  );
}
