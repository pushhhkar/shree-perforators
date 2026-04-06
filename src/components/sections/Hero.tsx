"use client";

import { useRef, useEffect } from "react";
import {
  motion,
  useScroll,
  useTransform,
  useSpring,
  useMotionValue,
} from "framer-motion";
import { ArrowRight, ChevronDown, Shield, Award, Truck } from "lucide-react";
import { companyInfo } from "@/data/siteData";
import Button from "@/components/ui/Button";

/* ── Word-stagger config ── */
const headlineWords = ["Precision", "Perforated", "Metal", "Solutions"];
const accentWords = new Set(["Perforated"]);

const wordVariants = {
  hidden: { opacity: 0, y: 40, rotateX: -20 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    rotateX: 0,
    transition: {
      type: "spring" as const,
      stiffness: 120,
      damping: 18,
      delay: 0.3 + i * 0.1,
    },
  }),
};

const trustBadges = [
  { icon: Shield, text: "ISO Certified Quality" },
  { icon: Award, text: `${companyInfo.yearsInBusiness}+ Years Trusted` },
  { icon: Truck, text: "Pan-India Delivery" },
];

export default function Hero() {
  const sectionRef = useRef<HTMLElement>(null);

  /* ── Parallax on scroll ── */
  const { scrollY } = useScroll();
  const rawBgY = useTransform(scrollY, [0, 600], [0, 80]);
  const bgY = useSpring(rawBgY, { stiffness: 60, damping: 20 });
  const rawTextY = useTransform(scrollY, [0, 600], [0, 50]);
  const textY = useSpring(rawTextY, { stiffness: 60, damping: 20 });

  /* ── Mouse-tracking orb ── */
  const orbX = useMotionValue(0);
  const orbY = useMotionValue(0);
  const springOrbX = useSpring(orbX, { stiffness: 40, damping: 25 });
  const springOrbY = useSpring(orbY, { stiffness: 40, damping: 25 });
  const springOrbX2 = useTransform(springOrbX, (v) => -v * 0.5);
  const springOrbY2 = useTransform(springOrbY, (v) => -v * 0.5);

  useEffect(() => {
    const onMove = (e: MouseEvent) => {
      const rect = sectionRef.current?.getBoundingClientRect();
      if (!rect) return;
      orbX.set((e.clientX - rect.left - rect.width / 2) * 0.06);
      orbY.set((e.clientY - rect.top - rect.height / 2) * 0.06);
    };
    window.addEventListener("mousemove", onMove);
    return () => window.removeEventListener("mousemove", onMove);
  }, [orbX, orbY]);

  return (
    <section
      ref={sectionRef}
      id="home"
      className="relative min-h-screen flex items-center justify-center overflow-hidden bg-[#030712]"
    >
      {/* ── Background image layer with parallax ── */}
      <motion.div className="absolute inset-0" style={{ y: bgY }}>
        <img
          src="/images/hero-bg.png"
          alt=""
          className="absolute inset-0 w-full h-full object-cover"
        />
      </motion.div>

      {/* ── Dark overlay for text readability ── */}
      <div className="absolute inset-0 bg-black/60 pointer-events-none" />
      <div className="absolute inset-0 bg-gradient-to-b from-[#030712]/80 via-transparent to-[#030712] pointer-events-none" />

      {/* ── Subtle animated orbs (on top of overlay for depth) ── */}
      <motion.div
        className="orb-1 absolute top-[15%] left-[20%] w-[520px] h-[520px] rounded-full pointer-events-none"
        style={{
          x: springOrbX,
          y: springOrbY,
          background:
            "radial-gradient(circle, rgba(249,115,22,0.10) 0%, rgba(249,115,22,0.03) 50%, transparent 70%)",
          filter: "blur(60px)",
        }}
      />
      <motion.div
        className="orb-2 absolute bottom-[10%] right-[15%] w-[400px] h-[400px] rounded-full pointer-events-none"
        style={{
          x: springOrbX2,
          y: springOrbY2,
          background:
            "radial-gradient(circle, rgba(234,88,12,0.08) 0%, transparent 70%)",
          filter: "blur(80px)",
        }}
      />

      {/* Bottom fade to page background */}
      <div className="absolute bottom-0 left-0 right-0 h-40 bg-gradient-to-t from-[#030712] to-transparent pointer-events-none" />

      {/* ── Content (parallax offset) ── */}
      <motion.div
        style={{ y: textY }}
        className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-24 pb-20"
      >
        <div className="max-w-4xl mx-auto text-center">

          {/* Badge */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, ease: "easeOut" }}
            className="inline-flex items-center gap-2 bg-orange-500/10 border border-orange-500/25 text-orange-400 text-sm font-medium px-4 py-1.5 rounded-full mb-8"
          >
            <span className="w-1.5 h-1.5 bg-orange-400 rounded-full animate-pulse" />
            Est. {companyInfo.established} · Rewari, Haryana
          </motion.div>

          {/* ── Word-stagger headline ── */}
          <h1
            className="text-5xl sm:text-6xl lg:text-7xl font-extrabold leading-tight tracking-tight mb-6"
            style={{ perspective: "800px" }}
          >
            {headlineWords.map((word, i) => (
              <motion.span
                key={word}
                custom={i}
                initial="hidden"
                animate="visible"
                variants={wordVariants}
                className={`inline-block mr-[0.25em] ${
                  accentWords.has(word)
                    ? "text-transparent bg-clip-text bg-gradient-to-r from-orange-400 to-orange-500"
                    : "text-white"
                }`}
              >
                {word}
              </motion.span>
            ))}
          </h1>

          {/* Subtitle */}
          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.75 }}
            className="text-gray-400 text-lg sm:text-xl max-w-2xl mx-auto mb-10 leading-relaxed"
          >
            {companyInfo.heroSubtitle}
          </motion.p>

          {/* CTA Buttons */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.9 }}
            className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-14"
          >
            <Button href="#products" size="lg">
              Explore Products
              <ArrowRight className="w-5 h-5" />
            </Button>
            <Button href="/quote" size="lg" variant="outline">
              Request a Quote
            </Button>
          </motion.div>

          {/* Trust Badges */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 1.1 }}
            className="flex flex-wrap items-center justify-center gap-6"
          >
            {trustBadges.map(({ icon: Icon, text }) => (
              <div key={text} className="flex items-center gap-2 text-gray-500 text-sm">
                <Icon className="w-4 h-4 text-orange-400/70" />
                <span>{text}</span>
              </div>
            ))}
          </motion.div>
        </div>
      </motion.div>

      {/* Scroll indicator */}
      <motion.a
        href="#stats"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1, y: [0, 8, 0] }}
        transition={{ duration: 1.6, delay: 1.4, repeat: Infinity, ease: "easeInOut" }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 text-gray-600 hover:text-gray-400 transition-colors"
        aria-label="Scroll down"
      >
        <ChevronDown className="w-6 h-6" />
      </motion.a>
    </section>
  );
}
