import Link from "next/link";
import { ChevronRight } from "lucide-react";

interface PageHeaderProps {
  title: string;
  breadcrumb?: { label: string; href: string }[];
}

export default function PageHeader({ title, breadcrumb }: PageHeaderProps) {
  const crumbs = breadcrumb ?? [
    { label: "Home", href: "/" },
    { label: title, href: "#" },
  ];

  return (
    <section className="relative pt-28 pb-10 bg-gradient-to-b from-gray-900 to-gray-950 overflow-hidden">
      {/* Subtle grid pattern */}
      <div
        className="absolute inset-0 opacity-[0.04]"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg width='40' height='40' viewBox='0 0 40 40' xmlns='http://www.w3.org/2000/svg'%3E%3Cpath d='M0 0h40v40H0z' fill='none' stroke='%23ffffff' stroke-width='0.5'/%3E%3C/svg%3E")`,
          backgroundSize: "40px 40px",
        }}
      />
      {/* Orange accent glow */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-[200px] bg-orange-500/8 blur-3xl rounded-full pointer-events-none" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Breadcrumb */}
        <nav aria-label="Breadcrumb" className="flex items-center gap-1.5 text-sm mb-4">
          {crumbs.map((crumb, i) => (
            <span key={crumb.label} className="flex items-center gap-1.5">
              {i > 0 && <ChevronRight className="w-3.5 h-3.5 text-gray-600" />}
              {i < crumbs.length - 1 ? (
                <Link
                  href={crumb.href}
                  className="text-gray-400 hover:text-orange-400 transition-colors"
                >
                  {crumb.label}
                </Link>
              ) : (
                <span className="text-orange-400 font-medium">{crumb.label}</span>
              )}
            </span>
          ))}
        </nav>

        <h1 className="text-4xl lg:text-5xl font-extrabold text-white">
          {title}
        </h1>
      </div>
    </section>
  );
}
