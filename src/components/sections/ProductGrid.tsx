"use client";

import { useRef, useCallback } from "react";
import { motion, useInView } from "framer-motion";
import {
  Grid,
  Layout,
  Layers,
  Expand,
  LayoutGrid,
  Cable,
  ArrowRight,
} from "lucide-react";
import Link from "next/link";
import { products, companyInfo } from "@/data/siteData";
import Button from "@/components/ui/Button";

const iconMap: Record<string, React.ElementType> = {
  Grid,
  Layout,
  Layers,
  Expand,
  LayoutGrid,
  Cable,
};

const cardVariants = {
  hidden: { opacity: 0, y: 40 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: {
      type: "spring" as const,
      stiffness: 100,
      damping: 20,
      delay: i * 0.08,
    },
  }),
};

function ProductCard({
  product,
  i,
  isInView,
}: {
  product: (typeof products)[0];
  i: number;
  isInView: boolean;
}) {
  const cardRef = useRef<HTMLDivElement>(null);
  const Icon = iconMap[product.icon] || Grid;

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
      className="card-spotlight group relative bg-gray-900/80 border border-gray-800 rounded-sm overflow-hidden hover:border-orange-500/40 transition-colors duration-300 hover:shadow-[0_0_32px_-4px_rgba(249,115,22,0.15)]"
    >
      <Link href={`/products/${product.slug}`} className="block">
        {/* Top color bar */}
        <div className="h-px w-full bg-gradient-to-r from-orange-500 to-orange-400 transform origin-left scale-x-0 group-hover:scale-x-100 transition-transform duration-500 ease-out" />

        <div className="relative z-10 p-6">
          {/* Icon */}
          <motion.div
            whileHover={{ scale: 1.15, rotate: -6 }}
            transition={{ type: "spring", stiffness: 260, damping: 16 }}
            className="w-12 h-12 bg-orange-500/10 border border-orange-500/20 rounded-sm flex items-center justify-center mb-4 group-hover:bg-orange-500 group-hover:border-orange-500 transition-colors duration-300"
          >
            <Icon className="w-6 h-6 text-orange-400 group-hover:text-white transition-colors duration-300" />
          </motion.div>

          {/* Content */}
          <h3 className="text-white font-bold text-lg mb-2 group-hover:text-orange-400 transition-colors duration-200">
            {product.name}
          </h3>
          <p className="text-gray-400 text-sm leading-relaxed mb-4">
            {product.description}
          </p>

          {/* Tags */}
          <div className="flex flex-wrap gap-2 mb-4">
            {product.tags.map((tag) => (
              <span
                key={tag}
                className="text-xs bg-gray-800/80 text-gray-400 px-2.5 py-1 rounded-sm border border-gray-700/60"
              >
                {tag}
              </span>
            ))}
          </div>

          {/* CTA */}
          <div className="flex items-center gap-1 text-orange-400 text-sm font-medium opacity-0 group-hover:opacity-100 transition-opacity duration-200">
            <span>More</span>
            <ArrowRight className="w-4 h-4" />
          </div>
        </div>
      </Link>
    </motion.div>
  );
}

export default function ProductGrid() {
  const headerRef = useRef(null);
  const isInView = useInView(headerRef, { once: true, margin: "-80px" });

  return (
    <section id="products" className="pt-14 pb-24 bg-[#030712]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-16" ref={headerRef}>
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
            What We Manufacture
          </motion.h2>
          <motion.p
            initial={{ opacity: 0 }}
            animate={isInView ? { opacity: 1 } : {}}
            transition={{ delay: 0.2 }}
            className="text-gray-400 text-base"
          >
            From standard patterns to fully customized solutions, we deliver
            with precision.
          </motion.p>
        </div>

        {/* Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {products.map((product, i) => (
            <ProductCard
              key={product.id}
              product={product}
              i={i}
              isInView={isInView}
            />
          ))}
        </div>

        <div className="text-center mt-12">
          <Button
            href={`mailto:${companyInfo.contact.email}`}
            variant="outline"
            size="lg"
          >
            Request Custom Specifications
          </Button>
        </div>
      </div>
    </section>
  );
}
