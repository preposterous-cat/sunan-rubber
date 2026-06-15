import Link from "next/link"
import AppImage from "./AppImage"

export default function Hero() {
  return (
    <section className="relative min-h-screen flex items-center overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-br from-green-deep via-green-moss to-graphite" />

      <div
        className="absolute inset-0 opacity-[0.12]"
        style={{
          backgroundImage: `
            linear-gradient(rgba(255,255,255,0.06) 1px, transparent 1px),
            linear-gradient(90deg, rgba(255,255,255,0.06) 1px, transparent 1px)
          `,
          backgroundSize: "80px 80px",
        }}
      />

      <div className="absolute inset-0 md:inset-auto md:right-0 md:top-0 md:w-1/2 md:h-full">
        <AppImage
          src="https://picsum.photos/seed/rubber-factory-hero/1200/1000"
          alt="PT Sunan Rubber Factory"
          fill
          className="object-cover"
          priority
        />
        <div className="absolute inset-0 bg-gradient-to-r from-green-deep/95 via-green-deep/60 to-transparent md:hidden" />
        <div className="hidden md:block absolute inset-0 bg-gradient-to-r from-green-deep via-green-deep/70 to-transparent" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-8 w-full pt-28 pb-20 md:pt-36 md:pb-32">
        <div className="max-w-xl lg:max-w-2xl">
          <div className="flex items-center gap-4 mb-8">
            <div className="h-px w-14 bg-gold" />
            <span className="text-gold text-xs md:text-sm font-medium tracking-[0.2em] uppercase font-heading">
              Since 1949
            </span>
          </div>

          <h1 className="font-heading text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-bold text-off-white leading-[0.95] tracking-tight mb-6">
            PT Sunan
            <br />
            <span className="text-gold">Rubber</span>
          </h1>

          <p className="font-heading text-xl md:text-2xl lg:text-3xl font-semibold text-off-white mb-4 leading-tight">
            &ldquo;Quality is Our Way of Life&rdquo;
          </p>

          <p className="text-sm md:text-base lg:text-lg text-off-white/80 max-w-xl leading-relaxed mb-10">
            Indonesia&rsquo;s premier crumb rubber manufacturer — producing 35,000 tons of SIR 20 annually
            with over 400 skilled workers across three shifts since 1949.
          </p>

          <div className="flex flex-wrap gap-4">
            <Link
              href="/tentang"
              className="inline-flex items-center gap-2 bg-gold text-graphite px-8 py-3.5 rounded-full font-heading font-semibold text-sm tracking-wide hover:bg-gold-dark transition-all duration-300 hover:shadow-xl hover:shadow-gold/20 hover:-translate-y-0.5"
            >
              Jelajahi Sejarah Kami
              <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M19 14l-7 7m0 0l-7-7m7 7V3" />
              </svg>
            </Link>
            <Link
              href="/kontak"
              className="inline-flex items-center gap-2 border border-off-white/30 text-off-white px-8 py-3.5 rounded-full font-medium text-sm tracking-wide hover:bg-off-white/10 transition-all duration-300 hover:-translate-y-0.5"
            >
              Hubungi Kami
            </Link>
          </div>
        </div>
      </div>

      <div className="absolute bottom-10 left-1/2 -translate-x-1/2 z-10 flex flex-col items-center gap-3">
        <span className="text-off-white/50 text-[10px] tracking-[0.3em] uppercase font-heading">Scroll</span>
        <div className="w-[1px] h-12 bg-gradient-to-b from-off-white/50 to-transparent">
          <div className="w-[1px] h-3 bg-off-white/70 animate-pulse-slow" />
        </div>
      </div>
    </section>
  )
}
