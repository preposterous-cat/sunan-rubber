import type { Metadata } from "next"
import { Space_Grotesk, Inter } from "next/font/google"
import "./globals.css"
import Navbar from "@/components/Navbar"
import Footer from "@/components/Footer"
import ProposalButton from "@/components/ProposalButton"
import WhatsAppButton from "@/components/WhatsAppButton"
import BackToTop from "@/components/BackToTop"

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-space-grotesk",
  display: "swap",
})

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
})

const siteName = "PT Sunan Rubber"

export const metadata: Metadata = {
  title: {
    default: `${siteName} — Crumb Rubber Manufacturer Since 1949`,
    template: `%s — ${siteName}`,
  },
  description:
    "PT Sunan Rubber is a premier crumb rubber (SIR 20) manufacturer in Indonesia, producing 35,000 tons annually with over 400 skilled workers. Quality is Our Way of Life.",
  metadataBase: new URL("https://www.sunanrubber.com"),
  openGraph: {
    type: "website",
    siteName,
    locale: "id_ID",
  },
}

const organizationJsonLd = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: "PT Sunan Rubber",
  url: "https://www.sunanrubber.com",
  logo: "https://www.sunanrubber.com/logo.png",
  description:
    "Indonesia's premier crumb rubber manufacturer producing SIR 20 since 1949.",
  address: [
    { "@type": "PostalAddress", addressLocality: "Jakarta", addressCountry: "ID", streetAddress: "Jl. Depaten Baru No.25-27" },
    { "@type": "PostalAddress", addressLocality: "Palembang", addressRegion: "Sumatera Selatan", addressCountry: "ID", streetAddress: "Jl. Abiskusno Cokrosuyoso" },
  ],
  contactPoint: { "@type": "ContactPoint", telephone: "+62-711-356442", email: "sunan@mdp.net.id", contactType: "customer service" },
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="id" className={`${spaceGrotesk.variable} ${inter.variable} h-full scroll-smooth`}>
      <body className="min-h-full flex flex-col font-sans bg-off-white text-graphite antialiased">
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationJsonLd) }} />
        <Navbar />
        <main className="flex-1">{children}</main>
        <Footer />
        <ProposalButton />
        <WhatsAppButton />
        <BackToTop />
      </body>
    </html>
  )
}
