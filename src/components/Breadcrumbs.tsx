import Link from "next/link"

const labelMap: Record<string, string> = {
  tentang: "Tentang",
  sertifikasi: "Sertifikasi & Penghargaan",
  galeri: "Galeri",
  news: "News",
  karir: "Karir",
  kontak: "Kontak",
  produk: "Produk",
}

export default function Breadcrumbs({ segments }: { segments: { name: string; href?: string }[] }) {
  return (
    <nav aria-label="Breadcrumb" className="max-w-7xl mx-auto px-6 lg:px-8 pt-6">
      <ol className="flex items-center gap-2 text-xs text-graphite-light">
        <li>
          <Link href="/" className="hover:text-green-deep transition-colors">Beranda</Link>
        </li>
        {segments.map((seg, i) => (
          <li key={seg.name} className="flex items-center gap-2">
            <svg className="w-3 h-3 text-graphite-lighter" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
            </svg>
            {seg.href ? (
              <Link href={seg.href} className="hover:text-green-deep transition-colors">
                {labelMap[seg.name] || seg.name}
              </Link>
            ) : (
              <span className="text-graphite">{labelMap[seg.name] || seg.name}</span>
            )}
          </li>
        ))}
      </ol>
    </nav>
  )
}
