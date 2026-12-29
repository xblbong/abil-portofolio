"use client";
import { motion } from "framer-motion";
import { Mail, Linkedin, Instagram, Github, ArrowUpRight, Copy, Check, MapPin, Clock, User } from "lucide-react";
import { useState, useEffect } from "react";

import { useTheme } from "next-themes";
import dynamic from "next/dynamic";
import { useInViewOnce } from "@/src/hooks/useInViewOnce";

const WindmillCanvas = dynamic(() => import("../../canvas/WindmolenCanvas"), { ssr: false });


export default function ContactSection() {
  const [copied, setCopied] = useState(false);
  const { ref: windmillRef, inView: showWindmill } = useInViewOnce<HTMLDivElement>();
  const { resolvedTheme } = useTheme();
  const [mounted, setMounted] = useState(false);
  useEffect(() => { setMounted(true); }, []);
  const isDark = mounted ? resolvedTheme === "dark" : true;
  const email = "sblhh.m@gmail.com";


  const copyToClipboard = () => {
    navigator.clipboard.writeText(email);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const socialLinks = [
    { name: "GitHub",    icon: Github,    link: "https://github.com/xblbong", accentColor: isDark ? "rgba(255,255,255,0.9)" : "#1c0838" },
    { name: "LinkedIn",  icon: Linkedin,  link: "https://www.linkedin.com/in/sabilah-mudrikah-41b21b301/", accentColor: "#0a66c2" },
    { name: "Instagram", icon: Instagram, link: "https://www.instagram.com/sblhh.m/", accentColor: "#e1306c" },
  ];

  // Shared card style
  const cardStyle = {
    background: "var(--glass-bg)",
    border: "1px solid var(--glass-border)",
    backdropFilter: "blur(28px) saturate(175%)",
    WebkitBackdropFilter: "blur(28px) saturate(175%)",
    boxShadow: "var(--glass-shadow), inset 0 1px 0 var(--glass-rim)",
  };

  return (
    <section
      id="contact"
      className="scroll-mt-24 py-16 sm:py-24 relative overflow-clip"
    >
      {/* Ambient glow */}
      <div
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full pointer-events-none blur-layer"
        style={{
          background: isDark ? "rgba(124,58,237,0.06)" : "rgba(167,139,250,0.15)",
          filter: "blur(120px)",
        }}
      />

      <div className="relative w-full mx-auto px-4 sm:px-6 lg:px-8 max-w-6xl">

        {/* ── Section Header ── */}
        <div className="text-center mb-10 sm:mb-16">
          {/* Eyebrow */}
          <div
            className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full text-[11px] font-bold tracking-[0.25em] uppercase mb-6"
            style={{
              background: isDark ? "rgba(139,92,246,0.1)" : "rgba(139,92,246,0.08)",
              border: "1px solid rgba(139,92,246,0.25)",
              color: isDark ? "#a78bfa" : "#7c3aed",
            }}
          >
            <span className="w-1.5 h-1.5 rounded-full bg-current animate-pulse" />
            Available for Projects
          </div>

          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-3xl sm:text-4xl md:text-6xl lg:text-7xl font-black leading-[1.05] mb-4 sm:mb-5"
            style={{ color: "var(--text-1)", letterSpacing: "-0.03em" }}
          >
            Let&apos;s{" "}
            <span
              className="text-transparent bg-clip-text"
              style={{
                backgroundImage: isDark
                  ? "linear-gradient(135deg, #a78bfa, #c4b5fd)"
                  : "linear-gradient(135deg, #7c3aed, #a78bfa)",
              }}
            >
              Connect.
            </span>
          </motion.h2>
          <p
            className="text-base md:text-lg max-w-md mx-auto"
            style={{ color: "var(--text-2)" }}
          >
            Got a project in mind? Let&apos;s build something great together.
          </p>
        </div>

        {/* ── Main Grid ── */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">

          {/* ─ EMAIL CARD (spans 2 cols) ─ */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            whileHover={{ y: -4 }}
            className="lg:col-span-2 rounded-3xl p-5 sm:p-8 flex flex-col justify-between min-h-[200px] sm:min-h-[220px] transition-all duration-300"
            style={{
              ...cardStyle,
              boxShadow: isDark ? "none" : "0 4px 24px rgba(139,92,246,0.08)",
            }}
          >
            <div className="flex items-start justify-between">
              {/* Mail icon */}
              <div
                className="w-12 h-12 rounded-2xl flex items-center justify-center"
                style={{
                  background: isDark ? "rgba(139,92,246,0.15)" : "rgba(139,92,246,0.1)",
                  border: "1px solid rgba(139,92,246,0.25)",
                  color: isDark ? "#a78bfa" : "#7c3aed",
                }}
              >
                <Mail size={22} />
              </div>

              {/* Copy button */}
              <button
                onClick={copyToClipboard}
                className={`glass-control flex items-center gap-2 px-4 py-2 rounded-full text-[11px] font-bold tracking-widest ${
                  copied ? "is-active" : ""
                }`}
                style={{
                  color: copied
                    ? isDark ? "#86efac" : "#15803d"
                    : isDark ? "#e9d5ff" : "#5b21b6",
                  boxShadow: copied
                    ? "0 0 18px rgba(34,197,94,0.2), inset 0 1px 0 rgba(255,255,255,0.28)"
                    : "inset 0 1px 0 var(--glass-rim), 0 2px 10px rgba(0,0,0,0.12)",
                  borderColor: copied
                    ? "rgba(34,197,94,0.45)"
                    : "var(--glass-control-border)",
                }}
              >
                {copied ? <Check size={11} /> : <Copy size={11} />}
                {copied ? "COPIED!" : "COPY EMAIL"}
              </button>
            </div>

            <div className="mt-8">
              <p className="text-[11px] font-bold tracking-[0.3em] uppercase mb-2" style={{ color: "var(--text-3)" }}>
                Email
              </p>
              <a
                href={`mailto:${email}`}
                className="text-lg sm:text-xl md:text-2xl lg:text-3xl font-bold transition-colors duration-200 break-all"
                style={{ color: "var(--text-1)" }}
                onMouseEnter={(e) => e.currentTarget.style.color = isDark ? "#a78bfa" : "#7c3aed"}
                onMouseLeave={(e) => e.currentTarget.style.color = "var(--text-1)"}
              >
                {email}
              </a>
            </div>

            {/* Meta info */}
            <div className="flex flex-wrap gap-5 mt-6">
              <div className="flex items-center gap-2" style={{ color: "var(--text-3)" }}>
                <MapPin size={13} />
                <span className="text-xs">Malang, Indonesia</span>
              </div>
              <div className="flex items-center gap-2" style={{ color: "var(--text-3)" }}>
                <Clock size={13} />
                <span className="text-xs">WIB (UTC+7)</span>
              </div>
            </div>
          </motion.div>

          {/* ─ STATUS CARD ─ */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="rounded-3xl p-5 sm:p-8 flex flex-col justify-center items-center text-center gap-4 transition-all duration-300"
            style={cardStyle}
          >
            <div
              className="w-14 h-14 rounded-2xl flex items-center justify-center"
              style={{
                background: isDark ? "rgba(139,92,246,0.12)" : "rgba(139,92,246,0.08)",
                border: "1px solid rgba(139,92,246,0.2)",
                color: isDark ? "#a78bfa" : "#7c3aed",
              }}
            >
              <User size={26} />
            </div>
            <div>
              <div className="flex items-center justify-center gap-2 mb-2">
                <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse shadow-[0_0_8px_#22c55e]" />
                <span className="text-[11px] font-bold tracking-[0.2em] uppercase" style={{ color: "#22c55e" }}>
                  Available
                </span>
              </div>
              <p className="font-bold text-base mb-1" style={{ color: "var(--text-1)" }}>
                Open to Freelance
              </p>
              <p className="text-xs" style={{ color: "var(--text-3)" }}>
                Working worldwide, based in Indonesia
              </p>
            </div>
          </motion.div>

          {/* ─ SOCIAL CARDS ─ */}
          {socialLinks.map((social, idx) => (
            <motion.a
              key={idx}
              href={social.link}
              target="_blank"
              rel="noopener noreferrer"
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.15 + idx * 0.08 }}
              whileHover={{ y: -4 }}
              className="rounded-3xl p-5 sm:p-7 flex flex-col justify-between min-h-[150px] sm:min-h-[160px] group transition-all duration-300 cursor-pointer"
              style={cardStyle}
              onMouseEnter={(e) => {
                e.currentTarget.style.border = `1px solid ${social.accentColor}50`;
                e.currentTarget.style.boxShadow = `0 8px 30px ${social.accentColor}18`;
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.border = cardStyle.border as string;
                e.currentTarget.style.boxShadow = cardStyle.boxShadow as string;
              }}
            >
              <div className="flex items-center justify-between">
                <div
                  className="w-10 h-10 rounded-xl flex items-center justify-center transition-all duration-300"
                  style={{
                    background: isDark ? "rgba(255,255,255,0.06)" : "rgba(139,92,246,0.07)",
                    color: "var(--text-2)",
                  }}
                >
                  <social.icon size={20} />
                </div>
                <ArrowUpRight
                  size={18}
                  className="opacity-0 group-hover:opacity-100 group-hover:rotate-45 transition-all duration-300"
                  style={{ color: "var(--text-3)" }}
                />
              </div>
              <div>
                <p className="text-[10px] font-bold tracking-[0.2em] uppercase mb-1" style={{ color: "var(--text-3)" }}>
                  {social.name}
                </p>
                <p className="font-bold text-base" style={{ color: "var(--text-1)" }}>
                  Let&apos;s Connect
                </p>
              </div>
            </motion.a>
          ))}
        </div>

        {/* ── Windmill 3D Spline Card ── */}
        <motion.div
          initial={{ opacity: 0, y: 32 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, delay: 0.2 }}
          className="mt-5 rounded-3xl overflow-hidden relative"
          style={{
            ...cardStyle,
            boxShadow: isDark ? "none" : "0 4px 24px rgba(139,92,246,0.08)",
          }}
        >
          {/* Header bar */}
          <div
            className="flex items-center gap-3 px-5 sm:px-7 pt-5 sm:pt-6 pb-4"
            style={{ borderBottom: isDark ? "1px solid rgba(255,255,255,0.06)" : "1px solid rgba(139,92,246,0.1)" }}
          >
            <div
              className="w-8 h-8 rounded-xl flex items-center justify-center"
              style={{
                background: isDark ? "rgba(139,92,246,0.15)" : "rgba(139,92,246,0.1)",
                border: "1px solid rgba(139,92,246,0.25)",
                color: isDark ? "#a78bfa" : "#7c3aed",
              }}
            >
              {/* Cube / 3D icon */}
              <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                <path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z" />
                <polyline points="3.27 6.96 12 12.01 20.73 6.96" />
                <line x1="12" y1="22.08" x2="12" y2="12" />
              </svg>
            </div>
            <div>
              <p
                className="text-xs font-bold tracking-[0.2em] uppercase"
                style={{ color: isDark ? "#a78bfa" : "#7c3aed" }}
              >
                Interactive 3D Scene
              </p>
              <p className="text-[10px]" style={{ color: "var(--text-3)" }}>
                Drag to interact
              </p>
            </div>
          </div>
          {/* Spline scene */}
          <div ref={windmillRef}>
            {showWindmill ? (
              <WindmillCanvas />
            ) : (
              <div className="w-full h-[300px] md:h-[400px] flex items-center justify-center">
                <span className="text-white/20 animate-pulse capitalize text-[10px] tracking-widest">
                  Loading 3D...
                </span>
              </div>
            )}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
