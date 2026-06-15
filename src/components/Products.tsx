import Link from "next/link"
import AppImage from "./AppImage"
import { getProducts } from "@/sanity/service"

export default async function Products() {
  const products = await getProducts()

  return (
    <section id="produk" className="relative py-24 lg:py-32 bg-cream overflow-hidden">
      <div
        className="absolute inset-0 opacity-[0.03]"
        style={{
          backgroundImage: `
            linear-gradient(rgba(0,0,0,0.05) 1px, transparent 1px),
            linear-gradient(90deg, rgba(0,0,0,0.05) 1px, transparent 1px)
          `,
          backgroundSize: "40px 40px",
        }}
      />

      <div className="max-w-7xl mx-auto px-6 lg:px-8 relative z-10">
        <div className="text-center mb-16 lg:mb-20">
          <span className="inline-block text-gold-dark text-xs font-heading font-semibold tracking-[0.25em] uppercase mb-4">
            Produk Unggulan
          </span>
          <h2 className="font-heading text-3xl md:text-4xl lg:text-5xl font-bold text-graphite mb-4">
            Produk Kami
          </h2>
          <p className="text-graphite/70 max-w-lg mx-auto text-sm md:text-base leading-relaxed">
            Crumb rubber berkualitas tinggi dengan spesifikasi teknis yang memenuhi standar internasional.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
          {products.map((product) => (
            <Link
              key={product.id}
              href={`/produk/${product.slug}`}
              className="group bg-white rounded-2xl overflow-hidden border border-cream transition-all duration-500 hover:shadow-xl hover:shadow-green-deep/10 hover:-translate-y-1 block"
            >
              <div className="relative h-52 overflow-hidden">
                <AppImage
                  src={product.image}
                  alt={product.name}
                  fill
                  className="object-cover transition-all duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-green-deep/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
              </div>

              <div className="p-6 lg:p-8">
                <h3 className="font-heading text-lg font-bold text-graphite mb-2">
                  {product.name}
                </h3>
                <p className="text-graphite/70 text-sm leading-relaxed mb-4">
                  {product.description}
                </p>
                <ul className="space-y-1.5">
                  {product.specs.map((spec) => (
                    <li key={spec} className="flex items-center gap-2 text-xs text-graphite-light">
                      <span className="w-1 h-1 rounded-full bg-gold flex-shrink-0" />
                      {spec}
                    </li>
                  ))}
                </ul>
                <span className="inline-flex items-center gap-1 text-xs text-green-deep font-medium mt-4 group-hover:underline underline-offset-4">
                  Lihat Detail
                  <svg className="w-3 h-3" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
                  </svg>
                </span>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  )
}