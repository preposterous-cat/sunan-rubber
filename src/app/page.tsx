import type { Metadata } from "next"
import Hero from "@/components/Hero"
import AboutPreview from "@/components/AboutPreview"
import Stats from "@/components/Stats"
import Products from "@/components/Products"
import Keunggulan from "@/components/Keunggulan"
import NewsActivities from "@/components/NewsActivities"

export const metadata: Metadata = {
  title: "PT Sunan Rubber — Crumb Rubber Manufacturer Since 1949",
  description:
    "PT Sunan Rubber is a premier crumb rubber (SIR 20) manufacturer in Indonesia, producing 35,000 tons annually with over 400 skilled workers since 1949.",
  openGraph: {
    title: "PT Sunan Rubber — Crumb Rubber Manufacturer Since 1949",
    description:
      "PT Sunan Rubber is a premier crumb rubber (SIR 20) manufacturer in Indonesia, producing 35,000 tons annually with over 400 skilled workers since 1949.",
  },
}

export default function Home() {
  return (
    <>
      <Hero />
      <Stats />
      <AboutPreview />
      <Products />
      <Keunggulan />
      <NewsActivities />
    </>
  )
}
