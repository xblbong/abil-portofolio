"use client";
import React from "react";
import Image from "next/image";
import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import { Code2, Palette, Camera, Film, ArrowUpRight, Mail } from "lucide-react";
import { useRole, ROLE_LABELS, type RoleId } from "@/src/context/RoleContext";

interface ProfileCardProps {
  imageUrl?: string;
  name: string;
  tagline?: string;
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
      className="relative w-full max-w-[320px] sm:max-w-[350px] lg:max-w-[380px]"
    >
      <motion.div
        className="glass-frame relative w-full aspect-[3/4.3] rounded-[2rem] sm:rounded-[2.5rem] overflow-hidden bg-[#080614]"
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
            className="object-cover object-bottom transition-transform duration-700 hover:scale-110"
          />
        )}

        {/* Layer 2: Tight bottom scrim keeps face and eyes clear */}
        <div className="absolute inset-x-0 bottom-0 h-[68%] bg-gradient-to-t from-[#05030c] via-[#05030c]/78 to-transparent" />
        <div className="absolute inset-0 bg-gradient-to-b from-[#05030c]/30 via-transparent to-transparent" />

        {/* Layer 3: Content */}
        <div className="absolute inset-0 z-10 p-5 sm:p-7 flex flex-col justify-end">
          {/* Active role badge */}
          <div className="glass-control glass-control-dark lg-refract mb-3 inline-flex items-center gap-2 px-3 py-1 rounded-full w-fit">
            <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse shadow-[0_0_8px_#10b981]" />
            <span className="text-[10px] tracking-[0.15em] text-white/90 font-bold capitalize leading-none">
              {ROLE_LABELS[activeRole]}
            </span>
          </div>

          {/* Identity */}
          <h2 className="text-xl sm:text-2xl md:text-3xl font-bold text-white tracking-tight leading-none">
            {name}
          </h2>
          <p className="text-purple-400 font-medium text-sm leading-snug mt-1.5">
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
              className="p-2.5 rounded-xl bg-white text-black hover:bg-purple-500 hover:text-white transition-all duration-300 active:scale-95 shadow-lg shadow-white/10 ring-1 ring-white/30 hover:ring-purple-300/60"
            >
              <Mail size={16} />
            </a>
          </div>

          {/* Role switcher */}
          <div className="mt-4 sm:mt-5 pt-4 sm:pt-5 border-t border-white/10 grid grid-cols-2 gap-1.5 sm:gap-2">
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
                  className={`glass-control glass-control-dark lg-refract flex items-center gap-1.5 sm:gap-2 px-2.5 sm:px-3 py-2 sm:py-2.5 rounded-xl text-left min-w-0 ${
                    active ? "is-active" : ""
                  }`}
                  style={{
                    color: active ? "#ffffff" : "rgba(255,255,255,0.78)",
                  }}
                >
                  <Icon
                    size={14}
                    style={{ color: active ? "#ffffff" : color }}
                    className="shrink-0"
                  />
                  <span className="text-[10px] sm:text-[11px] font-semibold leading-tight tracking-wide min-w-0 break-words">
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
