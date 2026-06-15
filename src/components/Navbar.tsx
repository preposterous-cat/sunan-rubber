"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import { useState } from "react"

const navLinks = [
  { href: "/", label: "Beranda" },
  { href: "/tentang", label: "Tentang" },
  { href: "/sertifikasi", label: "Sertifikasi" },
  { href: "/galeri", label: "Galeri" },
  { href: "/news", label: "News" },
  { href: "/karir", label: "Karir" },
  { href: "/kontak", label: "Kontak" },
]

export default function Navbar() {
  const pathname = usePathname()
  const [mobileOpen, setMobileOpen] = useState(false)

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-off-white/95 backdrop-blur-md border-b border-cream">
      <nav className="max-w-7xl mx-auto px-6 lg:px-8 h-16 flex items-center justify-between">
        <Link href="/" className="flex items-center gap-3 group">
          <div className="w-9 h-9 bg-green-deep rounded-full flex items-center justify-center transition-transform duration-300 group-hover:scale-105">
            <span className="text-off-white font-heading font-bold text-sm tracking-tight">SR</span>
          </div>
          <div className="flex flex-col leading-tight">
            <span className="font-heading font-semibold text-graphite text-sm lg:text-base">PT Sunan Rubber</span>
            <span className="text-[10px] lg:text-[11px] text-graphite/60 tracking-wider uppercase">Since 1949</span>
          </div>
        </Link>

        <div className="hidden md:flex items-center gap-1">
          {navLinks.map((link) => {
            const isActive = link.href === "/"
              ? pathname === "/"
              : pathname.startsWith(link.href)
            return (
              <Link
                key={link.href}
                href={link.href}
                className={`relative px-4 py-2 text-sm transition-colors duration-200 rounded-full ${
                  isActive
                    ? "text-green-deep font-medium"
                    : "text-graphite/70 hover:text-green-deep"
                }`}
              >
                {link.label}
                {isActive && (
                  <span className="absolute inset-0 bg-green-deep/5 rounded-full" />
                )}
              </Link>
            )
          })}
        </div>

        <button
          onClick={() => setMobileOpen(!mobileOpen)}
          className="md:hidden flex flex-col gap-1.5 p-2 group"
          aria-label="Menu"
        >
          <span className={`block w-6 h-0.5 bg-graphite rounded transition-all duration-300 ${mobileOpen ? "rotate-45 translate-y-2" : ""}`} />
          <span className={`block w-4 h-0.5 bg-graphite rounded transition-all duration-300 ${mobileOpen ? "opacity-0" : ""}`} />
          <span className={`block w-6 h-0.5 bg-graphite rounded transition-all duration-300 ${mobileOpen ? "-rotate-45 -translate-y-2" : ""}`} />
        </button>
      </nav>

      {mobileOpen && (
        <div className="md:hidden border-t border-cream bg-off-white">
          <div className="px-6 py-4 space-y-2">
            {navLinks.map((link) => {
              const isActive = link.href === "/"
                ? pathname === "/"
                : pathname.startsWith(link.href)
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  onClick={() => setMobileOpen(false)}
                  className={`block px-4 py-3 rounded-xl text-sm transition-colors duration-200 ${
                    isActive
                      ? "bg-green-deep/10 text-green-deep font-medium"
                      : "text-graphite/70 hover:bg-green-deep/5"
                  }`}
                >
                  {link.label}
                </Link>
              )
            })}
          </div>
        </div>
      )}
    </header>
  )
}
