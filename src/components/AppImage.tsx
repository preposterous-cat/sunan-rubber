import { buildSrc, buildSrcSet } from "@/lib/image"

interface AppImageProps {
  src: string
  alt: string
  width?: number
  height?: number
  fill?: boolean
  className?: string
  priority?: boolean
}

export default function AppImage({
  src: rawSrc,
  alt,
  width,
  height,
  fill,
  className = "",
  priority,
}: AppImageProps) {
  const src = buildSrc(rawSrc, width)
  const srcSet = buildSrcSet(rawSrc, [480, 768, 1024, 1280])

  if (fill) {
    return (
      <img
        src={src}
        srcSet={srcSet || undefined}
        alt={alt}
        loading={priority ? "eager" : "lazy"}
        decoding={priority ? "sync" : "async"}
        className={`absolute inset-0 w-full h-full ${className}`}
      />
    )
  }

  return (
    <img
      src={src}
      srcSet={srcSet || undefined}
      alt={alt}
      width={width}
      height={height}
      loading={priority ? "eager" : "lazy"}
      decoding={priority ? "sync" : "async"}
      className={className}
    />
  )
}
