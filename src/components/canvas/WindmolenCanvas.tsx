"use client";
import React, { Suspense, useEffect, useRef, useState } from "react";
import Spline from "@splinetool/react-spline";

export default function WindmillCanvas() {
  const containerRef = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);
  const [active, setActive] = useState(false);

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          observer.disconnect();
        }
      },
      { rootMargin: "200px" }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={containerRef}
      // Inactive: pass wheel through so page scrolls normally.
      // Active: let the Spline scene receive wheel for zooming.
      onWheelCapture={(e) => {
        if (!active) e.stopPropagation();
      }}
      className="relative w-full h-[240px] sm:h-[300px] md:h-[400px] flex items-center justify-center overflow-hidden"
    >
      <div
        className={`w-full h-full flex items-center justify-center scale-75 md:scale-100 transition-opacity duration-300 ${
          active ? "opacity-100" : "opacity-90"
        }`}
        style={{ pointerEvents: active ? "auto" : "none" }}
      >
        {visible ? (
          <Suspense fallback={<div className="text-white/20 animate-pulse capitalize text-[10px] tracking-widest">Loading 3D...</div>}>
            <Spline
              scene="https://prod.spline.design/vGAv3DYhtomiDrBS/scene.splinecode"
              className="w-full h-full"
            />
          </Suspense>
        ) : (
          <div className="text-white/20 animate-pulse capitalize text-[10px] tracking-widest">Loading 3D...</div>
        )}
      </div>

      {visible && (
        <button
          type="button"
          onClick={() => setActive((v) => !v)}
          aria-pressed={active}
          className={`glass-control absolute bottom-3 left-1/2 -translate-x-1/2 px-3.5 py-1.5 rounded-full text-[10px] sm:text-[11px] font-semibold whitespace-nowrap capitalize ${
            active ? "is-active" : ""
          }`}
          style={{ color: active ? "#e9d5ff" : "var(--text-2)" }}
        >
          {active ? "Klik untuk berhenti berinteraksi" : "Klik untuk berinteraksi dengan 3D"}
        </button>
      )}
    </div>
  );
}
