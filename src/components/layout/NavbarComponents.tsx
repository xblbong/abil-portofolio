"use client";
import { useState, useEffect } from "react";
import type { MouseEvent as ReactMouseEvent } from "react";
import { useTheme } from "next-themes";
import { Sun, Moon, Menu, X, Code2, User, FolderOpen, Mail } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import Link from "next/link";
import { usePathname } from "next/navigation";

// Anchor sections to observe (only on landing page "/")
const ANCHOR_SECTIONS = ["about", "skills", "projects", "contact"];

const navLinks = [
  { name: "About", href: "/#about", sectionId: "about", icon: <User size={16} /> },
  { name: "Skills", href: "/#skills", sectionId: "skills", icon: <Code2 size={16} /> },
  { name: "Projects", href: "/#projects", sectionId: "projects", icon: <FolderOpen size={16} /> },
  { name: "Contact", href: "/#contact", sectionId: "contact", icon: <Mail size={16} /> },
];

export default function Navbar() {
  const { theme, setTheme } = useTheme();
  const [isOpen, setIsOpen] = useState(false);
  const [mounted, setMounted] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState<string | null>(null);
  const pathname = usePathname();

  useEffect(() => {
    setMounted(true);

    const updateActiveSection = () => {
      setScrolled(window.scrollY > 20);
      if (pathname !== "/") return;

      // At the very bottom, always highlight the last anchored section (Contact)
      const atBottom =
        window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 4;
      if (atBottom) {
        setActiveSection(ANCHOR_SECTIONS[ANCHOR_SECTIONS.length - 1]);
        return;
      }

      const offset = Math.min(160, window.innerHeight * 0.3);
      let current: string | null = null;
      for (const id of ANCHOR_SECTIONS) {
        const el = document.getElementById(id);
        if (!el) continue;
        const rect = el.getBoundingClientRect();
        if (rect.top <= offset && rect.bottom > offset + 40) {
          current = id;
        }
      }
      setActiveSection(current);
    };

    updateActiveSection();
    window.addEventListener("scroll", updateActiveSection, { passive: true });
    window.addEventListener("resize", updateActiveSection);
    window.addEventListener("hashchange", updateActiveSection);

    return () => {
      window.removeEventListener("scroll", updateActiveSection);
      window.removeEventListener("resize", updateActiveSection);
      window.removeEventListener("hashchange", updateActiveSection);
    };
  }, [pathname]);

  if (!mounted) return null;

  const isActive = (link: (typeof navLinks)[0]) => {
    if (link.sectionId) {
      if (pathname === "/") return activeSection === link.sectionId;
      if (link.sectionId === "projects") return pathname.startsWith("/projects");
      return false;
    }
    return pathname === link.href || pathname.startsWith(`${link.href}/`);
  };

  const isDark = theme === "dark";

  const handleNavClick = (
    e: ReactMouseEvent<HTMLAnchorElement>,
    link: (typeof navLinks)[0]
  ) => {
    if (link.sectionId && pathname === "/") {
      const el = document.getElementById(link.sectionId);
      if (el) {
        e.preventDefault();
        el.scrollIntoView({ behavior: "smooth", block: "start" });
        window.history.replaceState(null, "", `#${link.sectionId}`);
        setActiveSection(link.sectionId);
      }
    }
    setIsOpen(false);
  };

  return (
    <header className="select-none fixed top-0 left-0 right-0 z-50 flex justify-center p-3 sm:p-4 transition-all duration-300">
      <nav
        className={`navbar-bg lg-refract w-full max-w-6xl px-4 sm:px-6 py-2.5 sm:py-3 flex justify-between items-center rounded-full transition-all duration-500 ${
          scrolled ? "scrolled" : ""
        }`}
      >
        {/* Logo */}
        <Link
          href="/"
          className="font-black text-xl tracking-tighter shrink-0 flex items-center gap-1.5"
        >
          <span
            style={{
              color: isDark ? "#ffffff" : "#5b21b6",
              letterSpacing: "-0.04em",
            }}
          >
            Porto
          </span>
          <span
            style={{
              color: isDark ? "#a78bfa" : "#7c3aed",
              letterSpacing: "-0.04em",
            }}
          >
            Bila
          </span>
        </Link>

        {/* Desktop Menu */}
        <div className="hidden lg:flex gap-0.5 items-center">
          {navLinks.map((link) => {
            const active = isActive(link);
            return (
              <Link
                key={link.name}
                href={link.href}
                onClick={(e) => handleNavClick(e, link)}
                className="group relative px-3.5 py-2 text-sm font-medium transition-colors duration-200"
                style={{
                  color: active
                    ? isDark ? "#f3f2ff" : "#4c1d95"
                    : isDark ? "rgba(196,181,253,0.62)" : "rgba(100,50,180,0.68)",
                }}
                onMouseEnter={(e) => {
                  if (!active) {
                    e.currentTarget.style.color = isDark ? "rgba(233,213,255,0.95)" : "rgba(76,29,149,0.95)";
                  }
                }}
                onMouseLeave={(e) => {
                  if (!active) {
                    e.currentTarget.style.color = isDark ? "rgba(196,181,253,0.62)" : "rgba(100,50,180,0.68)";
                  }
                }}
              >
                {link.name}
                {active ? (
                  <motion.span
                    layoutId="navActiveUnderline"
                    className="absolute left-2 right-2 bottom-0 h-[2px] rounded-full"
                    style={{
                      background: isDark
                        ? "linear-gradient(90deg, transparent, #c4b5fd 20%, #b06fec 80%, transparent)"
                        : "linear-gradient(90deg, transparent, #7c3aed 20%, #8b5cf6 80%, transparent)",
                      boxShadow: isDark ? "0 0 10px rgba(176,111,236,0.45)" : "0 0 8px rgba(124,58,237,0.25)",
                    }}
                    transition={{ type: "spring", stiffness: 420, damping: 32 }}
                  />
                ) : (
                  <span
                    className="pointer-events-none absolute left-2 right-2 bottom-0 h-[2px] rounded-full opacity-0 group-hover:opacity-40 transition-opacity duration-200"
                    style={{ background: isDark ? "rgba(196,181,253,0.55)" : "rgba(124,58,237,0.45)" }}
                  />
                )}
              </Link>
            );
          })}
        </div>

        {/* Right actions */}
          <div className="flex items-center gap-2 shrink-0">
            {/* Theme toggle */}
            <button
              onClick={() => setTheme(isDark ? "light" : "dark")}
            aria-label="Toggle theme"
            className="p-2 rounded-full glass-control"
            style={{
              color: isDark ? "#c4b5fd" : "#6d28d9",
            }}
          >
            <motion.div
              key={theme}
              initial={{ rotate: -30, opacity: 0 }}
              animate={{ rotate: 0, opacity: 1 }}
              transition={{ duration: 0.2 }}
            >
              {isDark ? <Sun size={16} /> : <Moon size={16} />}
            </motion.div>
          </button>

          {/* Mobile toggle */}
          <button
            aria-label="Open menu"
            className="lg:hidden p-2 rounded-xl glass-control"
            style={{
              color: isDark ? "#c4b5fd" : "#6d28d9",
            }}
            onClick={() => setIsOpen(!isOpen)}
          >
            {isOpen ? <X size={16} /> : <Menu size={16} />}
          </button>
        </div>
      </nav>

      {/* Mobile Dropdown */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: -8, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -8, scale: 0.98 }}
            transition={{ duration: 0.18, ease: "easeOut" }}
            className="glass-surface absolute top-[72px] left-4 right-4 p-3 rounded-2xl lg:hidden flex flex-col"
            style={{
              background: "var(--glass-nav-scrolled)",
            }}
          >
            {navLinks.map((link, idx) => {
              const active = isActive(link);
              return (
                <motion.div
                  key={link.name}
                  initial={{ opacity: 0, x: -8 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: idx * 0.035 }}
                >
                  <Link
                    href={link.href}
                    onClick={(e) => handleNavClick(e, link)}
                    className="relative flex items-center gap-3 px-3 py-2.5 text-sm font-medium transition-colors duration-200"
                    style={{
                      color: active
                        ? isDark ? "#f3f2ff" : "#4c1d95"
                        : isDark ? "rgba(196,181,253,0.7)" : "rgba(100,50,180,0.78)",
                    }}
                  >
                    <span
                      className="flex items-center justify-center"
                      style={{
                        color: active
                          ? isDark ? "#c4b5fd" : "#6d28d9"
                          : isDark ? "rgba(167,139,250,0.45)" : "rgba(109,40,217,0.45)",
                      }}
                    >
                      {link.icon}
                    </span>
                    <span>{link.name}</span>
                    {active && (
                      <motion.span
                        layoutId="navActiveUnderlineMobile"
                        className="absolute left-3 right-3 bottom-1 h-[2px] rounded-full"
                        style={{
                          background: isDark
                            ? "linear-gradient(90deg, transparent, #c4b5fd 20%, #b06fec 80%, transparent)"
                            : "linear-gradient(90deg, transparent, #7c3aed 20%, #8b5cf6 80%, transparent)",
                        }}
                        transition={{ type: "spring", stiffness: 420, damping: 32 }}
                      />
                    )}
                  </Link>
                </motion.div>
              );
            })}
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
