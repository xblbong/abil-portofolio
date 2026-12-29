"use client";

import { createContext, useContext, useState, type ReactNode } from "react";
import type { ProjectType } from "@/src/types";

export type RoleId = "frontend" | "design" | "photography" | "video";

export const ROLE_PROJECT_TYPES: Record<RoleId, ProjectType[]> = {
  frontend: ["web"],
  design: ["design"],
  photography: ["photography"],
  video: ["video"],
};

export const ROLE_LABELS: Record<RoleId, string> = {
  frontend: "Frontend Developer",
  design: "UI/UX Designer",
  photography: "Photography",
  video: "Video Editing",
};

interface RoleContextValue {
  activeRole: RoleId;
  setActiveRole: (role: RoleId) => void;
}

const RoleContext = createContext<RoleContextValue | null>(null);

export function RoleProvider({ children }: { children: ReactNode }) {
  const [activeRole, setActiveRole] = useState<RoleId>("frontend");

  return (
    <RoleContext.Provider value={{ activeRole, setActiveRole }}>
      {children}
    </RoleContext.Provider>
  );
}

export function useRole() {
  const ctx = useContext(RoleContext);
  if (!ctx) throw new Error("useRole must be used within RoleProvider");
  return ctx;
}
