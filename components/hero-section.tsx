import { cacheLife, cacheTag } from "next/cache"
import { GlassLensCarousel } from "@/components/ui/glass-lens-carousel"
import { getShowcaseItems } from "@/lib/showcase"

/**
 * Cached full-viewport hero section centered on the GlassLensCarousel showcase.
 */
export async function HeroSection() {
  "use cache"
  cacheLife("max")
  cacheTag("showcase")

  const items = await getShowcaseItems()
  const preloadSet = new Set<string>()
  if (items.length > 0) {
    preloadSet.add(items[0].image)
    if (items.length > 1) preloadSet.add(items[1].image)
    if (items.length > 2) preloadSet.add(items[items.length - 1].image)
  }

  return (
    <div className="bg-background text-foreground relative h-dvh w-full overflow-hidden transition-colors duration-500 ease-out">
      {Array.from(preloadSet).map((href) => (
        <link
          key={href}
          rel="preload"
          as="image"
          type="image/avif"
          href={href}
          fetchPriority="high"
        />
      ))}

      <GlassLensCarousel items={items} className="h-full w-full" />
    </div>
  )
}
