"use client";
import React, { Suspense, useEffect, useRef, useState } from "react";
import Spline from "@splinetool/react-spline";

export default function WindmillCanvas() {
  const containerRef = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);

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
    <div ref={containerRef} className="w-full h-[240px] sm:h-[300px] md:h-[400px] flex items-center justify-center overflow-hidden scale-75 md:scale-100">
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
  );
}