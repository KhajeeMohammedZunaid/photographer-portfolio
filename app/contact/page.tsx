import type { Metadata } from "next"
import { cacheLife, cacheTag } from "next/cache"
import Image from "next/image"
import Link from "next/link"
import { CopyEmail } from "@/components/copy-email"
import { getShowcaseItems } from "@/lib/showcase"

export const metadata: Metadata = {
  title: "Contact — Photographer Portfolio",
  description: "Commissions, print editions, and studio representation.",
}

const CHANNELS = [
  { label: "Instagram", href: "https://instagram.com" },
  { label: "Behance", href: "https://behance.net" },
  { label: "Are.na", href: "https://are.na" },
]

export default async function ContactPage() {
  "use cache"
  cacheLife("max")
  cacheTag("showcase")

  const items = await getShowcaseItems()
  const still = items[2] ?? items[0]

  return (
    <main className="bg-background text-foreground min-h-dvh px-[5%] pt-28 pb-20 transition-colors duration-500 ease-out">
      <section
        aria-labelledby="contact-heading"
        className="mx-auto grid max-w-6xl grid-cols-1 items-start gap-12 lg:grid-cols-12 lg:gap-16"
      >
        <div className="lg:col-span-7">
          <p className="text-xs font-light tracking-[-0.04em] uppercase">
            Contact
          </p>

          <h1
            id="contact-heading"
            className="mt-4 max-w-2xl text-4xl leading-[1.02] font-light tracking-[-0.04em] sm:text-6xl"
          >
            Commissions, editorial assignments, and print editions.
          </h1>

          <p className="mt-8 max-w-lg text-base leading-relaxed font-light tracking-[-0.04em] sm:text-lg">
            For project availability, archival print inquiries, or exhibition
            loans, reach the studio directly by email or telephone.
          </p>

          <address className="mt-12 flex flex-col gap-8 not-italic">
            <div>
              <h2 className="text-xs font-light tracking-[-0.04em] uppercase">
                Studio Email
              </h2>
              <div className="mt-2 flex flex-wrap items-baseline gap-6">
                <a
                  href="mailto:studio@archive.photo"
                  className="nav-link-underline text-2xl font-light tracking-[-0.04em] sm:text-3xl"
                >
                  studio@archive.photo
                </a>
                <CopyEmail email="studio@archive.photo" />
              </div>
            </div>

            <div>
              <h2 className="text-xs font-light tracking-[-0.04em] uppercase">
                Telephone
              </h2>
              <p className="mt-2">
                <a
                  href="tel:+12125550148"
                  className="nav-link-underline text-xl font-light tracking-[-0.04em] sm:text-2xl"
                >
                  +1 212 555 0148
                </a>
              </p>
            </div>

            <div>
              <h2 className="text-xs font-light tracking-[-0.04em] uppercase">
                Location
              </h2>
              <p className="mt-2 text-base font-normal tracking-[-0.04em]">
                New York — By Appointment
              </p>
            </div>
          </address>

          <section aria-labelledby="channels-heading" className="mt-12">
            <h2
              id="channels-heading"
              className="text-xs font-light tracking-[-0.04em] uppercase"
            >
              Elsewhere
            </h2>

            <ul className="mt-3 flex flex-wrap gap-8 text-base font-normal tracking-[-0.04em]">
              {CHANNELS.map((channel) => (
                <li key={channel.label}>
                  <a
                    href={channel.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="nav-link-underline"
                  >
                    {channel.label}
                  </a>
                </li>
              ))}
            </ul>
          </section>

          <nav aria-label="Secondary" className="mt-14 flex gap-8 text-base font-normal tracking-[-0.04em]">
            <Link href="/" className="nav-link-underline">
              View Archive
            </Link>
            <Link href="/about" className="nav-link-underline">
              About Practice
            </Link>
          </nav>
        </div>

        {still ? (
          <figure className="lg:col-span-5">
            <div className="aspect-[9/16] w-full max-w-sm overflow-hidden">
              <Image
                src={still.image}
                alt={still.title}
                width={810}
                height={1440}
                sizes="(max-width: 1024px) 90vw, 32vw"
                preload
                fetchPriority="high"
                placeholder={still.blurDataURL ? "blur" : "empty"}
                blurDataURL={still.blurDataURL}
                className="h-full w-full object-cover"
              />
            </div>
            <figcaption className="mt-3 text-xs font-light tracking-[-0.04em]">
              {still.title}
            </figcaption>
          </figure>
        ) : null}
      </section>
    </main>
  )
}
