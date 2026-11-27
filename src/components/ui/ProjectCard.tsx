import Image from "next/image";
import Link from "next/link";
import Badge from "@/components/ui/Badge";
import type { Project } from "@/lib/projects";

interface ProjectCardProps {
  project: Project;
}

function CardWrapper({
  project,
  children,
}: ProjectCardProps & { children: React.ReactNode }) {
  const isClickable = project.status === "live" && project.href !== null;

  if (!isClickable || !project.href) {
    return <div className="group block cursor-default">{children}</div>;
  }
  if (project.isExternal) {
    return (
      <a
        href={project.href}
        target="_blank"
        rel="noopener noreferrer"
        className="group block no-underline hover:no-underline"
      >
        {children}
      </a>
    );
  }
  return (
    <Link href={project.href} className="group block no-underline hover:no-underline">
      {children}
    </Link>
  );
}

export default function ProjectCard({ project }: ProjectCardProps) {
  const isClickable = project.status === "live" && project.href !== null;

  return (
    <CardWrapper project={project}>
      <div
        className="h-full rounded-sm border transition-shadow duration-200 group-hover:shadow-[0_0_0_1px_rgba(224,123,57,0.45)]"
        style={{
          background: "var(--surface)",
          borderColor: isClickable ? "rgba(224,123,57,0.3)" : "var(--border)",
        }}
      >
        {/* Thumbnail */}
        <div
          className="w-full h-40 rounded-t-sm overflow-hidden relative flex items-center justify-center"
          style={{ background: "var(--surface-2)" }}
        >
          {project.image ? (
            <Image
              src={project.image}
              alt={project.name}
              fill
              className="object-cover"
              style={{ objectPosition: project.imagePosition }}
              sizes="(max-width: 768px) 100vw, 33vw"
            />
          ) : (
            <span
              className="text-[11px] font-semibold uppercase tracking-widest"
              style={{ color: "var(--text-muted)", opacity: 0.4 }}
            >
              {project.name}
            </span>
          )}
        </div>

        {/* Card body */}
        <div className="px-5 pt-3 pb-4">
          <div className="flex items-start justify-between gap-2 mb-4">
            <h3
              className="text-[15px] font-semibold leading-snug transition-colors duration-150"
              style={{
                color: isClickable ? "var(--accent)" : "var(--text)",
              }}
            >
              {isClickable ? (
                <span>{project.name}</span>
              ) : (
                project.name
              )}
            </h3>
            <div className="flex items-center gap-1 shrink-0 mt-0.5">
              <Badge variant={project.kind ?? project.status} />
              {project.isBeta && (
                <span className="inline-block px-2 py-0.5 text-[10px] font-semibold uppercase tracking-widest rounded-sm bg-amber-950 text-amber-400 border border-amber-800">
                  Beta
                </span>
              )}
              {project.isAlpha && (
                <span className="inline-block px-2 py-0.5 text-[10px] font-semibold uppercase tracking-widest rounded-sm bg-amber-950 text-amber-400 border border-amber-800">
                  Alpha
                </span>
              )}
            </div>
          </div>

          <p
            className="text-[13px] leading-relaxed mb-5"
            style={{ color: "var(--text-muted)" }}
          >
            {project.description}
          </p>

          {/* Tags */}
          <div className="flex flex-wrap gap-1">
            {project.tags.map((tag) => (
              <span
                key={tag}
                className="text-[10px] font-semibold uppercase tracking-wider px-1.5 py-0.5 rounded-sm"
                style={{
                  background: "var(--surface-2)",
                  color: "var(--text-muted)",
                  border: "1px solid var(--border)",
                }}
              >
                {tag}
              </span>
            ))}
          </div>
        </div>
      </div>
    </CardWrapper>
  );
}
