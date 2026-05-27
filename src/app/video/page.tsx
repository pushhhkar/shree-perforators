import { Play } from "lucide-react";
import PageHeader from "@/components/ui/PageHeader";
import { videos } from "@/data/siteData";

export const metadata = {
  title: "Videos | Kissan Perforators",
  description:
    "Watch our manufacturing process — precision metal perforation and wire mesh production at our Rewari facility.",
};

export default function VideoPage() {
  return (
    <main>
      <PageHeader
        title="Videos"
        breadcrumb={[
          { label: "Home", href: "/" },
          { label: "Video", href: "#" },
        ]}
      />

      <section className="py-20 bg-[#030712]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <p className="text-gray-400 text-center mb-14 max-w-xl mx-auto">
            See our manufacturing excellence in action — from precision perforation
            to automated wire mesh production.
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            {videos.map((video, i) => (
              <div
                key={video.id}
                className="group rounded-sm overflow-hidden border border-gray-800 hover:border-orange-500/30 transition-colors duration-300 bg-gray-900/40"
              >
                <div className="aspect-video">
                  <iframe
                    src={`https://www.youtube.com/embed/${video.id}?rel=0`}
                    title={video.title}
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                    allowFullScreen
                    loading={i === 0 ? "eager" : "lazy"}
                    className="w-full h-full"
                  />
                </div>
                <div className="p-4 flex items-start gap-3">
                  <div className="w-8 h-8 bg-orange-500/10 border border-orange-500/20 rounded-sm flex items-center justify-center shrink-0 mt-0.5">
                    <Play className="w-3.5 h-3.5 text-orange-400" />
                  </div>
                  <div>
                    <h2 className="text-white font-semibold text-sm">
                      {video.title}
                    </h2>
                    <p className="text-gray-500 text-xs mt-1 leading-relaxed">
                      {video.description}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
