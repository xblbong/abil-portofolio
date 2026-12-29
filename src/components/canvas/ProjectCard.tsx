"use client";
import { useEffect, useState, type CSSProperties } from "react";
import { Project, ProjectType } from "@/src/types";
import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { useTheme } from "next-themes";
import { ArrowUpRight, Archive } from "lucide-react";

interface ProjectCardProps {
  project: Project;
  index?: number;
}

const categoryMeta: Record<ProjectType, { label: string; color: string }> = {
  web: { label: "Web Dev", color: "#a78bfa" },
  design: { label: "Design", color: "#f472b6" },
  photography: { label: "Photography", color: "#60a5fa" },
  video: { label: "Video", color: "#fb923c" },
};

export default function ProjectCard({ project, index = 0 }: ProjectCardProps) {
  const { label, color: accentColor } = categoryMeta[project.category];
  const cover = project.galleryImages[0];
  const isArchived = !project.liveUrl || project.liveStatus !== "live";
  const { resolvedTheme } = useTheme();
  const [mounted, setMounted] = useState(false);
  useEffect(() => { setMounted(true); }, []);
  const isDark = mounted ? resolvedTheme === "dark" : true;

  return (
    <Link href={`/projects/${project.slug}`} className="block h-full group/card">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: index * 0.08, ease: [0.25, 0.46, 0.45, 0.94] }}
        viewport={{ once: true, amount: 0.1, margin: "120px 0px 120px 0px" }}
        whileHover={{ y: -6 }}
        className="glass-surface glass-project-card group relative flex flex-col rounded-[1.75rem] overflow-hidden h-full transition-all duration-300"
        style={{ "--card-accent": accentColor } as CSSProperties}
      >
        {/* Image */}
        <div className="relative aspect-video overflow-hidden bg-[#0a0817]">
          {cover && (
            <Image
              src={cover.src}
              alt={project.title}
              fill
              loading="lazy"
              unoptimized={cover.src.endsWith(".svg")}
              sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
              className="object-cover transition-transform duration-700 group-hover:scale-105 opacity-80 group-hover:opacity-100"
            />
          )}
          {/* Gradient overlay always visible */}
          <div className="absolute inset-0 bg-gradient-to-t from-[#0f0c1e] via-transparent to-transparent" />

          {/* Hover action overlay */}
          <div className="absolute inset-0 flex items-center justify-center gap-3 opacity-0 group-hover:opacity-100 transition-all duration-300">
            <div
              className="absolute inset-0"
              style={{ background: `${accentColor}18` }}
            />
            <span
              className="relative z-10 flex items-center gap-1.5 px-4 py-2 rounded-full text-sm font-semibold text-white transition-all"
              style={{
                background: accentColor,
                boxShadow: `0 0 20px ${accentColor}60`,
              }}
            >
              View Case Study
              <ArrowUpRight size={13} />
            </span>
          </div>

          {/* Category badge */}
          <div className="absolute top-3 left-3">
            <span
              className="px-2.5 py-1 rounded-full text-[9px] font-bold tracking-widest uppercase"
              style={{
                background: `${accentColor}20`,
                border: `1px solid ${accentColor}40`,
                color: accentColor,
              }}
            >
              {label}
            </span>
          </div>

          {/* Archived / Case Study badge */}
          {isArchived && (
            <div className="absolute top-3 right-3">
              <span
                className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-[9px] font-bold tracking-widest uppercase backdrop-blur-md"
                style={{
                  background: "rgba(10,8,23,0.65)",
                  border: "1px solid rgba(255,255,255,0.14)",
                  color: "rgba(255,255,255,0.72)",
                }}
              >
                <Archive size={9} />
                Archived / Case Study
              </span>
            </div>
          )}
        </div>

        {/* Content */}
        <div className="flex flex-col flex-grow p-5">
          <h3
            className="text-base font-bold mb-1.5 leading-snug transition-opacity duration-200 group-hover:opacity-80 line-clamp-1"
            style={{ color: "var(--text-1)" }}
          >
            {project.title}
          </h3>
          <p
            className="text-[13px] leading-relaxed line-clamp-2 mb-4 flex-grow"
            style={{ color: "var(--text-2)" }}
          >
            {project.summary}
          </p>

          {/* Tech stack */}
          <div className="flex flex-wrap gap-1.5 pt-3" style={{ borderTop: "1px solid var(--border)" }}>
            {project.techStack.slice(0, 4).map((tech) => (
              <span
                key={tech}
                className="px-2 py-0.5 rounded-md text-[10px] font-medium tracking-wide"
                style={{
                  background: isDark ? "rgba(139,92,246,0.1)" : "rgba(139,92,246,0.08)",
                  border: isDark ? "1px solid rgba(167,139,250,0.18)" : "1px solid rgba(139,92,246,0.22)",
                  color: isDark ? "rgba(226,217,255,0.78)" : "#5b21b6",
                }}
              >
                {tech}
              </span>
            ))}
            {project.techStack.length > 4 && (
              <span className="px-2 py-0.5 rounded-md text-[10px]" style={{ color: "var(--text-3)" }}>
                +{project.techStack.length - 4}
              </span>
            )}
          </div>
        </div>
      </motion.div>
    </Link>
  );
}
