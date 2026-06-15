import type { Metadata } from "next"
import Link from "next/link"
import AppImage from "@/components/AppImage"
import { getCompanyInfo, getTimelineEvents } from "@/sanity/service"
import Breadcrumbs from "@/components/Breadcrumbs"

export const metadata: Metadata = {
  title: "Tentang Kami",
  description:
    "Pelajari sejarah, visi, dan misi PT Sunan Rubber — produsen crumb rubber SIR 20 terkemuka di Indonesia sejak 1949.",
  openGraph: {
    title: "Tentang PT Sunan Rubber",
    description:
      "Pelajari sejarah, visi, dan misi PT Sunan Rubber — produsen crumb rubber SIR 20 terkemuka di Indonesia sejak 1949.",
  },
}

export default async function TentangPage() {
  const [info, timeline] = await Promise.all([
    getCompanyInfo(),
    getTimelineEvents(),
  ])

  return (
    <>
      <Breadcrumbs segments={[{ name: "tentang" }]} />
      <section className="relative pt-12 pb-20 lg:pt-20 lg:pb-28 overflow-hidden bg-green-deep">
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
          <div className="max-w-3xl">
            <span className="inline-block text-gold text-xs font-heading font-semibold tracking-[0.25em] uppercase mb-4">
              Profil Perusahaan
            </span>
            <h1 className="font-heading text-4xl md:text-5xl lg:text-6xl font-bold text-off-white leading-tight mb-6">
              Tentang{" "}
              <span className="text-gold">PT Sunan Rubber</span>
            </h1>
            <p className="text-off-white/70 text-base md:text-lg leading-relaxed max-w-2xl">
              {info.description}
            </p>
          </div>
        </div>
      </section>

      <section className="py-20 lg:py-28 bg-off-white">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center mb-20">
            <div className="relative rounded-2xl overflow-hidden">
              <AppImage
                src="https://picsum.photos/seed/about-factory-aerial/800/600"
                alt="Factory aerial view"
                width={800}
                height={600}
                className="w-full h-72 lg:h-96 object-cover"
              />
            </div>
            <div>
              <h2 className="font-heading text-2xl md:text-3xl font-bold text-graphite mb-4">
                Visi &amp; Misi
              </h2>
              <div className="mb-6">
                <h3 className="font-heading text-lg font-semibold text-green-deep mb-2">Visi</h3>
                <p className="text-graphite/70 text-sm leading-relaxed">{info.vision}</p>
              </div>
              <div>
                <h3 className="font-heading text-lg font-semibold text-green-deep mb-2">Misi</h3>
                <ul className="space-y-2">
                  {info.mission.map((item) => (
                    <li key={item} className="flex items-start gap-3 text-sm text-graphite/70">
                      <span className="w-1.5 h-1.5 rounded-full bg-gold mt-1.5 flex-shrink-0" />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="py-20 lg:py-28 bg-cream">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="text-center mb-16">
            <span className="inline-block text-gold-dark text-xs font-heading font-semibold tracking-[0.25em] uppercase mb-4">
              Perjalanan Kami
            </span>
            <h2 className="font-heading text-3xl md:text-4xl lg:text-5xl font-bold text-graphite mb-4">
              Evolusi &amp; Sejarah
            </h2>
            <p className="text-graphite/70 max-w-lg mx-auto text-sm md:text-base leading-relaxed">
              Dari pendirian pada 1949 hingga menjadi pemain utama industri crumb rubber nasional.
            </p>
          </div>

          <div className="relative max-w-4xl mx-auto">
            <div className="absolute left-[23px] md:left-1/2 md:-translate-x-px top-0 bottom-0 w-0.5 bg-gradient-to-b from-green-deep/40 via-green-deep/20 to-green-deep/5" />

            <div className="flex flex-col gap-20 md:gap-28">
              {timeline.map((event, index) => (
                <article key={event.year} className="relative group">
                  <div className="md:hidden">
                    <div className="flex items-start gap-5">
                      <div className="flex-shrink-0 relative z-10">
                        <div className="w-[46px] h-[46px] rounded-full border-2 border-green-deep/20 bg-off-white flex items-center justify-center">
                          <div className="w-2.5 h-2.5 rounded-full bg-green-deep transition-all duration-500 group-hover:scale-150 group-hover:bg-gold" />
                        </div>
                      </div>
                      <div className="flex-1">
                        <div className="rounded-xl overflow-hidden border border-cream mb-4">
                          <AppImage
                            src={event.image}
                            alt={event.title}
                            width={800}
                            height={500}
                            className="w-full h-44 object-cover"
                          />
                        </div>
                        <span className="font-heading text-2xl font-bold text-green-deep block mb-1">
                          {event.year}
                        </span>
                        <h3 className="font-heading text-lg font-bold text-graphite mb-2">{event.title}</h3>
                        <p className="text-graphite/70 text-sm leading-relaxed">{event.description}</p>
                      </div>
                    </div>
                  </div>

                  <div className={`hidden md:flex items-center gap-8 lg:gap-16 ${
                    index % 2 === 0 ? "flex-row" : "flex-row-reverse"
                  }`}>
                    <div className="flex-1">
                      {index % 2 === 0 ? (
                        <div className="pr-0 lg:pr-8">
                          <span className="font-heading text-5xl font-bold text-green-deep/10 leading-none transition-all duration-500 group-hover:text-green-deep/20 block mb-2">
                            {event.year}
                          </span>
                          <h3 className="font-heading text-2xl font-bold text-graphite mb-4">{event.title}</h3>
                          <p className="text-graphite/70 text-sm leading-relaxed">{event.description}</p>
                        </div>
                      ) : (
                        <div className="rounded-xl overflow-hidden border border-cream shadow-sm transition-all duration-500 group-hover:shadow-xl">
                          <AppImage
                            src={event.image}
                            alt={event.title}
                            width={800}
                            height={500}
                            className="w-full h-56 object-cover"
                          />
                        </div>
                      )}
                    </div>

                    <div className="flex-shrink-0 relative z-10">
                      <div className="w-14 h-14 rounded-full border-2 border-green-deep/20 bg-off-white flex items-center justify-center transition-all duration-500 group-hover:border-green-deep group-hover:shadow-xl">
                        <div className="w-3 h-3 rounded-full bg-green-deep transition-all duration-500 group-hover:scale-150 group-hover:bg-gold" />
                      </div>
                    </div>

                    <div className="flex-1">
                      {index % 2 !== 0 ? (
                        <div className="pl-0 lg:pl-8">
                          <span className="font-heading text-5xl font-bold text-green-deep/10 leading-none transition-all duration-500 group-hover:text-green-deep/20 block mb-2">
                            {event.year}
                          </span>
                          <h3 className="font-heading text-2xl font-bold text-graphite mb-4">{event.title}</h3>
                          <p className="text-graphite/70 text-sm leading-relaxed">{event.description}</p>
                        </div>
                      ) : (
                        <div className="rounded-xl overflow-hidden border border-cream shadow-sm transition-all duration-500 group-hover:shadow-xl">
                          <AppImage
                            src={event.image}
                            alt={event.title}
                            width={800}
                            height={500}
                            className="w-full h-56 object-cover"
                          />
                        </div>
                      )}
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="py-16 bg-green-deep">
        <div className="max-w-7xl mx-auto px-6 lg:px-8 text-center">
          <h2 className="font-heading text-2xl md:text-3xl font-bold text-off-white mb-4">
            Siap Bermitra dengan Kami?
          </h2>
          <p className="text-off-white/60 max-w-xl mx-auto text-sm md:text-base leading-relaxed mb-8">
            Hubungi tim kami untuk informasi lebih lanjut tentang produk dan kerja sama.
          </p>
          <Link
            href="/kontak"
            className="inline-flex items-center gap-2 bg-gold text-graphite px-8 py-3.5 rounded-full font-heading font-semibold text-sm tracking-wide hover:bg-gold-dark transition-all duration-300"
          >
            Hubungi Kami
          </Link>
        </div>
      </section>
    </>
  )
}
