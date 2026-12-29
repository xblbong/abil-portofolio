"use client";
import React from "react";
import Image from "next/image";
import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import { Code2, Palette, Camera, Film, ArrowUpRight, Mail } from "lucide-react";
import { useRole, ROLE_LABELS, type RoleId } from "@/src/context/RoleContext";

interface ProfileCardProps {
  imageUrl?: string;
  name: string;
  tagline: string;
}

const roles: { id: RoleId; Icon: typeof Code2; color: string }[] = [
  { id: "frontend", Icon: Code2, color: "#b06fec" },
  { id: "design", Icon: Palette, color: "#9d54e0" },
  { id: "photography", Icon: Camera, color: "#815CAD" },
  { id: "video", Icon: Film, color: "#9A48D0" },
];

export default function ProfileCard3D({ imageUrl, name, tagline }: ProfileCardProps) {
  const { activeRole, setActiveRole } = useRole();
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const mouseXSpring = useSpring(x, { stiffness: 300, damping: 30 });
  const mouseYSpring = useSpring(y, { stiffness: 300, damping: 30 });

  const rotateX = useTransform(mouseYSpring, [-0.5, 0.5], ["8deg", "-8deg"]);
  const rotateY = useTransform(mouseXSpring, [-0.5, 0.5], ["-8deg", "8deg"]);

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (e.pointerType === "touch") return;
    const rect = e.currentTarget.getBoundingClientRect();
    x.set((e.clientX - rect.left) / rect.width - 0.5);
    y.set((e.clientY - rect.top) / rect.height - 0.5);
  };

  const handlePointerLeave = () => { x.set(0); y.set(0); };

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.95 }}
      whileInView={{ opacity: 1, scale: 1 }}
      viewport={{ once: true }}
      transition={{ duration: 0.7, ease: "easeOut" }}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      style={{ perspective: 1200 }}
      className="relative w-full max-w-[340px] sm:max-w-[360px] lg:max-w-[380px]"
    >
      <motion.div
        className="relative w-full aspect-[3/4.3] rounded-[2rem] sm:rounded-[2.5rem] overflow-hidden border border-white/10 shadow-2xl"
        style={{
          rotateX,
          rotateY,
          transformStyle: "preserve-3d",
        }}
      >
        {/* Layer 1: Full-bleed photo */}
        {imageUrl && (
          <Image
            src={imageUrl}
            alt={name}
            fill
            sizes="(max-width: 640px) 340px, 380px"
            className="object-cover object-top"
          />
        )}

        {/* Layer 2: Dark gradient scrim */}
        <div className="absolute inset-0 bg-gradient-to-t from-[#05030c] via-[#05030c]/60 to-transparent" />

        {/* Layer 3: Content */}
        <div className="absolute inset-0 z-10 p-6 sm:p-7 flex flex-col justify-end">
          {/* Active role badge */}
          <div className="mb-3 inline-flex items-center gap-2 px-3 py-1 rounded-full bg-black/45 backdrop-blur-md border border-white/10 w-fit">
            <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse shadow-[0_0_8px_#10b981]" />
            <span className="text-[10px] tracking-[0.15em] text-white/90 font-bold uppercase">
              {ROLE_LABELS[activeRole]}
            </span>
          </div>

          {/* Identity */}
          <h2 className="text-2xl sm:text-3xl font-bold text-white tracking-tight leading-none">
            {name}
          </h2>
          <p className="text-purple-400 font-medium text-sm mt-1.5 leading-snug">
            {tagline}
          </p>

          {/* Short links */}
          <div className="mt-4 flex items-center justify-between">
            <a
              href="https://instagram.com/sblhh.m"
              target="_blank"
              rel="noopener noreferrer"
              className="text-white/85 hover:text-purple-400 transition-colors font-mono text-xs sm:text-sm flex items-center gap-1"
            >
              @sblhh.m
              <ArrowUpRight size={13} />
            </a>
            <a
              href="mailto:sblhh.m@gmail.com"
              aria-label="Email"
              className="p-2.5 rounded-xl bg-white text-black hover:bg-purple-500 hover:text-white transition-all duration-300 active:scale-95 shadow-lg shadow-white/5"
            >
              <Mail size={16} />
            </a>
          </div>

          {/* Role switcher */}
          <div className="mt-5 pt-5 border-t border-white/10 grid grid-cols-2 gap-2">
            {roles.map(({ id, Icon, color }) => {
              const active = activeRole === id;
              return (
                <motion.button
                  key={id}
                  type="button"
                  onClick={() => setActiveRole(id)}
                  whileHover={{ y: -2 }}
                  whileTap={{ scale: 0.96 }}
                  aria-pressed={active}
                  className="flex items-center gap-2 px-3 py-2.5 rounded-xl text-left transition-all duration-300 backdrop-blur-md"
                  style={{
                    background: active
                      ? `linear-gradient(135deg, ${color}55, ${color}22)`
                      : "rgba(0,0,0,0.45)",
                    border: active
                      ? `1px solid ${color}90`
                      : "1px solid rgba(255,255,255,0.1)",
                    boxShadow: active ? `0 0 18px ${color}30` : "none",
                    color: active ? "#ffffff" : "rgba(255,255,255,0.65)",
                  }}
                >
                  <Icon
                    size={14}
                    style={{ color: active ? "#ffffff" : color }}
                    className="shrink-0"
                  />
                  <span className="text-[11px] font-semibold leading-tight tracking-wide">
                    {ROLE_LABELS[id]}
                  </span>
                </motion.button>
              );
            })}
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
}
