import type { Metadata } from "next"
import Link from "next/link"
import { notFound } from "next/navigation"
import { getNewsArticleBySlug, getNewsArticleSlugs, getNewsArticles } from "@/sanity/service"
import Breadcrumbs from "@/components/Breadcrumbs"
import AppImage from "@/components/AppImage"

export async function generateStaticParams() {
  const slugs = await getNewsArticleSlugs()
  return slugs.map((slug) => ({ slug }))
}

export async function generateMetadata(props: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await props.params
  const article = await getNewsArticleBySlug(slug)
  if (!article) return { title: "Berita Tidak Ditemukan" }
  return {
    title: article.title,
    description: article.excerpt,
    openGraph: {
      title: article.title,
      description: article.excerpt,
      images: article.image ? [{ url: article.image }] : [],
    },
  }
}

export default async function NewsDetailPage(props: { params: Promise<{ slug: string }> }) {
  const { slug } = await props.params
  const article = await getNewsArticleBySlug(slug)

  if (!article) {
    notFound()
  }

  const allArticles = await getNewsArticles()
  const related = allArticles
    .filter((item) => item.slug !== slug && item.category === article.category)
    .slice(0, 3)

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "NewsArticle",
    headline: article.title,
    description: article.excerpt,
    image: article.image,
    datePublished: article.date,
    author: { "@type": "Organization", name: "PT Sunan Rubber" },
  }

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <Breadcrumbs segments={[{ name: "news", href: "/news" }, { name: article.title }]} />
      <section className="relative pt-12 pb-12 lg:pt-20 lg:pb-16 overflow-hidden bg-green-deep">
        <div
          className="absolute inset-0 opacity-[0.08]"
          style={{
            backgroundImage: `
              linear-gradient(rgba(255,255,255,0.06) 1px, transparent 1px),
              linear-gradient(90deg, rgba(255,255,255,0.06) 1px, transparent 1px)
            `,
            backgroundSize: "60px 60px",
          }}
        />
        <div className="max-w-7xl mx-auto px-6 lg:px-8 relative z-10">
          <Link
            href="/news"
            className="inline-flex items-center gap-2 text-off-white/60 hover:text-off-white text-sm transition-colors mb-6"
          >
            <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M19 12H5m7 7l-7-7 7-7" />
            </svg>
            Kembali ke Berita
          </Link>
          <div className="max-w-3xl">
            <div className="flex items-center gap-3 mb-4">
              <span className="bg-gold text-graphite text-[10px] font-heading font-semibold tracking-wider uppercase px-3 py-1 rounded-full">
                {article.category}
              </span>
              <span className="text-off-white/50 text-xs">{article.date}</span>
            </div>
            <h1 className="font-heading text-3xl md:text-4xl lg:text-5xl font-bold text-off-white leading-tight">
              {article.title}
            </h1>
          </div>
        </div>
      </section>

      <section className="py-12 lg:py-16 bg-off-white">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-12 lg:gap-16">
            <div className="lg:col-span-2">
              <div className="relative rounded-2xl overflow-hidden mb-10 bg-green-deep">
                <AppImage
                  src={article.image}
                  alt={article.title}
                  className="w-full h-64 md:h-80 lg:h-96 object-cover"
                />
              </div>

              <div className="prose prose-sm max-w-none">
                {article.content.split("\n\n").map((paragraph, i) => (
                  <p key={i} className="text-graphite/80 leading-relaxed mb-5 text-sm md:text-base">
                    {paragraph}
                  </p>
                ))}
              </div>

              <div className="flex items-center gap-4 mt-10 pt-8 border-t border-cream">
                <span className="text-xs text-graphite-light font-heading font-semibold tracking-wider uppercase">
                  Bagikan:
                </span>
                {[
                  { name: "Facebook", url: `https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(`https://www.sunanrubber.com/news/${article.slug}`)}` },
                  { name: "Twitter", url: `https://twitter.com/intent/tweet?text=${encodeURIComponent(article.title)}&url=${encodeURIComponent(`https://www.sunanrubber.com/news/${article.slug}`)}` },
                  { name: "LinkedIn", url: `https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(`https://www.sunanrubber.com/news/${article.slug}`)}` },
                ].map((platform) => (
                  <a
                    key={platform.name}
                    href={platform.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-xs px-4 py-1.5 rounded-full bg-cream text-graphite-light hover:bg-green-deep hover:text-off-white transition-all duration-300"
                  >
                    {platform.name}
                  </a>
                ))}
              </div>
            </div>

            <aside className="lg:col-span-1">
              <div className="sticky top-24">
                <h3 className="font-heading text-lg font-bold text-graphite mb-6">
                  Berita Terkait
                </h3>
                {related.length > 0 ? (
                  <div className="space-y-5">
                    {related.map((item) => (
                      <Link
                        key={item.slug}
                        href={`/news/${item.slug}`}
                        className="group flex gap-4 bg-white rounded-2xl border border-cream p-4 transition-all duration-300 hover:shadow-md hover:-translate-y-0.5"
                      >
                        <div className="relative w-20 h-20 rounded-xl overflow-hidden flex-shrink-0 bg-green-deep">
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
                          <h4 className="text-sm font-bold text-graphite leading-snug line-clamp-2">
                            {item.title}
                          </h4>
                        </div>
                      </Link>
                    ))}
                  </div>
                ) : (
                  <p className="text-sm text-graphite-light">Tidak ada berita terkait.</p>
                )}

                <Link
                  href="/news"
                  className="inline-flex items-center gap-2 text-sm text-green-deep font-medium mt-8 hover:underline underline-offset-4 transition-all"
                >
                  <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M19 12H5m7 7l-7-7 7-7" />
                  </svg>
                  Semua Berita
                </Link>
              </div>
            </aside>
          </div>
        </div>
      </section>

      <section className="py-16 bg-cream">
        <div className="max-w-7xl mx-auto px-6 lg:px-8 text-center">
          <h2 className="font-heading text-2xl md:text-3xl font-bold text-graphite mb-4">
            Ikuti Perkembangan Kami
          </h2>
          <p className="text-graphite/70 max-w-xl mx-auto text-sm md:text-base leading-relaxed mb-8">
            Pantau terus halaman ini untuk mendapatkan informasi terbaru dari PT Sunan Rubber.
          </p>
          <Link
            href="/news"
            className="inline-flex items-center gap-2 bg-green-deep text-off-white px-8 py-3.5 rounded-full font-heading font-semibold text-sm tracking-wide hover:bg-green-moss transition-all duration-300"
          >
            Lihat Semua Berita
          </Link>
        </div>
      </section>
    </>
  )
}
