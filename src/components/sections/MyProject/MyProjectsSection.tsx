"use client";
import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Link from "next/link";
import { ArrowRight, ImageOff } from "lucide-react";
import { useTheme } from "next-themes";
import { featuredProjects, allProjects } from "@/src/data/projects";
import ProjectCard from "../../canvas/ProjectCard";
import { useRole, ROLE_PROJECT_TYPES, ROLE_LABELS, type RoleId } from "@/src/context/RoleContext";

const filterRoles: RoleId[] = ["frontend", "design", "photography", "video"];

export default function MyProjectsSection() {
  const { activeRole, setActiveRole } = useRole();
  const { resolvedTheme } = useTheme();
  const [mounted, setMounted] = useState(false);
  useEffect(() => { setMounted(true); }, []);
  const isDark = mounted ? resolvedTheme === "dark" : true;

  const allowedTypes = ROLE_PROJECT_TYPES[activeRole];
  const visibleProjects = featuredProjects.filter((p) => allowedTypes.includes(p.category));

  return (
    <section
      id="projects"
      className="scroll-mt-24 py-16 sm:py-24 relative overflow-clip"
    >
      {/* Background glow */}
      <div
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[500px] pointer-events-none"
        style={{
          background: "radial-gradient(ellipse, rgba(124,58,237,0.06) 0%, transparent 70%)",
        }}
      />

      <div className="relative w-full max-w-7xl mx-auto px-4 sm:px-6 md:px-10 lg:px-16">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-5 sm:gap-6 mb-10 sm:mb-14">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
            viewport={{ once: true }}
          >
            <p className="text-xs font-bold tracking-[0.3em] uppercase mb-3" style={{ color: "var(--purple-400)" }}>
              Featured Work
            </p>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-black tracking-tighter leading-none">
              <span style={{ color: "var(--text-1)" }}>Selected</span>{" "}
              <span
                className="text-transparent bg-clip-text"
                style={{ backgroundImage: isDark ? "linear-gradient(135deg, #a78bfa, #c4b5fd)" : "linear-gradient(135deg, #7c3aed, #a78bfa)" }}
              >
                Projects.
              </span>
            </h2>
            <p className="mt-3 text-sm max-w-md" style={{ color: "var(--text-2)" }}>
              A few things I&apos;m proud of {ROLE_LABELS[activeRole]} work, from real-world clients to personal experiments.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            viewport={{ once: true }}
          >
            <Link
              href="/projects"
              className="glass-control inline-flex items-center gap-2 px-5 py-2.5 rounded-full text-sm font-semibold group hover:-translate-y-0.5"
              style={{
                color: isDark ? "#f3f2ff" : "#4c1d95",
              }}
            >
              View All Work
              <ArrowRight size={14} className="transition-transform group-hover:translate-x-0.5" />
            </Link>
          </motion.div>
        </div>

        {/* Category filter pills synced with active role from #skills */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          viewport={{ once: true }}
          className="flex flex-wrap gap-2 mb-10"
        >
          {filterRoles.map((role) => {
            const active = activeRole === role;
            return (
              <button
                key={role}
                type="button"
                onClick={() => setActiveRole(role)}
                aria-pressed={active}
                className={`px-4 py-2 rounded-full text-xs sm:text-sm font-semibold tracking-wide glass-control ${
                  active ? "is-active" : ""
                }`}
                style={{
                  color: active
                    ? isDark ? "#e9d5ff" : "#5b21b6"
                    : isDark ? "rgba(255,255,255,0.62)" : "rgba(80,40,160,0.7)",
                }}
              >
                {ROLE_LABELS[role]}
              </button>
            );
          })}
        </motion.div>

        {/* Featured grid filtered by active role */}
        <AnimatePresence mode="wait">
          {visibleProjects.length > 0 ? (
            <motion.div
              key={`grid-${activeRole}`}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.3, ease: "easeOut" }}
              className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5"
            >
              {visibleProjects.map((project, idx) => (
                <ProjectCard key={project.id} project={project} index={idx} />
              ))}
            </motion.div>
          ) : (
            <motion.div
              key={`empty-${activeRole}`}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.3, ease: "easeOut" }}
              className="flex flex-col items-center justify-center text-center gap-3 py-16 px-6 rounded-[1.75rem]"
              style={{
                border: "1px dashed var(--border)",
                background: isDark ? "rgba(255,255,255,0.02)" : "rgba(255,255,255,0.5)",
              }}
            >
              <div
                className="w-12 h-12 rounded-2xl flex items-center justify-center"
                style={{
                  background: "rgba(139,92,246,0.12)",
                  border: "1px solid rgba(139,92,246,0.25)",
                }}
              >
                <ImageOff size={20} style={{ color: "var(--purple-400)" }} />
              </div>
              <p className="text-sm font-semibold" style={{ color: "var(--text-1)" }}>
                No {ROLE_LABELS[activeRole]} projects yet
              </p>
              <p className="text-xs max-w-sm leading-relaxed" style={{ color: "var(--text-3)" }}>
                This category is still being curated. Switch to another role on the skills card or browse all selected work.
              </p>
              <Link
                href="/projects"
                className="mt-2 inline-flex items-center gap-2 px-5 py-2.5 rounded-full text-sm font-semibold transition-all duration-300 hover:-translate-y-0.5"
                style={{
                  background: "rgba(139,92,246,0.12)",
                  border: "1px solid rgba(139,92,246,0.3)",
                  color: "var(--purple-400)",
                }}
              >
                Browse All Work
                <ArrowRight size={14} />
              </Link>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Bottom CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          viewport={{ once: true }}
          className="flex justify-center mt-12"
        >
          <Link
            href="/projects"
            className="flex items-center gap-2 text-sm font-medium transition-colors duration-200"
            style={{ color: "var(--text-3)" }}
            onMouseEnter={(e) => e.currentTarget.style.color = isDark ? "#c4b5fd" : "#7c3aed"}
            onMouseLeave={(e) => e.currentTarget.style.color = "var(--text-3)"}
          >
            See all {allProjects.length} projects
            <ArrowRight size={13} />
          </Link>
        </motion.div>
      </div>
    </section>
  );
}