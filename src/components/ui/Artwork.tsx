import clsx from 'clsx'

interface ArtworkProps {
  src: string
  alt: string
  sizes: string
  width?: number
  height?: number
  priority?: boolean
  className?: string
}

/** Every raster has 640, 1024 and full-size variants from `pnpm images`. */
export function Artwork({ src, alt, sizes, width = 1536, height = 1024, priority, className }: ArtworkProps) {
  const base = src.replace(/\.webp$/, '')
  const srcSet = (extension: string) => `${base}-640.${extension} 640w, ${base}-1024.${extension} 1024w, ${base}.${extension} ${width}w`
  return (
    <picture>
      <source type="image/avif" srcSet={srcSet('avif')} sizes={sizes} />
      <img
        src={src}
        srcSet={srcSet('webp')}
        sizes={sizes}
        alt={alt}
        width={width}
        height={height}
        loading={priority ? 'eager' : 'lazy'}
        fetchPriority={priority ? 'high' : 'auto'}
        decoding="async"
        className={clsx('size-full object-cover', className)}
      />
    </picture>
  )
}
