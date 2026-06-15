import type {
  CompanyInfo,
  TimelineEvent,
  Product,
  NewsItem,
  Job,
  Advantage,
  Certification,
  GalleryItem,
} from "./types"

import {
  companyInfo as fallbackCompanyInfo,
  companyStats as fallbackStats,
  companyTimeline as fallbackTimeline,
  products as fallbackProducts,
  newsItems as fallbackNews,
  jobListings as fallbackJobs,
  advantages as fallbackAdvantages,
  certifications as fallbackCertifications,
  galleryItems as fallbackGallery,
} from "@/lib/data"

function notConfiguredFallback(): CompanyInfo {
  return { ...fallbackCompanyInfo, stats: fallbackStats } as CompanyInfo
}

function isConfigured(): boolean {
  return !!process.env.NEXT_PUBLIC_SANITY_PROJECT_ID
}

function flattenPortableText(blocks: unknown[]): string {
  if (!Array.isArray(blocks)) return ""
  return blocks
    .filter((b: any) => b._type === "block")
    .map((b: any) =>
      b.children?.map((c: any) => c.text).join("") || ""
    )
    .filter(Boolean)
    .join("\n\n")
}

export async function getCompanyInfo(): Promise<CompanyInfo> {
  if (!isConfigured()) return notConfiguredFallback()
  try {
    const { client } = await import("./client")
    const { companyInfoQuery } = await import("./queries")
    const data = await client.fetch(companyInfoQuery)
    if (!data) return notConfiguredFallback()
    return {
      name: data.name || fallbackCompanyInfo.name,
      tagline: data.tagline || fallbackCompanyInfo.tagline,
      description: data.description || fallbackCompanyInfo.description,
      aboutShort: data.aboutShort || fallbackCompanyInfo.aboutShort,
      vision: data.vision || fallbackCompanyInfo.vision,
      mission: data.mission || fallbackCompanyInfo.mission,
      phone: data.phone || fallbackCompanyInfo.phone,
      email: data.email || fallbackCompanyInfo.email,
      headOffice: data.headOffice || fallbackCompanyInfo.headOffice,
      factory: data.factory || fallbackCompanyInfo.factory,
      stats: data.stats || fallbackStats,
    }
  } catch {
    return notConfiguredFallback()
  }
}

export async function getTimelineEvents(): Promise<TimelineEvent[]> {
  if (!isConfigured()) return fallbackTimeline
  try {
    const { client } = await import("./client")
    const { timelineEventsQuery } = await import("./queries")
    const data = await client.fetch(timelineEventsQuery)
    if (!data?.length) return fallbackTimeline
    return data.map((t: any, i: number) => ({
      ...t,
      image: nullableImage(t.image, fallbackTimeline[i]?.image),
    }))
  } catch {
    return fallbackTimeline
  }
}

function nullableImage(img: string | undefined | null, fallback: string | undefined): string {
  return img || fallback || ""
}

export async function getProducts(): Promise<Product[]> {
  if (!isConfigured()) return fallbackProducts
  try {
    const { client } = await import("./client")
    const { productsQuery } = await import("./queries")
    const data = await client.fetch(productsQuery)
    if (!data?.length) return fallbackProducts
    return data.map((p: any, i: number) => ({
      id: p.slug || `product-${i}`,
      slug: p.slug || `product-${i}`,
      name: p.name,
      description: p.description,
      image: nullableImage(p.image, fallbackProducts[i]?.image),
      specs: p.specs || [],
    }))
  } catch {
    return fallbackProducts
  }
}

export async function getNewsArticles(): Promise<NewsItem[]> {
  if (!isConfigured()) return fallbackNews
  try {
    const { client } = await import("./client")
    const { newsArticlesQuery } = await import("./queries")
    const data = await client.fetch(newsArticlesQuery)
    if (!data?.length) return fallbackNews
    return data.map((n: any, i: number) => ({
      slug: n.slug,
      title: n.title,
      date: n.date,
      excerpt: n.excerpt,
      content: n.content,
      image: nullableImage(n.image, fallbackNews[i]?.image),
      category: n.category,
    }))
  } catch {
    return fallbackNews
  }
}

export async function getNewsArticleBySlug(slug: string): Promise<NewsItem | null> {
  if (!isConfigured()) {
    return fallbackNews.find((n) => n.slug === slug) || null
  }
  try {
    const { client } = await import("./client")
    const { newsArticleBySlugQuery } = await import("./queries")
    const data = await client.fetch(newsArticleBySlugQuery, { slug })
    if (!data) return fallbackNews.find((n) => n.slug === slug) || null
    const fallback = fallbackNews.find((n) => n.slug === slug)
    return {
      slug: data.slug,
      title: data.title,
      date: data.date,
      excerpt: data.excerpt,
      content: Array.isArray(data.content)
        ? flattenPortableText(data.content)
        : data.content,
      image: nullableImage(data.image, fallback?.image),
      category: data.category,
    }
  } catch {
    return fallbackNews.find((n) => n.slug === slug) || null
  }
}

export async function getNewsArticleSlugs(): Promise<string[]> {
  if (!isConfigured()) return fallbackNews.map((n) => n.slug)
  try {
    const { client } = await import("./client")
    const { newsArticleSlugsQuery } = await import("./queries")
    const data = await client.fetch(newsArticleSlugsQuery)
    return data?.length ? data.map((s: any) => s.slug) : fallbackNews.map((n) => n.slug)
  } catch {
    return fallbackNews.map((n) => n.slug)
  }
}

export async function getJobs(): Promise<Job[]> {
  if (!isConfigured()) return fallbackJobs
  try {
    const { client } = await import("./client")
    const { jobsQuery } = await import("./queries")
    const data = await client.fetch(jobsQuery)
    if (!data?.length) return fallbackJobs
    return data.map((j: any, i: number) => ({
      id: `job-${i}`,
      title: j.title,
      location: j.location,
      type: j.type,
      description: j.description,
      requirements: j.requirements || [],
    }))
  } catch {
    return fallbackJobs
  }
}

export async function getAdvantages(): Promise<Advantage[]> {
  if (!isConfigured()) return fallbackAdvantages
  try {
    const { client } = await import("./client")
    const { advantagesQuery } = await import("./queries")
    const data = await client.fetch(advantagesQuery)
    return data?.length ? data : fallbackAdvantages
  } catch {
    return fallbackAdvantages
  }
}

export async function getProductBySlug(slug: string): Promise<Product | null> {
  if (!isConfigured()) return fallbackProducts.find((p) => p.id === slug) || null
  try {
    const products = await getProducts()
    return products.find((p) => p.slug === slug) || null
  } catch {
    return fallbackProducts.find((p) => p.id === slug) || null
  }
}

export async function getCertifications(): Promise<Certification[]> {
  if (!isConfigured()) return fallbackCertifications
  try {
    const { client } = await import("./client")
    const { certificationsQuery } = await import("./queries")
    const data = await client.fetch(certificationsQuery)
    return data?.length ? data : fallbackCertifications
  } catch {
    return fallbackCertifications
  }
}

export async function getGallery(): Promise<GalleryItem[]> {
  if (!isConfigured()) return fallbackGallery
  try {
    const { client } = await import("./client")
    const { galleryQuery } = await import("./queries")
    const data = await client.fetch(galleryQuery)
    if (!data?.length) return fallbackGallery
    return data.map((g: any, i: number) => ({
      title: g.title,
      image: nullableImage(g.image, fallbackGallery[i]?.image),
      category: g.category,
    }))
  } catch {
    return fallbackGallery
  }
}
