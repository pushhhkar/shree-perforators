"use client";

import { useRef, useCallback } from "react";
import { motion, useInView } from "framer-motion";
import {
  MapPin,
  Phone,
  Mail,
  Globe,
  Building2,
  MessageCircle,
  ArrowRight,
  ExternalLink,
} from "lucide-react";
import { locations, sisterSites, companyInfo } from "@/data/siteData";
import Button from "@/components/ui/Button";

/* ── Staggered card animation ── */
const cardVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: {
      type: "spring" as const,
      stiffness: 100,
      damping: 20,
      delay: i * 0.1,
    },
  }),
};

/* ── Location card with spotlight ── */
function LocationCard({
  location,
  index,
  isInView,
}: {
  location: (typeof locations)[0];
  index: number;
  isInView: boolean;
}) {
  const cardRef = useRef<HTMLDivElement>(null);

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

  const phones = location.mobile.split(", ");

  return (
    <motion.div
      ref={cardRef}
      custom={index}
      initial="hidden"
      animate={isInView ? "visible" : "hidden"}
      variants={cardVariants}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className="card-spotlight group glass border border-gray-800 rounded-sm overflow-hidden hover:border-orange-500/30 transition-colors duration-300"
    >
      {/* Top accent */}
      <div className="h-px w-full bg-gradient-to-r from-orange-500 to-orange-400 origin-left scale-x-0 group-hover:scale-x-100 transition-transform duration-500 ease-out" />

      <div className="relative z-10 p-6">
        {/* Company name */}
        <div className="flex items-center gap-3 mb-5">
          <div className="w-10 h-10 bg-orange-500/10 border border-orange-500/20 rounded-sm flex items-center justify-center shrink-0">
            <Building2 className="w-5 h-5 text-orange-400" />
          </div>
          <h3 className="text-white font-bold text-base tracking-wide">
            {location.name}
          </h3>
        </div>

        {/* Details */}
        <div className="space-y-4">
          {/* Address */}
          <div className="flex gap-3">
            <MapPin className="w-4 h-4 text-orange-400/70 mt-1 shrink-0" />
            <p className="text-gray-400 text-sm leading-relaxed whitespace-pre-line">
              {location.address}
            </p>
          </div>

          {/* Mobile */}
          <div className="flex gap-3">
            <Phone className="w-4 h-4 text-orange-400/70 mt-0.5 shrink-0" />
            <div className="flex flex-wrap gap-x-3 gap-y-1">
              {phones.map((phone) => (
                <a
                  key={phone}
                  href={`tel:${phone.replace(/\s/g, "")}`}
                  className="text-gray-400 hover:text-orange-400 text-sm transition-colors"
                >
                  {phone.trim()}
                </a>
              ))}
            </div>
          </div>

          {/* Email */}
          <div className="flex gap-3">
            <Mail className="w-4 h-4 text-orange-400/70 mt-0.5 shrink-0" />
            <a
              href={`mailto:${location.email}`}
              className="text-gray-400 hover:text-orange-400 text-sm transition-colors break-all"
            >
              {location.email}
            </a>
          </div>
        </div>
      </div>
    </motion.div>
  );
}

/* ── Main component ── */
export default function ContactContent() {
  const locRef = useRef(null);
  const locInView = useInView(locRef, { once: true, margin: "-60px" });

  const ctaRef = useRef(null);
  const ctaInView = useInView(ctaRef, { once: true, margin: "-60px" });

  const sisterRef = useRef(null);
  const sisterInView = useInView(sisterRef, { once: true, margin: "-60px" });

  return (
    <>
      {/* ── CTA Banner ── */}
      <section className="py-16 bg-[#030712]" ref={ctaRef}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={ctaInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6 }}
            className="relative bg-gradient-to-br from-orange-600 to-orange-700 rounded-sm overflow-hidden p-10 sm:p-14 text-center"
          >
            {/* Perforated dot pattern */}
            <div
              className="absolute inset-0 opacity-10"
              style={{
                backgroundImage: `url("data:image/svg+xml,%3Csvg width='40' height='40' viewBox='0 0 40 40' xmlns='http://www.w3.org/2000/svg'%3E%3Ccircle cx='20' cy='20' r='3' fill='%23ffffff'/%3E%3C/svg%3E")`,
                backgroundSize: "40px 40px",
              }}
            />
            <div className="relative z-10">
              <h2 className="text-3xl sm:text-4xl font-extrabold text-white mb-3">
                Ready to Start Your Project?
              </h2>
              <p className="text-orange-100 text-lg mb-8 max-w-xl mx-auto">
                Get a free quote tailored to your specifications. Our engineers
                respond within 24 hours.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Button
                  href="/enquiry"
                  size="lg"
                  className="bg-black text-orange-500 hover:bg-gray-100 border-0"
                >
                  Send Enquiry
                  <ArrowRight className="w-5 h-5" />
                </Button>
                <Button
                  href={companyInfo.contact.whatsapp}
                  size="lg"
                  className="bg-[#25D366] hover:bg-[#20bd5a] border-0 text-white"
                >
                  <MessageCircle className="w-5 h-5" />
                  WhatsApp Us
                </Button>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* ── Single Office ── */}
      <section className="py-20 bg-gray-900/40" ref={locRef}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Section header */}
          <div className="text-center max-w-2xl mx-auto mb-14">
            <motion.span
              initial={{ opacity: 0 }}
              animate={locInView ? { opacity: 1 } : {}}
              className="inline-block text-orange-400 text-sm font-semibold uppercase tracking-widest mb-3"
            >
              Our Office
            </motion.span>
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              animate={locInView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 0.1 }}
              className="text-3xl lg:text-4xl font-extrabold text-white mb-4"
            >
              Kissan Perforators
            </motion.h2>
            <motion.p
              initial={{ opacity: 0 }}
              animate={locInView ? { opacity: 1 } : {}}
              transition={{ delay: 0.2 }}
              className="text-gray-400 text-base"
            >
              Visit us at our facility in Rewari, Haryana.
            </motion.p>
          </div>

          {/* Single Card */}
          <div className="max-w-xl mx-auto">
            {locations.slice(0, 1).map((loc, i) => (
              <LocationCard
                key={loc.name}
                location={loc}
                index={i}
                isInView={locInView}
              />
            ))}
          </div>
        </div>
      </section>

      {/* ── Google Map Embed ── */}
      <section className="bg-[#030712]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
          <div className="rounded-sm overflow-hidden border border-gray-800">
            <iframe
              title="Kissan Perforators — Kissan Vatika, Konsiwas Road, Rewari, Haryana"
              src="https://maps.google.com/maps?q=Kissan+Vatika,+Konsiwas+Road,+Rewari,+Haryana+123401&t=&z=15&ie=UTF8&iwloc=&output=embed"
              width="100%"
              height="400"
              style={{ border: 0, filter: "invert(90%) hue-rotate(180deg) brightness(0.9) contrast(1.1)" }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>
        </div>
      </section>

      {/* ── Sister Websites ── */}
      <section className="py-16 bg-gray-900/30" ref={sisterRef}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={sisterInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.5 }}
            className="glass border border-gray-800 rounded-sm p-8 sm:p-10"
          >
            <div className="flex items-center gap-3 mb-6">
              <div className="w-10 h-10 bg-orange-500/10 border border-orange-500/20 rounded-sm flex items-center justify-center">
                <Globe className="w-5 h-5 text-orange-400" />
              </div>
              <div>
                <h3 className="text-white font-bold text-lg">
                  Our Sister Websites
                </h3>
                <p className="text-gray-500 text-xs">
                  Explore our group&apos;s dedicated product portals
                </p>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              {sisterSites.map((site) => (
                <a
                  key={site.label}
                  href={site.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex items-center gap-2.5 bg-gray-900/60 border border-gray-800/60 rounded-sm px-4 py-3 hover:border-orange-500/30 hover:bg-orange-500/5 transition-all duration-200"
                >
                  <ExternalLink className="w-3.5 h-3.5 text-gray-600 group-hover:text-orange-400 transition-colors shrink-0" />
                  <span className="text-gray-400 group-hover:text-orange-400 text-sm transition-colors truncate">
                    {site.label}
                  </span>
                </a>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      {/* ── Quick Contact Strip ── */}
      <section className="py-12 bg-[#030712] border-t border-gray-800/40">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col lg:flex-row items-center justify-between gap-6">
            <div>
              <h3 className="text-white font-bold text-lg mb-1">
                Have a quick question?
              </h3>
              <p className="text-gray-500 text-sm">
                Call us directly or drop an email — we&apos;re here to help.
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-4">
              <a
                href="tel:+919416069223"
                className="flex items-center gap-2 bg-gray-900 border border-gray-800 rounded-sm px-5 py-3 text-gray-300 hover:border-orange-500/40 hover:text-orange-400 transition-all text-sm"
              >
                <Phone className="w-4 h-4" />
                +91 9416069223
              </a>
              <a
                href="mailto:kissanperforators1@rediffmail.com"
                className="flex items-center gap-2 bg-gray-900 border border-gray-800 rounded-sm px-5 py-3 text-gray-300 hover:border-orange-500/40 hover:text-orange-400 transition-all text-sm"
              >
                <Mail className="w-4 h-4" />
                kissanperforators1@rediffmail.com
              </a>
              <a
                href={companyInfo.contact.whatsapp}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 bg-[#25D366]/10 border border-[#25D366]/20 rounded-sm px-5 py-3 text-[#25D366] hover:bg-[#25D366]/20 transition-all text-sm"
              >
                <MessageCircle className="w-4 h-4" />
                WhatsApp
              </a>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
