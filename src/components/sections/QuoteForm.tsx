"use client";

import { useRef, useState, useCallback } from "react";
import { motion, useInView, AnimatePresence } from "framer-motion";
import {
  Send,
  Building2,
  User,
  Mail,
  Phone,
  FileText,
  ChevronDown,
  CheckCircle,
  AlertCircle,
  Ruler,
  Layers,
  Package,
  MapPin,
} from "lucide-react";
import { products, companyInfo } from "@/data/siteData";
import Button from "@/components/ui/Button";

/* ── Types ── */
interface FormData {
  companyName: string;
  contactPerson: string;
  email: string;
  phone: string;
  city: string;
  productCategory: string;
  material: string;
  thickness: string;
  sheetSize: string;
  holePattern: string;
  quantity: string;
  unit: string;
  applicationIndustry: string;
  additionalRequirements: string;
  drawingFile: File | null;
}

type FormStatus = "idle" | "submitting" | "success" | "error";

const initialFormData: FormData = {
  companyName: "",
  contactPerson: "",
  email: "",
  phone: "",
  city: "",
  productCategory: "",
  material: "",
  thickness: "",
  sheetSize: "",
  holePattern: "",
  quantity: "",
  unit: "sheets",
  applicationIndustry: "",
  additionalRequirements: "",
  drawingFile: null,
};

const materials = [
  "Stainless Steel (SS 304)",
  "Stainless Steel (SS 316)",
  "Mild Steel (MS)",
  "Galvanized Iron (GI)",
  "Aluminium",
  "Copper",
  "Brass",
  "Other",
];

const holePatterns = [
  "Round - Staggered",
  "Round - Straight",
  "Square - Staggered",
  "Square - Straight",
  "Slotted",
  "Hexagonal",
  "Decorative / Custom",
  "Not Sure — Need Guidance",
];

const units = ["sheets", "sq. ft.", "sq. m.", "running ft.", "kg"];

const industries = [
  "Automotive",
  "Acoustics & Sound",
  "Construction & Architecture",
  "Fabrication & Engineering",
  "Pharma & Chemical",
  "Food Processing",
  "Oil & Gas",
  "Water Treatment",
  "HVAC",
  "Other",
];

/* ── Shared field wrapper ── */
function FieldGroup({
  label,
  icon: Icon,
  required,
  children,
}: {
  label: string;
  icon: React.ElementType;
  required?: boolean;
  children: React.ReactNode;
}) {
  return (
    <div className="space-y-1.5">
      <label className="flex items-center gap-2 text-sm font-medium text-gray-300">
        <Icon className="w-4 h-4 text-orange-400/70" />
        {label}
        {required && <span className="text-orange-400">*</span>}
      </label>
      {children}
    </div>
  );
}

/* ── Reusable input styles ── */
const inputBase =
  "w-full bg-gray-900/60 border border-gray-700/60 rounded-sm px-4 py-3 text-white text-sm placeholder-gray-500 outline-none transition-all duration-200 focus:border-orange-500/60 focus:ring-1 focus:ring-orange-500/20 hover:border-gray-600";

const selectBase =
  "w-full bg-gray-900/60 border border-gray-700/60 rounded-sm px-4 py-3 text-sm outline-none transition-all duration-200 focus:border-orange-500/60 focus:ring-1 focus:ring-orange-500/20 hover:border-gray-600 appearance-none cursor-pointer";

/* ── Animated section divider ── */
function SectionDivider({
  title,
  subtitle,
  step,
}: {
  title: string;
  subtitle: string;
  step: number;
}) {
  return (
    <div className="flex items-center gap-4 pt-4 pb-2">
      <div className="flex items-center justify-center w-8 h-8 bg-orange-500/10 border border-orange-500/25 rounded-sm text-orange-400 text-sm font-bold shrink-0">
        {step}
      </div>
      <div className="flex-1">
        <h3 className="text-white font-semibold text-base">{title}</h3>
        <p className="text-gray-500 text-xs">{subtitle}</p>
      </div>
      <div className="flex-1 h-px bg-gradient-to-r from-gray-700/60 to-transparent" />
    </div>
  );
}

/* ── Main form component ── */
export default function QuoteForm() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-60px" });
  const [formData, setFormData] = useState<FormData>(initialFormData);
  const [status, setStatus] = useState<FormStatus>("idle");
  const [fileName, setFileName] = useState("");

  const handleChange = useCallback(
    (
      e: React.ChangeEvent<
        HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement
      >
    ) => {
      const { name, value } = e.target;
      setFormData((prev) => ({ ...prev, [name]: value }));
    },
    []
  );

  const handleFileChange = useCallback(
    (e: React.ChangeEvent<HTMLInputElement>) => {
      const file = e.target.files?.[0] || null;
      setFormData((prev) => ({ ...prev, drawingFile: file }));
      setFileName(file?.name || "");
    },
    []
  );

  const handleSubmit = useCallback(
    async (e: React.FormEvent<HTMLFormElement>) => {
      e.preventDefault();
      
      // Capture the form element immediately
      const formElement = e.currentTarget;
      
      setStatus("submitting");

      try {
        const submitData = new FormData(formElement);

        const response = await fetch("https://api.web3forms.com/submit", {
          method: "POST",
          body: submitData,
        });

        const data = await response.json();

        if (!response.ok || !data.success) {
          throw new Error(data.message || "Failed to send the inquiry.");
        }

        setStatus("success");
        setFormData(initialFormData);
        setFileName("");
        
        // Use the captured variable to reset the form
        formElement.reset(); 
      } catch (err) {
        console.error("Form submission error:", err);
        setStatus("error");
      }
    },
    []
  );

  return (
    <section className="pt-28 md:pt-32 pb-24 bg-[#030712] min-h-screen">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8" ref={ref}>
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto mb-14">
          <motion.span
            initial={{ opacity: 0 }}
            animate={isInView ? { opacity: 1 } : {}}
            transition={{ type: "spring", stiffness: 100, damping: 20 }}
            className="inline-block text-orange-400 text-sm font-semibold uppercase tracking-widest mb-3"
          >
            Request a Quote
          </motion.span>
          <motion.h1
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
            Get Your Custom Quote
          </motion.h1>
          <motion.p
            initial={{ opacity: 0 }}
            animate={isInView ? { opacity: 1 } : {}}
            transition={{ delay: 0.2 }}
            className="text-gray-400 text-base"
          >
            Fill in your specifications and our engineering team will respond
            with a detailed quotation within 24 hours.
          </motion.p>
        </div>

        {/* Form Card */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5, delay: 0.25 }}
          className="relative bg-gray-900/50 border border-gray-800 rounded-sm overflow-hidden"
        >
          {/* Top accent bar */}
          <div className="h-1 w-full bg-gradient-to-r from-orange-500 via-orange-400 to-orange-600" />

          {/* Perforated dot pattern overlay */}
          <div
            className="absolute inset-0 opacity-[0.025] pointer-events-none"
            style={{
              backgroundImage: `url("data:image/svg+xml,%3Csvg width='30' height='30' viewBox='0 0 30 30' xmlns='http://www.w3.org/2000/svg'%3E%3Ccircle cx='15' cy='15' r='2' fill='%23ffffff'/%3E%3C/svg%3E")`,
              backgroundSize: "30px 30px",
            }}
          />

          <form onSubmit={handleSubmit} className="relative z-10 p-6 sm:p-10">
            <input type="hidden" name="access_key" value="ec3d7147-5a60-48a8-bb83-61afdbb78b90" />
            {/* ── Section 1: Company Info ── */}
            <SectionDivider
              step={1}
              title="Company Information"
              subtitle="Tell us about your organization"
            />

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 mt-5">
              <FieldGroup
                label="Company Name"
                icon={Building2}
                required
              >
                <input
                  type="text"
                  name="companyName"
                  value={formData.companyName}
                  onChange={handleChange}
                  placeholder="e.g. Tata Projects Ltd."
                  className={inputBase}
                  required
                />
              </FieldGroup>

              <FieldGroup
                label="Contact Person"
                icon={User}
                required
              >
                <input
                  type="text"
                  name="contactPerson"
                  value={formData.contactPerson}
                  onChange={handleChange}
                  placeholder="Full name"
                  className={inputBase}
                  required
                />
              </FieldGroup>

              <FieldGroup label="Email Address" icon={Mail} required>
                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  placeholder="procurement@company.com"
                  className={inputBase}
                  required
                />
              </FieldGroup>

              <FieldGroup label="Phone Number" icon={Phone} required>
                <input
                  type="tel"
                  name="phone"
                  value={formData.phone}
                  onChange={handleChange}
                  placeholder="+91 98765 43210"
                  className={inputBase}
                  required
                />
              </FieldGroup>

              <FieldGroup label="City / Location" icon={MapPin}>
                <input
                  type="text"
                  name="city"
                  value={formData.city}
                  onChange={handleChange}
                  placeholder="e.g. Mumbai, Pune, Delhi"
                  className={inputBase}
                />
              </FieldGroup>
            </div>

            {/* ── Section 2: Product Specifications ── */}
            <SectionDivider
              step={2}
              title="Product Specifications"
              subtitle="Describe what you need"
            />

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 mt-5">
              <FieldGroup
                label="Product Category"
                icon={Package}
                required
              >
                <div className="relative">
                  <select
                    name="productCategory"
                    value={formData.productCategory}
                    onChange={handleChange}
                    className={`${selectBase} ${formData.productCategory ? "text-white" : "text-gray-500"}`}
                    required
                  >
                    <option value="" disabled className="text-white">
                      Select product
                    </option>
                    {products.map((p) => (
                      <option key={p.id} value={p.name} className="text-white">
                        {p.name}
                      </option>
                    ))}
                  </select>
                  <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-500 pointer-events-none" />
                </div>
              </FieldGroup>

              <FieldGroup label="Material" icon={Layers} required>
                <div className="relative">
                  <select
                    name="material"
                    value={formData.material}
                    onChange={handleChange}
                    className={`${selectBase} ${formData.material ? "text-white" : "text-gray-500"}`}
                    required
                  >
                    <option value="" disabled className="text-white">
                      Select material
                    </option>
                    {materials.map((m) => (
                      <option key={m} value={m} className="text-white">
                        {m}
                      </option>
                    ))}
                  </select>
                  <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-500 pointer-events-none" />
                </div>
              </FieldGroup>

              <FieldGroup label="Thickness (mm)" icon={Ruler}>
                <input
                  type="text"
                  name="thickness"
                  value={formData.thickness}
                  onChange={handleChange}
                  placeholder="e.g. 1.0, 1.5, 2.0"
                  className={inputBase}
                />
              </FieldGroup>

              <FieldGroup label="Sheet Size (mm)" icon={Ruler}>
                <input
                  type="text"
                  name="sheetSize"
                  value={formData.sheetSize}
                  onChange={handleChange}
                  placeholder="e.g. 1220 x 2440"
                  className={inputBase}
                />
              </FieldGroup>

              <FieldGroup label="Hole Pattern" icon={Layers}>
                <div className="relative">
                  <select
                    name="holePattern"
                    value={formData.holePattern}
                    onChange={handleChange}
                    className={`${selectBase} ${formData.holePattern ? "text-white" : "text-gray-500"}`}
                  >
                    <option value="" disabled className="text-white">
                      Select pattern
                    </option>
                    {holePatterns.map((p) => (
                      <option key={p} value={p} className="text-white">
                        {p}
                      </option>
                    ))}
                  </select>
                  <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-500 pointer-events-none" />
                </div>
              </FieldGroup>

              <div className="grid grid-cols-5 gap-3">
                <div className="col-span-3">
                  <FieldGroup label="Quantity" icon={Package} required>
                    <input
                      type="text"
                      name="quantity"
                      value={formData.quantity}
                      onChange={handleChange}
                      placeholder="e.g. 50"
                      className={inputBase}
                      required
                    />
                  </FieldGroup>
                </div>
                <div className="col-span-2">
                  <FieldGroup label="Unit" icon={Ruler}>
                    <div className="relative">
                      <select
                        name="unit"
                        value={formData.unit}
                        onChange={handleChange}
                        className={`${selectBase} text-white`}
                      >
                        {units.map((u) => (
                          <option key={u} value={u} className="text-white">
                            {u}
                          </option>
                        ))}
                      </select>
                      <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-500 pointer-events-none" />
                    </div>
                  </FieldGroup>
                </div>
              </div>
            </div>

            {/* ── Section 3: Application Details ── */}
            <SectionDivider
              step={3}
              title="Application Details"
              subtitle="Help us understand your use case"
            />

            <div className="grid grid-cols-1 gap-5 mt-5">
              <FieldGroup label="Industry / Application" icon={Building2}>
                <div className="relative">
                  <select
                    name="applicationIndustry"
                    value={formData.applicationIndustry}
                    onChange={handleChange}
                    className={`${selectBase} ${formData.applicationIndustry ? "text-white" : "text-gray-500"}`}
                  >
                    <option value="" disabled className="text-white">
                      Select industry
                    </option>
                    {industries.map((ind) => (
                      <option key={ind} value={ind} className="text-white">
                        {ind}
                      </option>
                    ))}
                  </select>
                  <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-500 pointer-events-none" />
                </div>
              </FieldGroup>

              <FieldGroup
                label="Additional Requirements"
                icon={FileText}
              >
                <textarea
                  name="additionalRequirements"
                  value={formData.additionalRequirements}
                  onChange={handleChange}
                  rows={4}
                  placeholder="Surface finish, tolerances, open area %, certifications needed, delivery timeline, etc."
                  className={`${inputBase} resize-none`}
                />
              </FieldGroup>

              {/* File upload */}
              <FieldGroup label="Upload Drawing (optional)" icon={FileText}>
                <label className="flex items-center gap-3 cursor-pointer">
                  <div className="px-4 py-2.5 bg-gray-800/80 border border-gray-700/60 rounded-sm text-gray-400 text-sm hover:border-orange-500/40 hover:text-orange-400 transition-colors">
                    Choose File
                  </div>
                  <span className="text-gray-500 text-sm truncate max-w-xs">
                    {fileName || "PDF, DWG, DXF, or image (max 10 MB)"}
                  </span>
                  <input
                    type="file"
                    name="drawingFile"
                    accept=".pdf,.dwg,.dxf,.png,.jpg,.jpeg"
                    onChange={handleFileChange}
                    className="sr-only"
                  />
                </label>
              </FieldGroup>
            </div>

            {/* ── Submit ── */}
            <div className="mt-10 flex flex-col sm:flex-row items-center gap-4">
              <Button
                type="submit"
                size="lg"
                disabled={status === "submitting"}
                className="w-full sm:w-auto"
              >
                {status === "submitting" ? (
                  <>
                    <motion.span
                      animate={{ rotate: 360 }}
                      transition={{
                        repeat: Infinity,
                        duration: 0.8,
                        ease: "linear",
                      }}
                      className="inline-block w-5 h-5 border-2 border-white/30 border-t-white rounded-full"
                    />
                    Sending...
                  </>
                ) : (
                  <>
                    <Send className="w-5 h-5" />
                    Submit Quote Request
                  </>
                )}
              </Button>

              <p className="text-gray-500 text-xs">
                Our team responds within 24 hours on business days.
              </p>
            </div>

            {/* ── Status messages ── */}
            <AnimatePresence>
              {status === "success" && (
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0 }}
                  className="mt-6 flex items-center gap-3 bg-emerald-500/10 border border-emerald-500/20 rounded-sm p-4"
                >
                  <CheckCircle className="w-5 h-5 text-emerald-400 shrink-0" />
                  <div>
                    <p className="text-emerald-300 text-sm font-medium">
                      Inquiry sent successfully!
                    </p>
                    <p className="text-emerald-400/70 text-xs mt-0.5">
                      Thank you for contacting us. Our engineering team will review your requirements and respond within 24 hours.
                    </p>
                  </div>
                </motion.div>
              )}

              {status === "error" && (
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0 }}
                  className="mt-6 flex items-center gap-3 bg-red-500/10 border border-red-500/20 rounded-sm p-4"
                >
                  <AlertCircle className="w-5 h-5 text-red-400 shrink-0" />
                  <div>
                    <p className="text-red-300 text-sm font-medium">
                      Something went wrong
                    </p>
                    <p className="text-red-400/70 text-xs mt-0.5">
                      Please try again or email us directly at{" "}
                      {companyInfo.contact.email}.
                    </p>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </form>
        </motion.div>

        {/* Bottom trust signals */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : {}}
          transition={{ delay: 0.5 }}
          className="mt-10 grid grid-cols-1 sm:grid-cols-3 gap-4"
        >
          {[
            {
              title: "Quick Turnaround",
              desc: "Quotation within 24 hours",
              icon: "clock",
            },
            {
              title: "No Minimum Order",
              desc: "From prototypes to bulk orders",
              icon: "package",
            },
            {
              title: "Pan-India Delivery",
              desc: "Plant in Rewari, Haryana",
              icon: "truck",
            },
          ].map((item) => (
            <div
              key={item.title}
              className="flex items-start gap-3 bg-gray-900/40 border border-gray-800/60 rounded-sm p-4"
            >
              <div className="w-8 h-8 bg-orange-500/10 border border-orange-500/20 rounded-sm flex items-center justify-center shrink-0 mt-0.5">
                <span className="text-orange-400 text-xs font-bold">
                  {item.icon === "clock"
                    ? "24h"
                    : item.icon === "package"
                      ? "1+"
                      : "IN"}
                </span>
              </div>
              <div>
                <p className="text-white text-sm font-semibold">
                  {item.title}
                </p>
                <p className="text-gray-500 text-xs">{item.desc}</p>
              </div>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}