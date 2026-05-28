"use client";

import { useState, useMemo, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, ChevronLeft, ChevronRight, ZoomIn } from "lucide-react";
import { products } from "@/data/siteData";

interface GalleryImage {
  src: string;
  category: string;
  alt: string;
}

/* ── Short display labels for filter tabs ── */
const categoryLabels: Record<string, string> = {
  "our-facility": "Our Facility",
  "metal-perforated-sheets": "Metal Perforated",
  "interior-perforated-sheets": "Interior",
  "finished-perforated-sheets": "Finished",
  "expanded-metal-perforated-sheets": "Expanded Metal",
  "wire-mesh": "Wire Mesh",
  "perforated-cable-tray": "Cable Tray",
};

const facilityImages: GalleryImage[] = [
  { src: "/kissanperfo1.jpeg", category: "our-facility", alt: "Our Facility" },
  { src: "/kissanperfo2.jpeg", category: "our-facility", alt: "Our Facility" },
  { src: "/kissanperfo3.jpeg", category: "our-facility", alt: "Our Facility" },
  { src: "/kissanperfo4.jpeg", category: "our-facility", alt: "Our Facility" },
  { src: "/kissanperfo5.jpeg", category: "our-facility", alt: "Our Facility" },
];

export default function GalleryGrid() {
  const [active, setActive] = useState("all");
  const [lightbox, setLightbox] = useState<number | null>(null);

  /* ── Build flat image list: facility photos first, then product data ── */
  const allImages = useMemo<GalleryImage[]>(() => {
    const images: GalleryImage[] = [...facilityImages];
    const seen = new Set<string>(facilityImages.map((i) => i.src));

    for (const product of products) {
      const cat = product.slug;
      const label = categoryLabels[cat] ?? product.name;

      // Main image
      if (product.image.startsWith("http") && !seen.has(product.image)) {
        seen.add(product.image);
        images.push({ src: product.image, category: cat, alt: label });
      }

      // Gallery images
      if (product.details?.gallery) {
        for (const src of product.details.gallery) {
          if (src.startsWith("http") && !seen.has(src)) {
            seen.add(src);
            images.push({ src, category: cat, alt: label });
          }
        }
      }
    }

    return images;
  }, []);

  /* ── Category tabs ── */
  const categories = useMemo(() => {
    const cats = new Map<string, string>();
    for (const img of allImages) {
      if (!cats.has(img.category)) {
        cats.set(img.category, categoryLabels[img.category] ?? img.category);
      }
    }
    return Array.from(cats.entries());
  }, [allImages]);

  const filtered = active === "all"
    ? allImages
    : allImages.filter((img) => img.category === active);

  const navigate = useCallback(
    (dir: 1 | -1) => {
      setLightbox((prev) => {
        if (prev === null) return null;
        return (prev + dir + filtered.length) % filtered.length;
      });
    },
    [filtered.length]
  );

  return (
    <>
      {/* Filter tabs */}
      <div className="flex flex-wrap items-center gap-2 mb-10 justify-center">
        <button
          onClick={() => setActive("all")}
          className={`px-4 py-2 text-sm font-medium rounded-sm border transition-all duration-200 ${
            active === "all"
              ? "bg-orange-500 border-orange-500 text-white"
              : "bg-gray-900/60 border-gray-800 text-gray-400 hover:border-orange-500/40 hover:text-white"
          }`}
        >
          All ({allImages.length})
        </button>
        {categories.map(([slug, label]) => {
          const count = allImages.filter((i) => i.category === slug).length;
          return (
            <button
              key={slug}
              onClick={() => setActive(slug)}
              className={`px-4 py-2 text-sm font-medium rounded-sm border transition-all duration-200 ${
                active === slug
                  ? "bg-orange-500 border-orange-500 text-white"
                  : "bg-gray-900/60 border-gray-800 text-gray-400 hover:border-orange-500/40 hover:text-white"
              }`}
            >
              {label} ({count})
            </button>
          );
        })}
      </div>

      {/* Masonry-style grid using CSS columns */}
      <div className="columns-2 sm:columns-3 lg:columns-4 gap-3 space-y-3">
        <AnimatePresence mode="popLayout">
          {filtered.map((img, i) => (
            <motion.div
              key={img.src}
              layout
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              transition={{ duration: 0.25 }}
              className="break-inside-avoid group relative cursor-pointer overflow-hidden rounded-sm border border-gray-800 hover:border-orange-500/40 transition-colors duration-300"
              onClick={() => setLightbox(i)}
            >
              <img
                src={img.src}
                alt={`${img.alt} - Gallery`}
                className="w-full h-auto block"
                loading="lazy"
              />
              {/* Hover overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end justify-between p-3">
                <span className="text-white text-xs font-medium bg-black/40 backdrop-blur-sm px-2 py-1 rounded-sm">
                  {categoryLabels[img.category] ?? img.category}
                </span>
                <ZoomIn className="w-4 h-4 text-white/80" />
              </div>
            </motion.div>
          ))}
        </AnimatePresence>
      </div>

      {/* Lightbox */}
      <AnimatePresence>
        {lightbox !== null && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] bg-black/90 backdrop-blur-sm flex items-center justify-center"
            onClick={() => setLightbox(null)}
          >
            <button
              onClick={() => setLightbox(null)}
              className="absolute top-4 right-4 bg-white/10 hover:bg-white/20 text-white p-2 rounded-sm transition-colors z-10"
              aria-label="Close"
            >
              <X className="w-5 h-5" />
            </button>

            {filtered.length > 1 && (
              <>
                <button
                  onClick={(e) => { e.stopPropagation(); navigate(-1); }}
                  className="absolute left-4 top-1/2 -translate-y-1/2 bg-white/10 hover:bg-white/20 text-white p-2.5 rounded-sm transition-colors z-10"
                  aria-label="Previous"
                >
                  <ChevronLeft className="w-6 h-6" />
                </button>
                <button
                  onClick={(e) => { e.stopPropagation(); navigate(1); }}
                  className="absolute right-4 top-1/2 -translate-y-1/2 bg-white/10 hover:bg-white/20 text-white p-2.5 rounded-sm transition-colors z-10"
                  aria-label="Next"
                >
                  <ChevronRight className="w-6 h-6" />
                </button>
              </>
            )}

            <motion.img
              key={filtered[lightbox].src}
              src={filtered[lightbox].src}
              alt={`${filtered[lightbox].alt} - Full view`}
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              transition={{ duration: 0.2 }}
              className="max-w-[90vw] max-h-[85vh] object-contain rounded-sm"
              onClick={(e) => e.stopPropagation()}
            />

            <div className="absolute bottom-6 left-1/2 -translate-x-1/2 flex items-center gap-3">
              <span className="bg-white/10 text-white text-sm px-4 py-1.5 rounded-sm">
                {lightbox + 1} / {filtered.length}
              </span>
              <span className="bg-orange-500/20 text-orange-400 text-xs px-3 py-1 rounded-sm border border-orange-500/30">
                {categoryLabels[filtered[lightbox].category]}
              </span>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
