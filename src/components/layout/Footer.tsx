import { Phone, Mail, MapPin, ArrowRight } from "lucide-react";
import Link from "next/link";
import { companyInfo, navLinks, products } from "@/data/siteData";

export default function Footer() {
  return (
    <footer className="bg-gray-950 border-t border-gray-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
          {/* Brand */}
          <div className="lg:col-span-1">
            <Link href="/" className="flex items-center gap-2.5 mb-4">
              <div className="w-9 h-9 rounded-full overflow-hidden shrink-0">
                <img
                  src="/logo.png"
                  alt="Kissan Perforators Logo"
                  className="w-full h-full object-cover"
                />
              </div>
              <div>
                <span className="text-white font-bold text-lg leading-none block">Kissan</span>
                <span className="text-orange-400 font-semibold text-xs tracking-widest uppercase leading-none">
                  Perforators
                </span>
              </div>
            </Link>
            <p className="text-gray-400 text-sm leading-relaxed mb-4">
              Precision perforated metal solutions since {companyInfo.established}. Trusted by
              industries across India for over {companyInfo.yearsInBusiness} years.
            </p>
            <p className="text-gray-500 text-xs">
              Plants: {companyInfo.plants.join(" & ")}
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-white font-semibold mb-4 text-sm uppercase tracking-wider">
              Quick Links
            </h4>
            <ul className="space-y-2">
              {navLinks.map((link) => (
                <li key={link.label}>
                  <Link
                    href={link.href}
                    className="text-gray-400 hover:text-orange-400 text-sm flex items-center gap-1.5 transition-colors group"
                  >
                    <ArrowRight className="w-3 h-3 opacity-0 group-hover:opacity-100 transition-opacity" />
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Products */}
          <div>
            <h4 className="text-white font-semibold mb-4 text-sm uppercase tracking-wider">
              Products
            </h4>
            <ul className="space-y-2">
              {products.map((p) => (
                <li key={p.id}>
                  <Link
                    href="/products"
                    className="text-gray-400 hover:text-orange-400 text-sm flex items-center gap-1.5 transition-colors group"
                  >
                    <ArrowRight className="w-3 h-3 opacity-0 group-hover:opacity-100 transition-opacity" />
                    {p.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="text-white font-semibold mb-4 text-sm uppercase tracking-wider">
              Contact Us
            </h4>
            <ul className="space-y-3">
              <li className="flex gap-3">
                <MapPin className="w-4 h-4 text-orange-400 mt-0.5 shrink-0" />
                <span className="text-gray-400 text-sm leading-snug">
                  {companyInfo.contact.address}
                </span>
              </li>
              {companyInfo.contact.phones.map((phone) => (
                <li key={phone} className="flex gap-3">
                  <Phone className="w-4 h-4 text-orange-400 shrink-0" />
                  <a
                    href={`tel:${phone.replace(/\s/g, "")}`}
                    className="text-gray-400 hover:text-orange-400 text-sm transition-colors"
                  >
                    {phone}
                  </a>
                </li>
              ))}
              <li className="flex gap-3">
                <Mail className="w-4 h-4 text-orange-400 shrink-0" />
                <a
                  href={`mailto:${companyInfo.contact.email}`}
                  className="text-gray-400 hover:text-orange-400 text-sm transition-colors break-all"
                >
                  {companyInfo.contact.email}
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* ── Trust Badges ── */}
        <div className="mt-10 pt-8 border-t border-gray-800/60 flex justify-center">
          <img
            src="/trust-badges.png"
            alt="Best Quality Guaranteed · Quality Reliability Service · Make In India"
            className="h-20 sm:h-24 object-contain opacity-90 hover:opacity-100 transition-all duration-300 mix-blend-screen invert grayscale brightness-125"
          />
        </div>

        <div className="mt-6 pt-6 border-t border-gray-800 flex flex-col sm:flex-row justify-between items-center gap-3">
          <p className="text-gray-500 text-xs">
            © {new Date().getFullYear()} {companyInfo.name}. All rights reserved.
          </p>
          <p className="text-gray-600 text-xs">
            Est. {companyInfo.established} · {companyInfo.plants[0]}
          </p>
        </div>
      </div>
    </footer>
  );
}
