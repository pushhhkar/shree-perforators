"use client";

import { useRef, useCallback } from "react";
import { motion, useInView } from "framer-motion";
import {
  Car,
  Volume2,
  Armchair,
  Wrench,
  Building2,
  Filter,
  FlaskConical,
  Disc,
} from "lucide-react";
import { applications } from "@/data/siteData";

const iconMap: Record<string, React.ElementType> = {
  Car,
  Volume2,
  Armchair,
  Wrench,
  Building2,
  Filter,
  FlaskConical,
  Disc,
};

const bgColors = [
  "border-blue-500/20 hover:border-blue-500/40",
  "border-purple-500/20 hover:border-purple-500/40",
  "border-amber-500/20 hover:border-amber-500/40",
  "border-orange-500/20 hover:border-orange-500/40",
  "border-emerald-500/20 hover:border-emerald-500/40",
  "border-pink-500/20 hover:border-pink-500/40",
  "border-cyan-500/20 hover:border-cyan-500/40",
  "border-rose-500/20 hover:border-rose-500/40",
];

const glowColors = [
  "rgba(59,130,246,0.10)",
  "rgba(168,85,247,0.10)",
  "rgba(245,158,11,0.10)",
  "rgba(249,115,22,0.10)",
  "rgba(16,185,129,0.10)",
  "rgba(236,72,153,0.10)",
  "rgba(6,182,212,0.10)",
  "rgba(244,63,94,0.10)",
];

const iconColors = [
  "text-blue-400",
  "text-purple-400",
  "text-amber-400",
  "text-orange-400",
  "text-emerald-400",
  "text-pink-400",
  "text-cyan-400",
  "text-rose-400",
];

const cardVariants = {
  hidden: { opacity: 0, y: 30, scale: 0.96 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    scale: 1,
    transition: {
      type: "spring" as const,
      stiffness: 100,
      damping: 20,
      delay: i * 0.06,
    },
  }),
};

function AppCard({
  app,
  i,
  isInView,
}: {
  app: (typeof applications)[0];
  i: number;
  isInView: boolean;
}) {
  const cardRef = useRef<HTMLDivElement>(null);
  const Icon = iconMap[app.icon] || Wrench;

  const handleMouseMove = useCallback(
    (e: React.MouseEvent<HTMLDivElement>) => {
      const el = cardRef.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      el.style.setProperty("--mouse-x", `${e.clientX - rect.left}px`);
      el.style.setProperty("--mouse-y", `${e.clientY - rect.top}px`);
    },
    []
  );

  const handleMouseLeave = useCallback(() => {
    const el = cardRef.current;
    if (!el) return;
    el.style.setProperty("--mouse-x", "50%");
    el.style.setProperty("--mouse-y", "50%");
  }, []);

  return (
    <motion.div
      ref={cardRef}
      custom={i}
      initial="hidden"
      animate={isInView ? "visible" : "hidden"}
      variants={cardVariants}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className={`card-spotlight group glass border ${bgColors[i]} rounded-sm p-6
        transition-colors duration-300 hover:shadow-lg cursor-default`}
      style={
        {
          "--glow": glowColors[i],
        } as React.CSSProperties
      }
    >
      <div className="flex items-start gap-4">
        {/* Icon with spring rotation */}
        <motion.div
          whileHover={{ scale: 1.18, rotate: 8 }}
          transition={{ type: "spring", stiffness: 260, damping: 16 }}
          className="bg-gray-900/60 p-3 rounded-sm shrink-0"
        >
          <Icon className={`w-6 h-6 ${iconColors[i]}`} />
        </motion.div>

        <div>
          <h3 className="text-white font-bold text-base mb-1.5">
            {app.industry}
          </h3>
          <p className="text-gray-400 text-sm leading-relaxed">
            {app.description}
          </p>
        </div>
      </div>
    </motion.div>
  );
}

export default function Applications() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section id="applications" className="py-24 bg-gray-900/50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto mb-16" ref={ref}>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{
              type: "spring",
              stiffness: 100,
              damping: 20,
              delay: 0.1,
            }}
            className="text-4xl lg:text-5xl font-extrabold text-white mb-4"
          >
            Built for Every Industry
          </motion.h2>
          <motion.p
            initial={{ opacity: 0 }}
            animate={isInView ? { opacity: 1 } : {}}
            transition={{ delay: 0.2 }}
            className="text-gray-400 text-base"
          >
            Our solutions are engineered to meet the rigorous demands of diverse
            industrial sectors.
          </motion.p>
        </div>

        {/* Grid — 4 columns on desktop for clean 2×4 layout */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {applications.map((app, i) => (
            <AppCard key={app.id} app={app} i={i} isInView={isInView} />
          ))}
        </div>
      </div>
    </section>
  );
}
