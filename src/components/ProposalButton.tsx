import Link from "next/link"

export default function ProposalButton() {
  return (
    <Link
      href="/proposal"
      className="fixed bottom-28 right-6 z-40 group"
      aria-label="Lihat Proposal"
    >
      <div className="flex items-center gap-2 bg-white/90 backdrop-blur-sm border border-cream rounded-full px-4 py-2 shadow-lg shadow-black/5 transition-all duration-300 hover:shadow-xl hover:shadow-green-deep/10 hover:border-green-deep/20 hover:-translate-y-0.5">
        <span className="text-sm">📋</span>
        <span className="text-xs font-medium text-graphite-light group-hover:text-green-deep transition-colors">
          Proposal
        </span>
      </div>
      <span className="absolute -top-10 right-0 bg-graphite text-off-white text-xs px-3 py-1.5 rounded-lg opacity-0 group-hover:opacity-100 transition-opacity duration-300 whitespace-nowrap shadow-lg">
        Lihat proposal & harga
      </span>
    </Link>
  )
}
