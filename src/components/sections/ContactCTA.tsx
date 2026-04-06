"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { Phone, Mail, MapPin, MessageCircle, ArrowRight } from "lucide-react";
import { companyInfo } from "@/data/siteData";
import Button from "@/components/ui/Button";

export default function ContactCTA() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section id="contact" className="py-24 bg-gray-950">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8" ref={ref}>
        {/* CTA Banner */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="relative bg-gradient-to-br from-orange-600 to-orange-700 rounded-sm overflow-hidden mb-16 p-10 sm:p-14 text-center"
        >
          {/* Background pattern */}
          <div
            className="absolute inset-0 opacity-10"
            style={{
              backgroundImage: `url("data:image/svg+xml,%3Csvg width='40' height='40' viewBox='0 0 40 40' xmlns='http://www.w3.org/2000/svg'%3E%3Ccircle cx='20' cy='20' r='3' fill='%23ffffff'/%3E%3C/svg%3E")`,
              backgroundSize: "40px 40px",
            }}
          />
          <div className="relative z-10">
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white mb-4">
              Ready to Start Your Project?
            </h2>
            <p className="text-orange-100 text-lg mb-8 max-w-xl mx-auto">
              Get a free quote tailored to your specifications. Our engineers respond within 24 hours.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button
                href="/enquiry"
                size="lg"
                className="bg-black text-orange-600 hover:bg-gray-100 border-0"
              >
                Send a Quote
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

        {/* Contact Details Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {/* Address */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 0.2 }}
            className="bg-gray-900 border border-gray-800 rounded-sm p-6"
          >
            <div className="w-10 h-10 bg-orange-500/10 border border-orange-500/20 rounded-sm flex items-center justify-center mb-4">
              <MapPin className="w-5 h-5 text-orange-400" />
            </div>
            <h3 className="text-white font-semibold mb-2">Our Address</h3>
            <p className="text-gray-400 text-sm leading-relaxed">
              {companyInfo.contact.address}
            </p>
          </motion.div>

          {/* Phone */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 0.3 }}
            className="bg-gray-900 border border-gray-800 rounded-sm p-6"
          >
            <div className="w-10 h-10 bg-orange-500/10 border border-orange-500/20 rounded-sm flex items-center justify-center mb-4">
              <Phone className="w-5 h-5 text-orange-400" />
            </div>
            <h3 className="text-white font-semibold mb-2">Call Us</h3>
            <div className="space-y-1.5">
              {companyInfo.contact.phones.map((phone) => (
                <a
                  key={phone}
                  href={`tel:${phone.replace(/\s/g, "")}`}
                  className="block text-gray-400 hover:text-orange-400 text-sm transition-colors"
                >
                  {phone}
                </a>
              ))}
            </div>
          </motion.div>

          {/* Email */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 0.4 }}
            className="bg-gray-900 border border-gray-800 rounded-sm p-6"
          >
            <div className="w-10 h-10 bg-orange-500/10 border border-orange-500/20 rounded-sm flex items-center justify-center mb-4">
              <Mail className="w-5 h-5 text-orange-400" />
            </div>
            <h3 className="text-white font-semibold mb-2">Email Us</h3>
            <a
              href={`mailto:${companyInfo.contact.email}`}
              className="text-gray-400 hover:text-orange-400 text-sm transition-colors break-all"
            >
              {companyInfo.contact.email}
            </a>
            <p className="text-gray-600 text-xs mt-2">We reply within 24 hours</p>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
