import { readdir } from "node:fs/promises"
import path from "node:path"
import { cacheLife, cacheTag } from "next/cache"
import sharp from "sharp"
import type { GlassLensItem } from "@/components/ui/glass-lens-carousel"

/**
 * Reads converted AVIF works from `public/works` and generates tiny 9:16
 * inline blur previews, cached in the static shell via Cache Components.
 */
export async function getShowcaseItems(): Promise<GlassLensItem[]> {
  "use cache"
  cacheLife("max")
  cacheTag("showcase")

  const worksDir = path.join(process.cwd(), "public", "works")
  const entries = await readdir(worksDir)
  const files = entries
    .filter((name) => name.toLowerCase().endsWith(".avif"))
    .sort((a, b) => a.localeCompare(b, undefined, { numeric: true }))

  return Promise.all(
    files.map(async (file, index) => {
      const filePath = path.join(worksDir, file)
      let blurDataURL: string | undefined

      try {
        const tiny = await sharp(filePath)
          .resize(9, 16, { fit: "cover" })
          .webp({ quality: 45 })
          .toBuffer()
        blurDataURL = `data:image/webp;base64,${tiny.toString("base64")}`
      } catch {
        blurDataURL = undefined
      }

      return {
        image: `/works/${file}`,
        title: `Frame ${String(index + 1).padStart(2, "0")}`,
        blurDataURL,
      }
    })
  )
}
