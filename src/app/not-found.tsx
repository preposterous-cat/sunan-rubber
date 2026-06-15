import Link from "next/link"

export default function NotFound() {
  return (
    <div className="min-h-[80vh] flex items-center justify-center bg-off-white">
      <div className="text-center px-6">
        <div className="w-24 h-24 rounded-2xl bg-green-deep/10 flex items-center justify-center mx-auto mb-8">
          <span className="font-heading text-5xl font-bold text-green-deep">?</span>
        </div>
        <h1 className="font-heading text-7xl md:text-8xl font-bold text-green-deep mb-4">404</h1>
        <h2 className="font-heading text-xl md:text-2xl font-bold text-graphite mb-3">
          Halaman Tidak Ditemukan
        </h2>
        <p className="text-graphite/70 text-sm md:text-base max-w-md mx-auto mb-8 leading-relaxed">
          Halaman yang Anda cari mungkin telah dipindahkan, dihapus, atau tidak pernah ada. Silakan kembali ke beranda.
        </p>
        <Link
          href="/"
          className="inline-flex items-center gap-2 bg-green-deep text-off-white px-8 py-3.5 rounded-full font-heading font-semibold text-sm tracking-wide hover:bg-green-moss transition-all duration-300"
        >
          <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" />
          </svg>
          Kembali ke Beranda
        </Link>
      </div>
    </div>
  )
}
