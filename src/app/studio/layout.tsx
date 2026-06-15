import type { Metadata } from "next"
import type { Viewport } from "next"

export const metadata: Metadata = {
  title: "PT Sunan Rubber CMS",
}

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  minimumScale: 1,
  maximumScale: 1,
  userScalable: false,
}

export default function StudioLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  )
}
