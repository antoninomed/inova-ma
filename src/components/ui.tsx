import {
  ArrowDown,
  ArrowRight,
  ArrowUpRight,
  BookOpen,
  BrainCircuit,
  FileText,
  GraduationCap,
  Lightbulb,
  University,
  UsersRound,
} from "lucide-react";
import type { ReactNode } from "react";
import Link from "next/link";

const icons = {
  education: BookOpen,
  ai: BrainCircuit,
  university: University,
  social: UsersRound,
  startup: Lightbulb,
  document: FileText,
  graduation: GraduationCap,
};

export function Icon({
  name,
  className,
}: {
  name: string;
  className?: string;
}) {
  const Component = icons[name as keyof typeof icons] ?? ArrowUpRight;
  return (
    <Component
      aria-hidden="true"
      className={className}
      size={23}
      strokeWidth={1.5}
    />
  );
}

export function Arrow({
  diagonal = false,
  down = false,
}: {
  diagonal?: boolean;
  down?: boolean;
}) {
  const Component = down ? ArrowDown : diagonal ? ArrowUpRight : ArrowRight;
  return <Component aria-hidden="true" size={19} strokeWidth={1.7} />;
}

export function SectionLabel({
  children,
  number,
  light = false,
}: {
  children: ReactNode;
  number?: string;
  light?: boolean;
}) {
  return (
    <p className={`section-label${light ? " section-label-light" : ""}`}>
      <span className="label-line" />
      {number && <span className="label-number">{number}</span>}
      {children}
    </p>
  );
}

export function TextLink({
  href,
  children,
  diagonal = false,
}: {
  href: string;
  children: ReactNode;
  diagonal?: boolean;
}) {
  return (
    <Link className="text-link" href={href}>
      {children}
      <Arrow diagonal={diagonal} />
    </Link>
  );
}
