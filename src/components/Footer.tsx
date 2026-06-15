import { companyInfo } from "@/lib/data"

export default function Footer() {
  return (
    <footer id="kontak" className="relative bg-green-deep text-off-white">
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-gold/30 to-transparent" />

      <div className="max-w-7xl mx-auto px-6 lg:px-8 pt-16 lg:pt-20 pb-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 lg:gap-16 mb-16">
          <div>
            <div className="flex items-center gap-3 mb-5">
              <div className="w-11 h-11 rounded-full bg-off-white/10 flex items-center justify-center">
                <span className="font-heading font-bold text-gold text-sm">SR</span>
              </div>
              <div>
                <span className="font-heading font-semibold text-sm block leading-tight">{companyInfo.name}</span>
                <span className="text-[10px] text-off-white/50 tracking-wider uppercase">Since 1949</span>
              </div>
            </div>
            <p className="text-off-white/60 text-sm leading-relaxed max-w-xs">
              Indonesia&rsquo;s trusted crumb rubber (SIR 20) manufacturer. Committed to quality, consistency, and industrial excellence.
            </p>
          </div>

          <div>
            <h3 className="font-heading font-semibold text-gold text-xs tracking-[0.2em] uppercase mb-5">
              {companyInfo.headOffice.title}
            </h3>
            <div className="space-y-2">
              <p className="text-off-white/80 text-sm leading-relaxed">
                {companyInfo.headOffice.address}
              </p>
              <p className="text-off-white/60 text-sm">
                {companyInfo.headOffice.city}, {companyInfo.headOffice.country}
              </p>
            </div>
          </div>

          <div>
            <h3 className="font-heading font-semibold text-gold text-xs tracking-[0.2em] uppercase mb-5">
              {companyInfo.factory.title}
            </h3>
            <div className="space-y-2">
              <p className="text-off-white/80 text-sm leading-relaxed">
                {companyInfo.factory.address}
              </p>
              <p className="text-off-white/60 text-sm">
                {companyInfo.factory.city}, {companyInfo.factory.province}
              </p>
              <p className="text-off-white/60 text-sm">{companyInfo.factory.country}</p>
            </div>
          </div>

          <div className="md:col-span-3 lg:col-span-1">
            <h3 className="font-heading font-semibold text-gold text-xs tracking-[0.2em] uppercase mb-5">
              Kontak
            </h3>
            <div className="space-y-3">
              <a
                href={`tel:${companyInfo.phone}`}
                className="flex items-center gap-3 text-off-white/80 hover:text-gold text-sm transition-colors"
              >
                <svg className="w-4 h-4 flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="1.5">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                </svg>
                {companyInfo.phone}
              </a>
              <a
                href={`mailto:${companyInfo.email}`}
                className="flex items-center gap-3 text-off-white/80 hover:text-gold text-sm transition-colors"
              >
                <svg className="w-4 h-4 flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="1.5">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                </svg>
                {companyInfo.email}
              </a>
            </div>
          </div>
        </div>

        <div className="border-t border-off-white/10 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-off-white/50 text-xs">
            &copy; {new Date().getFullYear()} {companyInfo.name}. All rights reserved.
          </p>
          <div className="flex items-center gap-6">
            <span className="text-off-white/50 text-xs hover:text-off-white/70 transition-colors cursor-pointer">Kebijakan Privasi</span>
            <span className="text-off-white/50 text-xs hover:text-off-white/70 transition-colors cursor-pointer">Syarat &amp; Ketentuan</span>
          </div>
        </div>
      </div>
    </footer>
  )
}
