import { cn } from "@/lib/utils";
import type { ProjectKind, ProjectStatus } from "@/lib/projects";

type BadgeVariant = ProjectStatus | ProjectKind;

interface BadgeProps {
  variant: BadgeVariant;
  className?: string;
}

const badgeConfig: Record<
  BadgeVariant,
  { label: string; className: string }
> = {
  live: {
    label: "Live",
    className:
      "bg-emerald-950 text-emerald-400 border border-emerald-800",
  },
  "coming-soon": {
    label: "Coming Soon",
    className:
      "bg-[#1f1a14] text-[#e07b39] border border-[#3d2e1a]",
  },
  wip: {
    label: "In Progress",
    className:
      "bg-[#1a1a22] text-[#8888cc] border border-[#2a2a3a]",
  },
  pitch: {
    label: "Pitch",
    className: "bg-amber-950 text-amber-300 border border-amber-800",
  },
  study: {
    label: "Study",
    className: "bg-cyan-950 text-cyan-300 border border-cyan-800",
  },
};

export default function Badge({ variant, className }: BadgeProps) {
  const { label, className: variantClass } = badgeConfig[variant];
  return (
    <span
      className={cn(
        "inline-block px-2 py-0.5 text-[10px] font-semibold uppercase tracking-widest rounded-sm",
        variantClass,
        className
      )}
    >
      {label}
    </span>
  );
}
