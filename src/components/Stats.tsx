import { getCompanyInfo } from "@/sanity/service"

function FactoryIcon({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <path d="M2 21V7l4 2v12" />
      <path d="M6 21V3l4 2v16" />
      <path d="M10 21V9l4 2v10" />
      <path d="M14 21v-7l4 2v5" />
      <path d="M18 21V5l4 2v14" />
      <path d="M2 21h20" />
    </svg>
  )
}

function PeopleIcon({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <path d="M16 21v-2a4 4 0 00-4-4H6a4 4 0 00-4 4v2" />
      <circle cx="9" cy="7" r="4" />
      <path d="M22 21v-2a4 4 0 00-3-3.87" />
      <path d="M16 3.13a4 4 0 010 7.75" />
    </svg>
  )
}

function ClockIcon({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="12" cy="12" r="10" />
      <polyline points="12 6 12 12 16 14" />
    </svg>
  )
}

const statIcons = [FactoryIcon, PeopleIcon, ClockIcon]

export default async function Stats() {
  const { stats } = await getCompanyInfo()
  const primary = stats[0]
  const secondary = stats.slice(1)

  return (
    <section id="skala" className="relative py-24 lg:py-32 bg-cream">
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
            Angka &amp; Fakta
          </span>
          <h2 className="font-heading text-3xl md:text-4xl lg:text-5xl font-bold text-graphite mb-4">
            Skala Operasional
          </h2>
          <p className="text-graphite/70 max-w-lg mx-auto text-sm md:text-base leading-relaxed">
            Kapasitas produksi masif yang didukung tenaga ahli dan operasional 24 jam non-stop.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5 lg:gap-6 max-w-5xl mx-auto">
          <div className="md:row-span-2 group relative overflow-hidden rounded-2xl bg-gradient-to-br from-green-deep to-green-moss p-8 lg:p-10 flex flex-col justify-between min-h-[280px] md:min-h-[400px] transition-all duration-500 hover:shadow-2xl hover:shadow-green-deep/25">
            <div className="absolute inset-0 opacity-[0.06]"
              style={{
                backgroundImage: `radial-gradient(circle at 30% 40%, rgba(255,255,255,0.3) 1px, transparent 1px)`,
                backgroundSize: "20px 20px",
              }}
            />

            <div className="relative z-10 flex items-start justify-between">
              <span className="text-gold/80 text-xs font-heading font-semibold tracking-wider uppercase">
                {primary.label}
              </span>
              <FactoryIcon className="w-8 h-8 text-gold/30 transition-all duration-500 group-hover:text-gold/50 group-hover:scale-110" />
            </div>

            <div className="relative z-10">
              <div className="flex items-baseline gap-2 mb-2">
                <span className="font-heading text-5xl lg:text-7xl font-bold text-off-white tracking-tight">
                  {primary.value}
                </span>
                <span className="font-heading text-lg lg:text-xl font-semibold text-off-white/70">
                  {primary.unit}
                </span>
              </div>
              <p className="text-off-white/60 text-sm leading-relaxed max-w-xs">
                {primary.description}
              </p>
            </div>

            <div className="absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r from-gold/40 via-gold/20 to-transparent transition-all duration-500 group-hover:h-1.5" />
          </div>

          {secondary.map((stat, index) => {
            const Icon = statIcons[index + 1]
            return (
              <div
                key={stat.label}
                className="group relative overflow-hidden rounded-2xl bg-white border border-cream/80 p-8 lg:p-10 flex flex-col justify-between min-h-[200px] transition-all duration-500 hover:shadow-xl hover:shadow-green-deep/15 hover:-translate-y-0.5 hover:border-green-deep/20"
              >
                <div className="relative z-10 flex items-start justify-between">
                  <span className="text-graphite-light text-xs font-heading font-semibold tracking-wider uppercase">
                    {stat.label}
                  </span>
                  <Icon className="w-7 h-7 text-green-deep/20 transition-all duration-500 group-hover:text-green-deep/40 group-hover:scale-110" />
                </div>

                <div className="relative z-10">
                  <div className="flex items-baseline gap-2 mb-2">
                    <span className="font-heading text-4xl lg:text-5xl font-bold text-green-deep tracking-tight transition-colors duration-300 group-hover:text-green-moss">
                      {stat.value}
                    </span>
                    <span className="font-heading text-base lg:text-lg font-semibold text-graphite-light">
                      {stat.unit}
                    </span>
                  </div>
                  <p className="text-graphite/70 text-sm leading-relaxed max-w-xs">
                    {stat.description}
                  </p>
                </div>

                <div className="absolute inset-0 rounded-2xl ring-1 ring-inset ring-green-deep/5 group-hover:ring-green-deep/15 transition-all duration-500" />
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
