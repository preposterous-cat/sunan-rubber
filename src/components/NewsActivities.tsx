import Link from "next/link";
import AppImage from "./AppImage";
import { getNewsArticles } from "@/sanity/service";

export default async function NewsActivities() {
  const items = await getNewsArticles()
  const featured = items[0];
  const rest = items.slice(1, 4);

  return (
    <section className="relative py-24 lg:py-32 bg-off-white overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-16">
          <div>
            <span className="inline-block text-gold-dark text-xs font-heading font-semibold tracking-[0.25em] uppercase mb-4">
              Terkini
            </span>
            <h2 className="font-heading text-3xl md:text-4xl lg:text-5xl font-bold text-graphite">
              News &amp; Activities
            </h2>
          </div>
          <Link
            href="/news"
            className="hidden md:inline-flex items-center gap-2 text-sm text-green-deep font-medium hover:underline underline-offset-4 transition-all"
          >
            Lihat Semua Berita
            <svg
              className="w-4 h-4"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
              strokeWidth={2}
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M9 5l7 7-7 7"
              />
            </svg>
          </Link>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 lg:gap-8">
          <Link
            href={`/news/${featured.slug}`}
            className="lg:col-span-2 group relative rounded-2xl overflow-hidden border border-cream transition-all duration-500 hover:shadow-xl hover:shadow-green-deep/10"
          >
            <div className="relative w-full h-64 lg:h-full bg-green-deep overflow-hidden">
              <AppImage
                src={featured.image}
                alt={featured.title}
                fill
                className="object-cover transition-all duration-700 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-green-deep/80 via-green-deep/30 to-transparent" />
              <div className="absolute bottom-0 left-0 right-0 p-6 lg:p-8">
                <span className="inline-block bg-gold text-graphite text-[10px] font-heading font-semibold tracking-wider uppercase px-3 py-1 rounded-full mb-3">
                  {featured.category}
                </span>
                <h3 className="font-heading text-xl lg:text-2xl font-bold text-off-white mb-2">
                  {featured.title}
                </h3>
                <p className="text-off-white/70 text-sm line-clamp-2">
                  {featured.excerpt}
                </p>
                <span className="text-off-white/50 text-xs mt-3 block">
                  {featured.date}
                </span>
              </div>
            </div>
          </Link>

          <div className="space-y-5 lg:space-y-6">
            {rest.map((item) => (
              <Link
                key={item.slug}
                href={`/news/${item.slug}`}
                className="group flex gap-4 bg-white rounded-2xl overflow-hidden border border-cream p-4 transition-all duration-500 hover:shadow-lg hover:shadow-green-deep/10 hover:-translate-y-0.5"
              >
                <div className="relative w-24 h-24 rounded-xl overflow-hidden flex-shrink-0 bg-green-deep">
                  <AppImage
                    src={item.image}
                    alt={item.title}
                    fill
                    className="object-cover transition-all duration-500 group-hover:scale-105"
                  />
                </div>
                <div className="flex-1 min-w-0">
                  <span className="inline-block text-[10px] text-gold-dark font-heading font-semibold tracking-wider uppercase mb-1">
                    {item.category}
                  </span>
                  <h3 className="font-heading text-sm font-bold text-graphite leading-snug mb-1 line-clamp-2">
                    {item.title}
                  </h3>
                  <span className="text-[11px] text-graphite-lighter">
                    {item.date}
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
