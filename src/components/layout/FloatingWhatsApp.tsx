"use client";

import { MessageCircle } from "lucide-react";
import { companyInfo } from "@/data/siteData";

export default function FloatingWhatsApp() {
  return (
    <a
      href={companyInfo.contact.whatsapp}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat on WhatsApp"
      className="fixed bottom-6 right-6 z-50 group flex items-center gap-2"
    >
      {/* Tooltip */}
      <span className="hidden sm:block bg-gray-900 text-white text-xs font-medium px-3 py-1.5 rounded-sm opacity-0 group-hover:opacity-100 transition-all duration-200 translate-x-2 group-hover:translate-x-0 shadow-lg whitespace-nowrap">
        Chat with us
      </span>

      {/* Button */}
      <div className="relative bg-[#25D366] hover:bg-[#20bd5a] text-white p-3.5 rounded-full shadow-xl hover:shadow-[#25D366]/40 hover:shadow-2xl transition-all duration-200 hover:scale-110">
        <MessageCircle className="w-6 h-6" fill="white" />
        {/* Ping animation */}
        <span className="absolute top-0 right-0 w-3 h-3 bg-[#25D366] rounded-full animate-ping opacity-75" />
        <span className="absolute top-0 right-0 w-3 h-3 bg-[#25D366] rounded-full" />
      </div>
    </a>
  );
}
