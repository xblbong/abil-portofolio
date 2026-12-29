import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  ArrowLeft,
  Archive,
  ChevronLeft,
  ChevronRight,
  Code2,
  ExternalLink,
  Github,
} from "lucide-react";
import Navbar from "@/src/components/layout/NavbarComponents";
import Footer from "@/src/components/layout/Footer";
import ProjectGallery from "@/src/components/project/ProjectGallery";
import { allProjects, getAdjacentProjects, getProjectBySlug } from "@/src/data/projects";
import type { ProjectType } from "@/src/types";

const categoryMeta: Record<ProjectType, { label: string; color: string }> = {
  web: { label: "Web Dev", color: "#a78bfa" },
  design: { label: "Design", color: "#f472b6" },
  photography: { label: "Photography", color: "#60a5fa" },
  video: { label: "Video", color: "#fb923c" },
};

const techIconSlugs: Record<string, string> = {
  "Next.js": "nextdotjs",
  TypeScript: "typescript",
  "Tailwind CSS": "tailwindcss",
  Laravel: "laravel",
  PHP: "php",
  MySQL: "mysql",
  WordPress: "wordpress",
  Figma: "figma",
  Canva: "canva",
  Photoshop: "adobephotoshop",
  Illustrator: "adobeillustrator",
  Lightroom: "adobelightroom",
  Git: "git",
  GitHub: "github",
  GitLab: "gitlab",
};

const focusRing =
  "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-purple-400/70 focus-visible:ring-offset-2 focus-visible:ring-offset-[#05030c]";

export function generateStaticParams() {
  return allProjects.map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const project = getProjectBySlug(slug);
  if (!project) return { title: "Project Not Found | Sabilah Mudrikah" };
  return {
    title: `${project.title} | Sabilah Mudrikah`,
    description: project.summary,
  };
}

export default async function ProjectDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const project = getProjectBySlug(slug);
  if (!project) notFound();

  const { prev, next } = getAdjacentProjects(slug);
  const { label, color } = categoryMeta[project.category];
  const isArchived = !project.liveUrl || project.liveStatus !== "live";

  const metadata = [
    { label: "Client / Origin", value: project.clientOrOrg },
    { label: "Role", value: project.role },
    { label: "Timeline", value: project.year },
    { label: "Category", value: label },
  ];

  return (
    <div className="min-h-screen themed-page">
      <Navbar />

      <main className="relative pt-28 sm:pt-32 pb-20 sm:pb-24 px-4 sm:px-6 md:px-10 lg:px-16 max-w-7xl mx-auto">
        {/* Ambient glow */}
        <div
          className="absolute -top-10 left-1/2 -translate-x-1/2 w-[600px] h-[360px] pointer-events-none"
          style={{
            background: `radial-gradient(ellipse at top, ${color}16 0%, transparent 70%)`,
          }}
        />

        <Link
          href="/projects"
          className="glass-control relative inline-flex items-center gap-2 px-4 py-2.5 rounded-full text-sm font-medium mb-8 group"
          style={{ color: "var(--text-2)" }}
        >
          <ArrowLeft size={15} className="transition-transform group-hover:-translate-x-1" />
          All Projects
        </Link>

        <div className="relative grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 xl:gap-14 items-start">
          {/* LEFT: Visual + unified sticky info card */}
          <div className="lg:col-span-5 lg:sticky lg:top-24 space-y-4">
            <ProjectGallery images={project.galleryImages} title={project.title} />

            <div className="glass-surface rounded-2xl p-4 sm:p-5">
              {/* Context / action row */}
              <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
                <p
                  className="text-xs leading-relaxed line-clamp-2 flex-1"
                  style={{ color: "var(--text-2)" }}
                >
                  {project.summary}
                </p>
                {project.repoUrl ? (
                  <a
                    href={project.repoUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`inline-flex shrink-0 items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-semibold text-white/90 border border-purple-400/40 bg-white/[0.06] hover:border-purple-400 hover:bg-purple-500/20 transition-all duration-200 hover:-translate-y-0.5 ${focusRing}`}
                  >
                    <Github size={13} />
                    Case Notes
                  </a>
                ) : isArchived ? (
                  <span
                    className="inline-flex shrink-0 items-center gap-1.5 px-3 py-1.5 rounded-xl text-[11px] font-medium self-start"
                    style={{
                      background: "rgba(255,255,255,0.04)",
                      border: "1px solid var(--border)",
                      color: "var(--text-2)",
                    }}
                  >
                    <Archive size={11} />
                    Archived case study
                  </span>
                ) : null}
              </div>

              <div className="my-4 h-px" style={{ background: "var(--border)" }} />

              {/* Metadata compact 2x2 grid */}
              <div className="grid grid-cols-2 gap-x-4 gap-y-3.5">
                {metadata.map((item) => (
                  <div key={item.label} className="min-w-0">
                    <p className="text-[11px] mb-0.5" style={{ color: "var(--text-3)" }}>
                      {item.label}
                    </p>
                    <p
                      className="text-xs sm:text-[13px] font-semibold leading-snug"
                      style={{ color: "var(--text-1)" }}
                    >
                      {item.value}
                    </p>
                  </div>
                ))}
              </div>

              <div className="my-4 h-px" style={{ background: "var(--border)" }} />

              {/* Prev / Next buttons */}
              <nav className="grid grid-cols-2 gap-2.5" aria-label="Project navigation">
                {prev ? (
                  <Link
                    href={`/projects/${prev.slug}`}
                    className={`glass-control group flex flex-col gap-1 p-3 sm:p-3.5 rounded-xl hover:-translate-y-0.5 ${focusRing}`}
                  >
                    <span className="inline-flex items-center gap-1.5 text-[11px] font-semibold text-purple-300">
                      <ChevronLeft size={13} className="transition-transform group-hover:-translate-x-0.5" />
                      Previous
                    </span>
                    <span className="text-xs font-semibold leading-snug line-clamp-2 text-left" style={{ color: "var(--text-1)" }}>
                      {prev.title}
                    </span>
                  </Link>
                ) : (
                  <span />
                )}
                {next ? (
                  <Link
                    href={`/projects/${next.slug}`}
                    className={`glass-control group flex flex-col gap-1 p-3 sm:p-3.5 rounded-xl text-right items-end hover:-translate-y-0.5 ${focusRing}`}
                  >
                    <span className="inline-flex items-center gap-1.5 text-[11px] font-semibold text-purple-300">
                      Next
                      <ChevronRight size={13} className="transition-transform group-hover:translate-x-0.5" />
                    </span>
                    <span className="text-xs font-semibold leading-snug line-clamp-2" style={{ color: "var(--text-1)" }}>
                      {next.title}
                    </span>
                  </Link>
                ) : (
                  <span />
                )}
              </nav>
            </div>
          </div>

          {/* RIGHT: Narrative + bottom CTA */}
          <div className="lg:col-span-7 space-y-8">
            <div>
              <div className="flex flex-wrap items-center gap-2 mb-4">
                <span
                  className="px-3 py-1 rounded-full text-[10px] font-bold tracking-[0.2em] uppercase"
                  style={{
                    background: `${color}1a`,
                    border: `1px solid ${color}40`,
                    color,
                  }}
                >
                  {label}
                </span>
                {isArchived && (
                  <span
                    className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[10px] font-bold tracking-[0.2em] uppercase"
                    style={{
                      background: "rgba(255,255,255,0.04)",
                      border: "1px solid var(--border)",
                      color: "var(--text-2)",
                    }}
                  >
                    <Archive size={10} />
                    Archived / Case Study
                  </span>
                )}
              </div>

              <h1
                className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-black tracking-tighter leading-[1.05] break-words"
                style={{ color: "var(--text-1)" }}
              >
                {project.title}
              </h1>
              <p className="mt-3 text-sm md:text-base leading-relaxed max-w-2xl" style={{ color: "var(--text-2)" }}>
                {project.summary}
              </p>
            </div>

            <section>
              <h2 className="text-base font-bold tracking-tight mb-3" style={{ color: "var(--text-1)" }}>
                Overview
              </h2>
              <p className="text-sm leading-relaxed max-w-2xl" style={{ color: "var(--text-2)" }}>
                {project.overview}
              </p>
            </section>

            <section>
              <h2 className="text-base font-bold tracking-tight mb-3" style={{ color: "var(--text-1)" }}>
                Tech Stack
              </h2>
              <div className="flex flex-wrap gap-2">
                {project.techStack.map((tech) => {
                  const iconSlug = techIconSlugs[tech];
                  return (
                    <span
                      key={tech}
                      className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full text-xs font-medium"
                      style={{
                        background: "rgba(139,92,246,0.08)",
                        border: "1px solid rgba(139,92,246,0.22)",
                        color: "var(--text-1)",
                      }}
                    >
                      {iconSlug ? (
                        <img
                          src={`https://cdn.simpleicons.org/${iconSlug}/a78bfa`}
                          alt=""
                          width={14}
                          height={14}
                          loading="lazy"
                          decoding="async"
                          aria-hidden
                        />
                      ) : (
                        <Code2 size={13} style={{ color: "var(--purple-400)" }} aria-hidden />
                      )}
                      {tech}
                    </span>
                  );
                })}
              </div>
            </section>

            <section>
              <h2 className="text-base font-bold tracking-tight mb-3" style={{ color: "var(--text-1)" }}>
                Key Challenges
              </h2>
              <ul className="space-y-3 max-w-2xl">
                {project.challenges.map((challenge) => (
                  <li key={challenge} className="text-sm leading-relaxed" style={{ color: "var(--text-2)" }}>
                    {challenge}
                  </li>
                ))}
              </ul>
            </section>

            <section>
              <h2 className="text-base font-bold tracking-tight mb-3" style={{ color: "var(--text-1)" }}>
                Solution
              </h2>
              <p className="text-sm leading-relaxed max-w-2xl" style={{ color: "var(--text-2)" }}>
                {project.solution}
              </p>
            </section>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <section className="glass-surface p-5 rounded-2xl">
                <h2 className="text-base font-bold tracking-tight mb-3" style={{ color: "var(--text-1)" }}>
                  Deliverables
                </h2>
                <ul className="space-y-2.5">
                  {project.deliverables.map((item) => (
                    <li key={item} className="text-xs leading-relaxed" style={{ color: "var(--text-2)" }}>
                      {item}
                    </li>
                  ))}
                </ul>
              </section>
              <section className="glass-surface p-5 rounded-2xl">
                <h2 className="text-base font-bold tracking-tight mb-3" style={{ color: "var(--text-1)" }}>
                  Outcomes
                </h2>
                <ul className="space-y-2.5">
                  {project.outcomes.map((item) => (
                    <li key={item} className="text-xs leading-relaxed" style={{ color: "var(--text-2)" }}>
                      {item}
                    </li>
                  ))}
                </ul>
              </section>
            </div>

            {/* Bottom CTA */}
            <div className="flex flex-wrap gap-3 pt-2">
              {project.liveUrl && !isArchived ? (
                <a
                  href={project.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`inline-flex items-center justify-center w-full sm:w-auto gap-2 px-5 py-3 rounded-2xl text-sm font-bold tracking-wide text-white border border-purple-300/40 transition-all duration-200 hover:-translate-y-0.5 hover:brightness-110 hover:shadow-[0_8px_28px_rgba(124,58,237,0.45)] ${focusRing}`}
                  style={{
                    background: "linear-gradient(135deg, var(--purple-600), var(--purple-700))",
                    boxShadow: "0 4px 20px rgba(124,58,237,0.3)",
                  }}
                >
                  Visit Live Site
                  <ExternalLink size={15} />
                </a>
              ) : (
                <span className="glass-control inline-flex items-center gap-2 px-4 py-2.5 rounded-2xl text-xs font-medium" style={{ color: "var(--text-2)" }}>
                  <Archive size={13} />
                  Live site is offline — archived case study
                </span>
              )}
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
