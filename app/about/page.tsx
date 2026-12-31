import type { Metadata } from "next"
import { cacheLife, cacheTag } from "next/cache"
import Image from "next/image"
import Link from "next/link"
import { getShowcaseItems } from "@/lib/showcase"

export const metadata: Metadata = {
  title: "About — Photographer Portfolio",
  description: "Practice, biography, and exhibition notes.",
}

const PRACTICE_DETAILS = [
  { label: "Medium", value: "6x7 Medium Format & 35mm Monochrome" },
  { label: "Print Process", value: "Silver Gelatin & Archival Pigment" },
  { label: "Focus", value: "Architecture, Natural Light, Stillness" },
  { label: "Studio", value: "New York & Available Worldwide" },
]

const EXHIBITIONS = [
  { year: "2026", title: "Quiet Apertures — Solo Presentation, New York" },
  { year: "2025", title: "Form & Shadow — Group Monograph, Zurich" },
  { year: "2024", title: "Silver Studies — Annual Print Fair, Paris" },
]

export default async function AboutPage() {
  "use cache"
  cacheLife("max")
  cacheTag("showcase")

  const items = await getShowcaseItems()
  const portrait = items[1] ?? items[0]

  return (
    <main className="bg-background text-foreground min-h-dvh px-[5%] pt-28 pb-20 transition-colors duration-500 ease-out">
      <section
        aria-labelledby="about-heading"
        className="mx-auto grid max-w-6xl grid-cols-1 items-start gap-12 lg:grid-cols-12 lg:gap-16"
      >
        <div className="lg:col-span-7">
          <p className="text-xs font-light tracking-[-0.04em] uppercase">
            About
          </p>

          <h1
            id="about-heading"
            className="mt-4 max-w-2xl text-4xl leading-[1.02] font-light tracking-[-0.04em] sm:text-6xl"
          >
            Working slowly with natural light, geometry, and silence.
          </h1>

          <div className="mt-8 flex max-w-xl flex-col gap-5 text-base leading-relaxed font-light tracking-[-0.04em] sm:text-lg">
            <p>
              This archive gathers ongoing photographic studies across concrete
              architecture, coastal horizons, and quiet interior spaces. Each
              frame is composed in camera with minimal intervention and printed
              for permanence.
            </p>
            <p>
              Available for editorial commissions, architectural monographs, and
              limited-edition archival prints in collaboration with galleries
              and design studios.
            </p>
          </div>

          <section aria-labelledby="practice-heading" className="mt-14">
            <h2
              id="practice-heading"
              className="text-xs font-light tracking-[-0.04em] uppercase"
            >
              Practice
            </h2>

            <dl className="mt-5 grid grid-cols-1 gap-x-10 gap-y-6 sm:grid-cols-2">
              {PRACTICE_DETAILS.map((detail) => (
                <div key={detail.label}>
                  <dt className="text-xs font-light tracking-[-0.04em] uppercase">
                    {detail.label}
                  </dt>
                  <dd className="mt-1 text-base font-normal tracking-[-0.04em]">
                    {detail.value}
                  </dd>
                </div>
              ))}
            </dl>
          </section>

          <section aria-labelledby="exhibitions-heading" className="mt-14">
            <h2
              id="exhibitions-heading"
              className="text-xs font-light tracking-[-0.04em] uppercase"
            >
              Selected Exhibitions
            </h2>

            <ul className="mt-5 flex flex-col gap-4">
              {EXHIBITIONS.map((item) => (
                <li
                  key={item.title}
                  className="flex flex-wrap items-baseline gap-4 text-base font-light tracking-[-0.04em]"
                >
                  <span className="font-normal tabular-nums">{item.year}</span>
                  <span>{item.title}</span>
                </li>
              ))}
            </ul>
          </section>

          <nav aria-label="Secondary" className="mt-14 flex gap-8 text-base font-normal tracking-[-0.04em]">
            <Link href="/" className="nav-link-underline">
              View Archive
            </Link>
            <Link href="/contact" className="nav-link-underline">
              Inquiries
            </Link>
          </nav>
        </div>

        {portrait ? (
          <figure className="lg:col-span-5">
            <div className="aspect-[9/16] w-full max-w-sm overflow-hidden">
              <Image
                src={portrait.image}
                alt={portrait.title}
                width={810}
                height={1440}
                sizes="(max-width: 1024px) 90vw, 32vw"
                preload
                fetchPriority="high"
                placeholder={portrait.blurDataURL ? "blur" : "empty"}
                blurDataURL={portrait.blurDataURL}
                className="h-full w-full object-cover"
              />
            </div>
            <figcaption className="mt-3 text-xs font-light tracking-[-0.04em]">
              {portrait.title}
            </figcaption>
          </figure>
        ) : null}
      </section>
    </main>
  )
}
