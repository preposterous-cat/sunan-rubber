import { companyTimeline } from "@/lib/data"
import AppImage from "./AppImage"

function TimelineContent({ year, title, description, align }: {
  year: number
  title: string
  description: string
  align: "left" | "right"
}) {
  return (
    <div className={`${align === "right" ? "text-right" : "text-left"}`}>
      <span className="font-heading text-5xl font-bold text-green-deep/10 leading-none transition-all duration-500 group-hover:text-green-deep/20 block mb-1">
        {year}
      </span>
      <h3 className="font-heading text-xl font-bold text-graphite mb-3">
        {title}
      </h3>
      <p className="text-graphite/70 text-sm leading-relaxed">
        {description}
      </p>
    </div>
  )
}

const timelineImages = [
  {
    src: "https://placehold.co/600x400/1B3A2D/C4A35A?text=1949+Foundation&font=inter",
    alt: "1949 — Pendirian perusahaan oleh investor Singapura",
  },
  {
    src: "https://placehold.co/600x400/2D5A3E/C4A35A?text=1968+Nationalization&font=inter",
    alt: "1968 — Nasionalisasi perusahaan ke tangan Indonesia",
  },
  {
    src: "https://placehold.co/600x400/3D3D3D/C4A35A?text=1973+Crumb+Rubber+SIR20&font=inter",
    alt: "1973 — Fokus produksi Crumb Rubber SIR 20",
  },
]

export default function Timeline() {
  return (
    <section id="sejarah" className="relative py-24 lg:py-32 overflow-hidden bg-off-white">
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-green-deep/10 to-transparent" />

      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="text-center mb-16 lg:mb-20">
          <span className="inline-block text-gold-dark text-xs font-heading font-semibold tracking-[0.25em] uppercase mb-4">
            Perjalanan Kami
          </span>
          <h2 className="font-heading text-3xl md:text-4xl lg:text-5xl font-bold text-graphite mb-4">
            Evolusi &amp; Sejarah
          </h2>
          <p className="text-graphite/70 max-w-lg mx-auto text-sm md:text-base leading-relaxed">
            Dari 1949 hingga kini — perjalanan panjang membangun kepercayaan dan kualitas di industri
            crumb rubber nasional.
          </p>
        </div>

        <div className="relative max-w-5xl mx-auto">
          <div className="absolute left-[23px] top-0 bottom-0 w-0.5 bg-gradient-to-b from-green-deep/30 via-green-deep/15 to-green-deep/5 md:left-1/2 md:-translate-x-px" />

          <div className="flex flex-col gap-16 md:gap-24">
            {companyTimeline.map((event, index) => (
              <article key={event.year} className="relative group">
                <div className="md:hidden">
                  <div className="flex items-start gap-5">
                    <div className="flex-shrink-0 relative z-10">
                      <div className="w-[46px] h-[46px] rounded-full border-2 border-green-deep/20 bg-off-white flex items-center justify-center transition-all duration-500 group-hover:border-green-deep group-hover:shadow-lg group-hover:shadow-green-deep/10">
                        <div className="w-2.5 h-2.5 rounded-full bg-green-deep transition-all duration-500 group-hover:scale-150 group-hover:bg-gold" />
                      </div>
                    </div>
                    <div className="flex-1 pt-2.5">
                      <span className="font-heading text-2xl font-bold text-green-deep block mb-1">
                        {event.year}
                      </span>
                      <h3 className="font-heading text-lg font-bold text-graphite mb-2">
                        {event.title}
                      </h3>
                      <div className="mb-3 rounded-lg overflow-hidden border border-cream">
                        <AppImage
                          src={timelineImages[index].src}
                          alt={timelineImages[index].alt}
                          width={600}
                          height={400}
                          className="w-full h-48 object-cover"
                        />
                      </div>
                      <p className="text-graphite/70 text-sm leading-relaxed">
                        {event.description}
                      </p>
                    </div>
                  </div>
                </div>

                <div className={`hidden md:flex items-center gap-8 lg:gap-16 ${
                  index % 2 === 0 ? "flex-row" : "flex-row-reverse"
                }`}>
                  <div className="flex-1">
                    {index % 2 === 0 ? (
                      <div className="pr-0 lg:pr-4">
                        <TimelineContent
                          year={event.year}
                          title={event.title}
                          description={event.description}
                          align="right"
                        />
                      </div>
                    ) : (
                      <div className="rounded-xl overflow-hidden border border-cream shadow-sm transition-all duration-500 group-hover:shadow-lg group-hover:shadow-green-deep/10">
                        <AppImage
                          src={timelineImages[index].src}
                          alt={timelineImages[index].alt}
                          width={600}
                          height={400}
                          className="w-full h-56 object-cover"
                        />
                      </div>
                    )}
                  </div>

                  <div className="flex-shrink-0 relative z-10">
                    <div className="w-14 h-14 rounded-full border-2 border-green-deep/20 bg-off-white flex items-center justify-center transition-all duration-500 group-hover:border-green-deep group-hover:shadow-xl group-hover:shadow-green-deep/15">
                      <div className="w-3 h-3 rounded-full bg-green-deep transition-all duration-500 group-hover:scale-150 group-hover:bg-gold" />
                    </div>
                  </div>

                  <div className="flex-1">
                    {index % 2 !== 0 ? (
                      <div className="pl-0 lg:pl-4">
                        <TimelineContent
                          year={event.year}
                          title={event.title}
                          description={event.description}
                          align="left"
                        />
                      </div>
                    ) : (
                      <div className="rounded-xl overflow-hidden border border-cream shadow-sm transition-all duration-500 group-hover:shadow-lg group-hover:shadow-green-deep/10">
                        <AppImage
                          src={timelineImages[index].src}
                          alt={timelineImages[index].alt}
                          width={600}
                          height={400}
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

      <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-green-deep/10 to-transparent" />
    </section>
  )
}
