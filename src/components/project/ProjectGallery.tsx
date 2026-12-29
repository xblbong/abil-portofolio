"use client";
import { useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import type { GalleryImage } from "@/src/types";

const aspectClass: Record<NonNullable<GalleryImage["aspect"]>, string> = {
  landscape: "aspect-[16/10]",
  square: "aspect-square",
  portrait: "aspect-[4/5]",
};

interface ProjectGalleryProps {
  images: GalleryImage[];
  title: string;
}

export default function ProjectGallery({ images, title }: ProjectGalleryProps) {
  const [active, setActive] = useState(0);
  const current = images[active] ?? images[0];

  if (!current) return null;

  return (
    <div className="space-y-4">
      <div
        className={`relative w-full overflow-hidden rounded-[1.75rem] border ${aspectClass[current.aspect ?? "landscape"]}`}
        style={{ background: "#0a0817", borderColor: "rgba(139,92,246,0.15)" }}
      >
        <AnimatePresence mode="wait">
          <motion.div
            key={current.src}
            initial={{ opacity: 0, scale: 1.02 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.35, ease: "easeOut" }}
            className="absolute inset-0"
          >
            <Image
              src={current.src}
              alt={current.alt || title}
              fill
              priority
              unoptimized={current.src.endsWith(".svg")}
              sizes="(max-width: 1024px) 100vw, 60vw"
              className="object-cover"
            />
          </motion.div>
        </AnimatePresence>
      </div>

      {images.length > 1 && (
        <div className="grid grid-cols-4 gap-3">
          {images.map((img, i) => (
            <button
              key={img.src}
              type="button"
              onClick={() => setActive(i)}
              aria-label={`View image ${i + 1}: ${img.alt}`}
              aria-pressed={i === active}
              className={`relative aspect-[4/3] overflow-hidden rounded-xl border transition-all duration-300 ${
                i === active ? "opacity-100" : "opacity-50 hover:opacity-85"
              }`}
              style={{
                borderColor: i === active ? "rgba(139,92,246,0.65)" : "rgba(139,92,246,0.14)",
              }}
            >
              <Image
                src={img.src}
                alt={img.alt}
                fill
                unoptimized={img.src.endsWith(".svg")}
                sizes="140px"
                className="object-cover"
              />
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
