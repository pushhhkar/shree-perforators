"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { CheckCircle2, Users, MapPin } from "lucide-react";
import { companyInfo } from "@/data/siteData";
import Button from "@/components/ui/Button";

const highlights = [
  "State-of-the-art CNC punching and laser cutting machinery",
  "In-house quality control with dimensional accuracy checks",
  "Custom perforation patterns, gauges, and materials",
  "Timely delivery with reliable pan-India logistics",
  "Dedicated technical support from inquiry to delivery",
];

export default function About() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section id="about" className="py-24 bg-gray-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-16 items-center" ref={ref}>
          {/* Left: Text */}
          <div>
            <motion.span
              initial={{ opacity: 0, x: -20 }}
              animate={isInView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.5 }}
              className="inline-block text-orange-400 text-sm font-semibold uppercase tracking-widest mb-3"
            >
              About Us
            </motion.span>

            <motion.h2
              initial={{ opacity: 0, x: -20 }}
              animate={isInView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="text-4xl lg:text-5xl font-extrabold text-white mb-6 leading-tight"
            >
              India's Trusted Name in{" "}
              <span className="text-orange-400">Metal Perforation</span>
            </motion.h2>

            <motion.p
              initial={{ opacity: 0 }}
              animate={isInView ? { opacity: 1 } : {}}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="text-gray-400 text-base leading-relaxed mb-8"
            >
              Founded in {companyInfo.established}, {companyInfo.name} has grown from a small
              workshop to one of India's most reliable perforated metal manufacturers. With
              facilities in {companyInfo.plants.join(" and ")}, we serve clients across
              automotive, pharma, construction, and food processing sectors.
            </motion.p>

            {/* Highlights */}
            <motion.ul
              initial={{ opacity: 0 }}
              animate={isInView ? { opacity: 1 } : {}}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="space-y-3 mb-8"
            >
              {highlights.map((item) => (
                <li key={item} className="flex items-start gap-3">
                  <CheckCircle2 className="w-5 h-5 text-orange-400 mt-0.5 shrink-0" />
                  <span className="text-gray-300 text-sm">{item}</span>
                </li>
              ))}
            </motion.ul>

            <Button href="/contact">Talk to Our Experts</Button>
          </div>

          {/* Right: Cards */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="grid grid-cols-1 sm:grid-cols-2 gap-4"
          >
            {/* Leadership card */}
            <div className="sm:col-span-2 bg-gray-800/50 border border-gray-700 rounded-sm p-6">
              <div className="flex items-center gap-2 mb-4">
                <Users className="w-5 h-5 text-orange-400" />
                <span className="text-white font-semibold text-sm">Leadership</span>
              </div>
              <div className="grid grid-cols-2 gap-4">
                {companyInfo.leadership.map((person) => (
                  <div key={person.name}>
                    <div className="w-10 h-10 bg-orange-500/20 border border-orange-500/30 rounded-sm flex items-center justify-center mb-2">
                      <span className="text-orange-400 font-bold text-sm">
                        {person.name.split(" ")[1][0]}
                      </span>
                    </div>
                    <p className="text-white font-semibold text-sm">{person.name}</p>
                    <p className="text-gray-400 text-xs">{person.role}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* Plants */}
            {companyInfo.plants.map((plant, i) => (
              <div
                key={plant}
                className="bg-gray-800/50 border border-gray-700 rounded-sm p-5"
              >
                <MapPin className="w-5 h-5 text-orange-400 mb-3" />
                <p className="text-white font-semibold text-sm mb-1">
                  Plant {i + 1}
                </p>
                <p className="text-gray-400 text-xs">{plant}</p>
              </div>
            ))}

            {/* Est. Year */}
            <div className="sm:col-span-2 bg-gradient-to-r from-orange-500/10 to-orange-600/5 border border-orange-500/20 rounded-sm p-5 text-center">
              <p className="text-orange-400 text-4xl font-extrabold">{companyInfo.established}</p>
              <p className="text-gray-400 text-sm mt-1">Year of Establishment</p>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
