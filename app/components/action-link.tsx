import { ArrowRight, type IconNode } from "lucide";
import Link from "next/link";
import Icon from "./lucide-icon";

type ActionProps = {
  children: string;
  variant?: "yellow" | "glass" | "white" | "outline";
  className?: string;
  icon?: IconNode;
};

const surfaces = {
  yellow: "bg-secondary text-primary hover:brightness-95",
  glass: "bg-white/15 text-white ring-1 ring-inset ring-white/35 backdrop-blur-md hover:bg-white/25",
  white: "bg-white text-primary hover:brightness-95",
  outline: "bg-white text-primary ring-1 ring-inset ring-primary/30 hover:ring-primary",
};

function actionProps({ children, variant = "yellow", className = "", icon = ArrowRight }: ActionProps) {
  const circle = variant === "glass" ? "bg-secondary text-primary" : "bg-primary text-secondary";
  return {
    className: `group inline-flex w-fit shrink-0 cursor-pointer items-center gap-3 rounded-full p-1 pl-4 text-base font-medium whitespace-nowrap focus-visible:outline-offset-4 ${surfaces[variant]} ${className}`,
    children: (
      <>
        {children}
        <span className={`grid size-9 place-items-center rounded-full motion-safe:transition-transform group-hover:-rotate-45 ${circle}`}>
          <Icon icon={icon} size={18} />
        </span>
      </>
    ),
  };
}

export default function ActionLink({ href, onClick, ...props }: ActionProps & { href: string; onClick?: () => void }) {
  return <Link href={href} onClick={onClick} {...actionProps(props)} />;
}

export function ActionButton({ onClick, ...props }: ActionProps & { onClick: () => void }) {
  return <button type="button" onClick={onClick} {...actionProps(props)} />;
}
