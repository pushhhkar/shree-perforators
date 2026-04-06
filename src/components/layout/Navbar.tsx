"use client";

import { useState, useRef } from "react";
import { Menu, X, Shield, Smartphone } from "lucide-react";
import {
  motion,
  useScroll,
  useMotionValueEvent,
  AnimatePresence,
} from "framer-motion";
import Link from "next/link";
import { navLinks } from "@/data/siteData";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [hidden, setHidden] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const lastY = useRef(0);

  const { scrollY } = useScroll();

  useMotionValueEvent(scrollY, "change", (y) => {
    setScrolled(y > 20);
    if (y < 60) {
      setHidden(false);
    } else if (y > lastY.current + 6) {
      setHidden(true);
      setIsOpen(false);
    } else if (y < lastY.current - 6) {
      setHidden(false);
    }
    lastY.current = y;
  });

  return (
    <motion.header
      animate={hidden ? "hidden" : "visible"}
      variants={{
        visible: { y: 0, transition: { type: "spring", stiffness: 260, damping: 30 } },
        hidden: { y: "-110%", transition: { type: "spring", stiffness: 260, damping: 30 } },
      }}
      className={`fixed top-0 left-0 right-0 z-50 transition-colors duration-300 ${scrolled ? "glass-dark shadow-lg shadow-black/30" : "bg-transparent"}`}
    >
      {/* ── Top Brand Bar ── */}
      <div className="hidden lg:block border-b border-gray-800/40">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between h-8">
          <span className="text-gray-500 text-[11px] tracking-wide font-medium italic">
            Achieve, Develop, Accept Challenges
          </span>
          <div className="flex items-center gap-5">
            <span className="flex items-center gap-1.5 text-gray-500 text-[11px] tracking-wide hover:text-orange-400 transition-colors cursor-pointer">
              <Smartphone className="w-3 h-3" />
              Get Our App
            </span>
          </div>
        </div>
      </div>

      {/* ── Main Nav ── */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 md:h-[60px]">

          {/* Logo */}
          <Link href="/" className="flex items-center gap-2.5 group">
            <motion.div
              whileHover={{ scale: 1.08 }}
              transition={{ type: "spring", stiffness: 300, damping: 15 }}
              className="w-9 h-9 rounded-full overflow-hidden shrink-0"
            >
              <img
                src="/logo.png"
                alt="Kissan Perforators Logo"
                className="w-full h-full object-cover"
              />
            </motion.div>
            <div>
              <span className="text-white font-bold text-lg leading-none block">Kissan</span>
              <span className="text-orange-400 font-semibold text-[10px] tracking-widest uppercase leading-none">
                Perforators
              </span>
            </div>
          </Link>

          {/* Desktop Nav */}
          <nav className="hidden lg:flex items-center gap-0.5">
            {navLinks.map((link) => (
              <Link
                key={link.label}
                href={link.href}
                className="relative text-gray-400 hover:text-white px-3 py-2 text-[13px] font-medium uppercase tracking-wider transition-colors rounded-sm group"
              >
                <span
                  aria-hidden
                  className="absolute bottom-1 left-3 right-3 h-px bg-orange-500 scale-x-0 group-hover:scale-x-100 transition-transform duration-250 origin-left"
                />
                {link.label}
              </Link>
            ))}
          </nav>

          {/* Mobile toggle */}
          <button
            className="lg:hidden text-white p-2 rounded-sm hover:bg-white/10 transition-colors"
            onClick={() => setIsOpen(!isOpen)}
            aria-label="Toggle menu"
          >
            <AnimatePresence mode="wait" initial={false}>
              <motion.span
                key={isOpen ? "close" : "open"}
                initial={{ rotate: -90, opacity: 0 }}
                animate={{ rotate: 0, opacity: 1 }}
                exit={{ rotate: 90, opacity: 0 }}
                transition={{ duration: 0.15 }}
                className="block"
              >
                {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
              </motion.span>
            </AnimatePresence>
          </button>
        </div>
      </div>

      {/* ── Mobile menu ── */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            key="mobile-menu"
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ type: "spring", stiffness: 200, damping: 28 }}
            className="lg:hidden glass-dark border-t border-gray-800/60 overflow-hidden"
          >
            {/* Brand info on mobile */}
            <div className="px-6 pt-4 pb-2 border-b border-gray-800/40">
              <p className="text-gray-500 text-[11px] italic mb-1">
                Achieve, Develop, Accept Challenges
              </p>
            </div>

            <nav className="flex flex-col px-4 py-3 gap-0.5">
              {navLinks.map((link, i) => (
                <motion.div
                  key={link.label}
                  initial={{ opacity: 0, x: -12 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.04 }}
                >
                  <Link
                    href={link.href}
                    onClick={() => setIsOpen(false)}
                    className="block text-gray-300 hover:text-white px-4 py-2.5 text-sm font-medium uppercase tracking-wider transition-colors rounded-sm hover:bg-white/5"
                  >
                    {link.label}
                  </Link>
                </motion.div>
              ))}
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  );
}
