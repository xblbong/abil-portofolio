import type { Metadata } from "next";
import type { ReactNode } from "react";

export const metadata: Metadata = {
  title: "Experience | Sabilah Mudrikah",
  description:
    "Pengalaman profesional dan kepemimpinan Sabilah Mudrikah sebagai Frontend Developer dan penggerak organisasi.",
};

export default function ExperienceLayout({ children }: { children: ReactNode }) {
  return children;
}
