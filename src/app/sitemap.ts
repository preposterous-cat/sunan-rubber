import type { MetadataRoute } from "next"

const BASE = "https://www.sunanrubber.com"

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const staticPages = [
    { url: BASE, lastModified: new Date(), changeFrequency: "weekly" as const, priority: 1 },
    { url: `${BASE}/tentang`, lastModified: new Date(), changeFrequency: "monthly" as const, priority: 0.8 },
    { url: `${BASE}/sertifikasi`, lastModified: new Date(), changeFrequency: "monthly" as const, priority: 0.7 },
    { url: `${BASE}/galeri`, lastModified: new Date(), changeFrequency: "monthly" as const, priority: 0.6 },
    { url: `${BASE}/news`, lastModified: new Date(), changeFrequency: "weekly" as const, priority: 0.7 },
    { url: `${BASE}/karir`, lastModified: new Date(), changeFrequency: "weekly" as const, priority: 0.7 },
    { url: `${BASE}/kontak`, lastModified: new Date(), changeFrequency: "monthly" as const, priority: 0.6 },
  ]

  let newsSlugs: string[] = []
  let productSlugs: string[] = []

  try {
    const { getNewsArticleSlugs } = await import("@/sanity/service")
    const { getProducts } = await import("@/sanity/service")
    newsSlugs = await getNewsArticleSlugs()
    const products = await getProducts()
    productSlugs = products.map((p) => p.id)
  } catch {}

  const newsPages = newsSlugs.map((slug) => ({
    url: `${BASE}/news/${slug}`,
    lastModified: new Date(),
    changeFrequency: "monthly" as const,
    priority: 0.6,
  }))

  const productPages = productSlugs.map((slug) => ({
    url: `${BASE}/produk/${slug}`,
    lastModified: new Date(),
    changeFrequency: "monthly" as const,
    priority: 0.8,
  }))

  return [...staticPages, ...newsPages, ...productPages]
}
