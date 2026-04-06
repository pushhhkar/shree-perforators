import { notFound } from "next/navigation";
import type { Metadata } from "next";
import {
  Grid,
  Layout,
  Layers,
  Expand,
  LayoutGrid,
  Cable,
  ArrowRight,
  CheckCircle2,
  Phone,
  Mail,
  Shield,
  Beaker,
  Wrench,
  ImageIcon,
  Sparkles,
  Factory,
  Award,
  BookOpen,
  FileText,
  ClipboardList,
  Rows3,
  Grid3x3,
} from "lucide-react";
import Link from "next/link";
import PageHeader from "@/components/ui/PageHeader";
import ProductGallery from "@/components/ui/ProductGallery";
import { products, companyInfo } from "@/data/siteData";
import type { ProductDetails } from "@/data/siteData";

const iconMap: Record<string, React.ElementType> = {
  Grid,
  Layout,
  Layers,
  Expand,
  LayoutGrid,
  Cable,
};

export function generateStaticParams() {
  return products.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const product = products.find((p) => p.slug === slug);
  if (!product) return { title: "Product Not Found" };
  return {
    title: `${product.name} | Kissan Perforators`,
    description: product.description,
  };
}

/* ── Reusable detail section ── */
function DetailSection({
  icon: Icon,
  title,
  children,
}: {
  icon: React.ElementType;
  title: string;
  children: React.ReactNode;
}) {
  return (
    <div className="glass border border-gray-800 rounded-sm p-6 sm:p-8">
      <div className="flex items-center gap-3 mb-5">
        <div className="w-9 h-9 bg-orange-500/10 border border-orange-500/20 rounded-sm flex items-center justify-center shrink-0">
          <Icon className="w-4 h-4 text-orange-400" />
        </div>
        <h3 className="text-white font-bold text-base">{title}</h3>
      </div>
      {children}
    </div>
  );
}

/* ── Tag list renderer ── */
function TagList({ items }: { items: string[] }) {
  return (
    <div className="flex flex-wrap gap-2">
      {items.map((item) => (
        <span
          key={item}
          className="text-xs bg-gray-900/60 text-gray-300 px-3 py-1.5 rounded-sm border border-gray-700/50"
        >
          {item}
        </span>
      ))}
    </div>
  );
}

/* ── Bullet list renderer ── */
function BulletList({ items }: { items: string[] }) {
  return (
    <ul className="space-y-2.5">
      {items.map((item) => (
        <li key={item} className="flex items-start gap-3">
          <CheckCircle2 className="w-4 h-4 text-orange-400 mt-0.5 shrink-0" />
          <span className="text-gray-300 text-sm leading-relaxed">{item}</span>
        </li>
      ))}
    </ul>
  );
}

/* ── Rich details section ── */
function RichDetails({ details }: { details: ProductDetails }) {
  return (
    <section className="py-16 bg-gray-900/30 border-t border-gray-800/40">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Materials */}
          <DetailSection icon={Beaker} title="Materials Available">
            <TagList items={details.materials} />
          </DetailSection>

          {/* Categories / Processes */}
          {details.categories && details.categories.length > 0 && (
            <DetailSection icon={Factory} title="Categories / Designs">
              <TagList items={details.categories} />
            </DetailSection>
          )}

          {/* Mesh Types (only if present) */}
          {details.meshTypes && details.meshTypes.length > 0 && (
            <DetailSection icon={Grid3x3} title="Mesh Types">
              <TagList items={details.meshTypes} />
            </DetailSection>
          )}

          {/* Characteristics — full width (only if present) */}
          {details.characteristics && details.characteristics.length > 0 && (
            <div className="lg:col-span-2">
              <DetailSection icon={Sparkles} title="Characteristics">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-2.5">
                  {details.characteristics.map((item) => (
                    <div key={item} className="flex items-start gap-3">
                      <CheckCircle2 className="w-3.5 h-3.5 text-orange-400 mt-1 shrink-0" />
                      <span className="text-gray-300 text-sm">{item}</span>
                    </div>
                  ))}
                </div>
              </DetailSection>
            </div>
          )}

          {/* Features (only if present) */}
          {details.features && details.features.length > 0 && (
            <div className="lg:col-span-2">
              <DetailSection icon={Sparkles} title="Features">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-2.5">
                  {details.features.map((item) => (
                    <div key={item} className="flex items-start gap-3">
                      <CheckCircle2 className="w-3.5 h-3.5 text-orange-400 mt-1 shrink-0" />
                      <span className="text-gray-300 text-sm">{item}</span>
                    </div>
                  ))}
                </div>
              </DetailSection>
            </div>
          )}

          {/* Strengths (only if present) */}
          {details.strengths && details.strengths.length > 0 && (
            <DetailSection icon={Shield} title="Our Strengths">
              <BulletList items={details.strengths} />
            </DetailSection>
          )}

          {/* Benefits — card grid (only if present) */}
          {details.benefits && details.benefits.length > 0 && (
            <div className="lg:col-span-2">
              <DetailSection icon={Award} title="Key Benefits">
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                  {details.benefits.map((b) => (
                    <div
                      key={b.title}
                      className="bg-gray-900/50 border border-gray-800/60 rounded-sm p-4 hover:border-orange-500/20 transition-colors"
                    >
                      <h4 className="text-orange-400 font-semibold text-sm mb-1.5">
                        {b.title}
                      </h4>
                      <p className="text-gray-400 text-xs leading-relaxed">
                        {b.desc}
                      </p>
                    </div>
                  ))}
                </div>
              </DetailSection>
            </div>
          )}

          {/* Applications */}
          <DetailSection icon={Wrench} title="Applications">
            <TagList items={details.applications} />
          </DetailSection>

          {/* Terminology (only if present) */}
          {details.terminology && details.terminology.length > 0 && (
            <DetailSection icon={BookOpen} title="Terminology">
              <ul className="space-y-2">
                {details.terminology.map((term) => {
                  const colonIdx = term.indexOf(":");
                  const label = colonIdx > -1 ? term.slice(0, colonIdx) : term;
                  const desc = colonIdx > -1 ? term.slice(colonIdx + 1).trim() : "";
                  return (
                    <li key={term} className="flex items-start gap-2 text-sm">
                      <span className="text-orange-400 font-semibold shrink-0">
                        {label}
                        {desc && ":"}
                      </span>
                      {desc && (
                        <span className="text-gray-400">{desc}</span>
                      )}
                    </li>
                  );
                })}
              </ul>
            </DetailSection>
          )}

          {/* Weave Types (only if present) */}
          {details.weaveTypes && details.weaveTypes.length > 0 && (
            <div className="lg:col-span-2">
              <DetailSection icon={Rows3} title="Weave Types">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {details.weaveTypes.map((w) => (
                    <div
                      key={w.name}
                      className="bg-gray-900/50 border border-gray-800/60 rounded-sm overflow-hidden hover:border-orange-500/20 transition-colors flex flex-col sm:flex-row"
                    >
                      {w.image && (
                        <div className="sm:w-32 sm:shrink-0 aspect-square sm:aspect-auto bg-gray-900/80">
                          <img
                            src={w.image}
                            alt={w.name}
                            className="w-full h-full object-cover"
                            loading="lazy"
                          />
                        </div>
                      )}
                      <div className="p-5">
                        <h4 className="text-orange-400 font-semibold text-sm mb-2">
                          {w.name}
                        </h4>
                        <p className="text-gray-400 text-xs leading-relaxed">
                          {w.desc}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </DetailSection>
            </div>
          )}

          {/* Ordering Details (only if present) */}
          {details.orderingDetails && details.orderingDetails.length > 0 && (
            <div className="lg:col-span-2">
              <DetailSection icon={ClipboardList} title="Ordering Details">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {details.orderingDetails.map((item) => (
                    <div
                      key={item.label}
                      className="flex items-start gap-3 bg-gray-900/40 border border-gray-800/40 rounded-sm px-4 py-3"
                    >
                      <span className="text-orange-400 font-semibold text-sm shrink-0 min-w-[100px]">
                        {item.label}
                      </span>
                      <span className="text-gray-400 text-sm leading-relaxed">
                        {item.desc}
                      </span>
                    </div>
                  ))}
                </div>
              </DetailSection>
            </div>
          )}

          {/* Technical Notes (only if present) */}
          {details.technicalNotes && details.technicalNotes.length > 0 && (
            <div className="lg:col-span-2">
              <DetailSection icon={FileText} title="Technical Notes">
                <div className="flex flex-wrap gap-3">
                  {details.technicalNotes.map((note) => (
                    <span
                      key={note}
                      className="text-sm bg-orange-500/5 text-gray-300 px-4 py-2 rounded-sm border border-orange-500/15"
                    >
                      {note}
                    </span>
                  ))}
                </div>
              </DetailSection>
            </div>
          )}

          {/* Gallery is now shown in the interactive ProductGallery component above */}
        </div>
      </div>
    </section>
  );
}

/* ── Fallback for products without details ── */
function GenericFeatures() {
  return (
    <section className="py-16 bg-gray-900/30 border-t border-gray-800/40">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="glass border border-gray-800 rounded-sm p-6 sm:p-8">
          <div className="flex items-center gap-3 mb-5">
            <div className="w-9 h-9 bg-orange-500/10 border border-orange-500/20 rounded-sm flex items-center justify-center">
              <CheckCircle2 className="w-4 h-4 text-orange-400" />
            </div>
            <h3 className="text-white font-bold text-base">Key Features</h3>
          </div>
          <BulletList
            items={[
              "Custom sizes and specifications available",
              "Premium-grade raw materials",
              "Strict quality control at every stage",
              "Pan-India delivery with reliable logistics",
              "Competitive pricing for bulk orders",
            ]}
          />
        </div>
      </div>
    </section>
  );
}

/* ── Page ── */
export default async function ProductDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const product = products.find((p) => p.slug === slug);

  if (!product) notFound();

  const Icon = iconMap[product.icon] || Grid;
  const otherProducts = products.filter((p) => p.id !== product.id);

  return (
    <main>
      <PageHeader
        title={product.name}
        breadcrumb={[
          { label: "Home", href: "/" },
          { label: "Products", href: "/products" },
          { label: product.name, href: "#" },
        ]}
      />

      {/* ── Hero Detail ── */}
      <section className="pt-14 pb-20 bg-[#030712]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-14 items-start">
            {/* Left — Product Gallery */}
            <ProductGallery
              mainImage={product.image}
              gallery={product.details?.gallery ?? []}
              productName={product.name}
              tags={product.tags}
            />

            {/* Right — Description & CTA */}
            <div>
              <div className="flex items-center gap-3 mb-6">
                <div className="w-12 h-12 bg-orange-500/10 border border-orange-500/20 rounded-sm flex items-center justify-center">
                  <Icon className="w-6 h-6 text-orange-400" />
                </div>
                <h2 className="text-2xl font-bold text-white">
                  {product.name}
                </h2>
              </div>

              <p className="text-gray-400 text-base leading-relaxed mb-8">
                {product.description}
              </p>

              {/* Quick material tags if details exist */}
              {product.details && (
                <div className="mb-8">
                  <h4 className="text-gray-500 text-xs uppercase tracking-wider mb-3">
                    Available Materials
                  </h4>
                  <div className="flex flex-wrap gap-2">
                    {product.details.materials.slice(0, 6).map((m) => (
                      <span
                        key={m}
                        className="text-xs bg-orange-500/10 text-orange-400 px-2.5 py-1 rounded-sm border border-orange-500/20"
                      >
                        {m}
                      </span>
                    ))}
                    {product.details.materials.length > 6 && (
                      <span className="text-xs text-gray-500 px-2.5 py-1">
                        +{product.details.materials.length - 6} more
                      </span>
                    )}
                  </div>
                </div>
              )}

              {/* CTA buttons */}
              <div className="flex flex-col sm:flex-row gap-3">
                <Link
                  href="/enquiry"
                  className="inline-flex items-center justify-center gap-2 bg-orange-500 hover:bg-orange-600 text-white font-semibold px-6 py-3 rounded-sm transition-colors"
                >
                  Request a Quote
                  <ArrowRight className="w-4 h-4" />
                </Link>
                <a
                  href={`tel:${companyInfo.contact.phones[0].replace(/\s/g, "")}`}
                  className="inline-flex items-center justify-center gap-2 border border-gray-700 hover:border-orange-500/40 text-gray-300 hover:text-orange-400 font-semibold px-6 py-3 rounded-sm transition-colors"
                >
                  <Phone className="w-4 h-4" />
                  Call Us
                </a>
                <a
                  href={`mailto:${companyInfo.contact.email}`}
                  className="inline-flex items-center justify-center gap-2 border border-gray-700 hover:border-orange-500/40 text-gray-300 hover:text-orange-400 font-semibold px-6 py-3 rounded-sm transition-colors"
                >
                  <Mail className="w-4 h-4" />
                  Email Us
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── Rich Details or Generic Fallback ── */}
      {product.details ? (
        <RichDetails details={product.details} />
      ) : (
        <GenericFeatures />
      )}

      {/* ── More Products ── */}
      <section className="py-16 bg-[#030712] border-t border-gray-800/40">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h3 className="text-white font-bold text-xl mb-8">More Products</h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
            {otherProducts.map((p) => {
              const OtherIcon = iconMap[p.icon] || Grid;
              return (
                <Link
                  key={p.id}
                  href={`/products/${p.slug}`}
                  className="group flex items-center gap-3 bg-gray-900/60 border border-gray-800 rounded-sm p-4 hover:border-orange-500/30 transition-colors"
                >
                  <div className="w-9 h-9 bg-orange-500/10 border border-orange-500/20 rounded-sm flex items-center justify-center shrink-0 group-hover:bg-orange-500 group-hover:border-orange-500 transition-colors">
                    <OtherIcon className="w-4 h-4 text-orange-400 group-hover:text-white transition-colors" />
                  </div>
                  <span className="text-gray-300 group-hover:text-orange-400 text-sm font-medium transition-colors leading-tight">
                    {p.name}
                  </span>
                </Link>
              );
            })}
          </div>
        </div>
      </section>
    </main>
  );
}
