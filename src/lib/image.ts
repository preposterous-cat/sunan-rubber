const SANITY_CDN = /^https:\/\/cdn\.sanity\.io\/images\//

export function buildSrc(src: string, width?: number): string {
  if (SANITY_CDN.test(src)) {
    const url = new URL(src)
    if (width) url.searchParams.set("w", String(width))
    url.searchParams.set("q", "80")
    url.searchParams.set("auto", "format")
    return url.toString()
  }
  return src
}

export function buildSrcSet(src: string, widths: number[]): string {
  if (!SANITY_CDN.test(src)) return ""
  return widths.map((w) => `${buildSrc(src, w)} ${w}w`).join(", ")
}
