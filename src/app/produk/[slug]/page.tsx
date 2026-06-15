import type { Metadata } from "next"
import Link from "next/link"
import { notFound } from "next/navigation"
import { getProductBySlug, getProducts } from "@/sanity/service"
import Breadcrumbs from "@/components/Breadcrumbs"
import AppImage from "@/components/AppImage"

export async function generateStaticParams() {
  const products = await getProducts()
  return products.map((p) => ({ slug: p.slug }))
}

export async function generateMetadata(props: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await props.params
  const product = await getProductBySlug(slug)
  if (!product) return { title: "Produk Tidak Ditemukan" }
  return {
    title: product.name,
    description: product.description,
    openGraph: { title: product.name, description: product.description, images: product.image ? [{ url: product.image }] : [] },
  }
}

export default async function ProductDetailPage(props: { params: Promise<{ slug: string }> }) {
  const { slug } = await props.params
  const product = await getProductBySlug(slug)
  if (!product) notFound()

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Product",
    name: product.name,
    description: product.description,
    image: product.image,
    category: "Crumb Rubber",
    brand: { "@type": "Brand", name: "PT Sunan Rubber" },
  }

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <Breadcrumbs segments={[{ name: "produk", href: "/" }, { name: product.name }]} />

      <section className="relative pt-12 pb-20 lg:pt-16 lg:pb-28 overflow-hidden bg-green-deep">
        <div className="absolute inset-0 opacity-[0.08]"
          style={{
            backgroundImage: `linear-gradient(rgba(255,255,255,0.06) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.06) 1px, transparent 1px)`,
            backgroundSize: "60px 60px",
          }}
        />
        <div className="max-w-7xl mx-auto px-6 lg:px-8 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center">
            <div className="relative rounded-2xl overflow-hidden bg-green-moss">
              <AppImage src={product.image} alt={product.name} className="w-full h-72 lg:h-96 object-contain p-6" />
            </div>
            <div>
              <span className="inline-block text-gold text-xs font-heading font-semibold tracking-[0.25em] uppercase mb-4">
                Produk Unggulan
              </span>
              <h1 className="font-heading text-4xl md:text-5xl lg:text-6xl font-bold text-off-white leading-tight mb-4">
                {product.name}
              </h1>
              <p className="text-off-white/70 text-base leading-relaxed mb-6">{product.description}</p>
              <div className="space-y-2">
                <p className="text-gold text-xs font-heading font-semibold tracking-wider uppercase">Spesifikasi Teknis:</p>
                <ul className="space-y-1.5">
                  {product.specs.map((spec) => (
                    <li key={spec} className="flex items-center gap-2 text-sm text-off-white/80">
                      <span className="w-1.5 h-1.5 rounded-full bg-gold flex-shrink-0" />
                      {spec}
                    </li>
                  ))}
                </ul>
              </div>
              <Link
                href="/kontak"
                className="inline-flex items-center gap-2 bg-gold text-graphite px-8 py-3.5 rounded-full font-heading font-semibold text-sm tracking-wide hover:bg-gold-dark transition-all duration-300 mt-8"
              >
                Pesan Sekarang
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section className="py-16 bg-green-deep/5">
        <div className="max-w-7xl mx-auto px-6 lg:px-8 text-center">
          <h2 className="font-heading text-2xl md:text-3xl font-bold text-graphite mb-4">
            Butuh Informasi Produk?
          </h2>
          <p className="text-graphite/70 max-w-xl mx-auto text-sm md:text-base leading-relaxed mb-8">
            Hubungi tim sales kami untuk mendapatkan penawaran harga dan informasi lebih detail.
          </p>
          <Link
            href="/kontak"
            className="inline-flex items-center gap-2 bg-green-deep text-off-white px-8 py-3.5 rounded-full font-heading font-semibold text-sm tracking-wide hover:bg-green-moss transition-all duration-300"
          >
            Hubungi Kami
          </Link>
        </div>
      </section>
    </>
  )
}
