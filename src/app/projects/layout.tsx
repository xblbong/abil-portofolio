import type { Metadata } from "next";
import type { ReactNode } from "react";

export const metadata: Metadata = {
  title: "Projects | Sabilah Mudrikah",
  description:
    "Kumpulan proyek web development, design, photography, dan video editing karya Sabilah Mudrikah — lengkap dengan case study.",
};

export default function ProjectsLayout({ children }: { children: ReactNode }) {
  return children;
}
