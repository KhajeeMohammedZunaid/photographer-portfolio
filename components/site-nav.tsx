"use client"

import * as React from "react"
import Image from "next/image"
import Link from "next/link"
import gsap from "gsap"
import { ThemeToggle } from "@/components/theme-toggle"

interface NavItem {
  label: string
  href: string
  image: string
}

const PRIMARY_LINKS: NavItem[] = [
  { label: "Archive", href: "/", image: "/works/frame-01.avif" },
  { label: "About", href: "/about", image: "/works/frame-02.avif" },
  { label: "Contact", href: "/contact", image: "/works/frame-03.avif" },
]

const SERIES_LINKS: NavItem[] = [
  { label: "Selected Stills", href: "/", image: "/works/frame-04.avif" },
  { label: "Practice", href: "/about", image: "/works/frame-05.avif" },
  { label: "Commissions", href: "/contact", image: "/works/frame-06.avif" },
]

const SOCIAL_LINKS = [
  { label: "Instagram", href: "https://instagram.com" },
  { label: "Behance", href: "https://behance.net" },
  { label: "Are.na", href: "https://are.na" },
]

/**
 * Persistent minimal black-and-white navigation bar and GSAP clip-path menu.
 */
export function SiteNav() {
  const rootRef = React.useRef<HTMLDivElement>(null)
  const menuRef = React.useRef<HTMLElement>(null)
  const imageWrapperRef = React.useRef<HTMLDivElement>(null)
  const imagesRef = React.useRef<HTMLDivElement>(null)
  const hamburgerRef = React.useRef<HTMLButtonElement>(null)
  const closeBtnRef = React.useRef<HTMLButtonElement>(null)
  const isAnimatingRef = React.useRef(false)
  const isOpenRef = React.useRef(false)

  const closeMenu = React.useCallback(() => {
    const menu = menuRef.current
    const imageWrapper = imageWrapperRef.current
    if (!menu || !imageWrapper || !isOpenRef.current) return

    isAnimatingRef.current = true
    const tl = gsap.timeline({
      onComplete: () => {
        isOpenRef.current = false
        isAnimatingRef.current = false
        menu.setAttribute("aria-hidden", "true")
      },
    })

    tl.to(imageWrapper, {
      clipPath: "inset(0 0 100% 0)",
      duration: 0.75,
      ease: "power2.inOut",
    }).to(
      menu,
      {
        clipPath: "inset(0 0 100% 0)",
        duration: 0.75,
        ease: "power2.inOut",
      },
      "<+0.075"
    )
  }, [])

  const openMenu = React.useCallback(() => {
    const menu = menuRef.current
    const imageWrapper = imageWrapperRef.current
    if (!menu || !imageWrapper || isAnimatingRef.current) return

    isAnimatingRef.current = true
    isOpenRef.current = true
    menu.setAttribute("aria-hidden", "false")

    const fadeItems = menu.querySelectorAll(".nav-fade-item")
    const tl = gsap.timeline({
      onComplete: () => {
        isAnimatingRef.current = false
      },
    })

    tl.set(menu, { clipPath: "inset(100% 0 0 0)" })
    tl.set(imageWrapper, { clipPath: "inset(100% 0 0 0)" })
    tl.set(fadeItems, { opacity: 0, y: 40 })

    tl.to(menu, {
      clipPath: "inset(0% 0 0 0)",
      duration: 0.95,
      ease: "power2.inOut",
    })
      .to(
        imageWrapper,
        {
          clipPath: "inset(0% 0 0 0)",
          duration: 0.95,
          ease: "power2.inOut",
        },
        "<+0.075"
      )
      .to(
        fadeItems,
        {
          opacity: 1,
          y: 0,
          duration: 0.5,
          ease: "power2.out",
          stagger: { each: 0.05 },
        },
        "-=0.45"
      )
  }, [])

  const revealHoverImage = React.useCallback((src: string) => {
    const container = imagesRef.current
    if (!container || !window.matchMedia("(min-width: 1024px)").matches) return

    const layer = document.createElement("div")
    layer.className = "nav-image-layer"
    layer.style.zIndex = String(Date.now())

    const img = document.createElement("img")
    img.src = src
    img.alt = ""
    layer.append(img)
    container.append(layer)

    while (container.childElementCount >= 12 && container.firstElementChild) {
      container.firstElementChild.remove()
    }

    gsap.fromTo(
      layer,
      { clipPath: "inset(100% 0 0 0)", scale: 1.3 },
      {
        clipPath: "inset(0% 0 0 0)",
        scale: 1,
        duration: 0.75,
        ease: "power2.out",
      }
    )
  }, [])

  React.useEffect(() => {
    const ctx = gsap.context(() => {
      const hamburgerLines = hamburgerRef.current?.querySelectorAll("span")
      const closeLines = closeBtnRef.current?.querySelectorAll("span")

      const tlHamburger = hamburgerLines
        ? gsap
            .timeline({ paused: true })
            .to(hamburgerLines, {
              x: 60,
              stagger: { each: 0.2 },
              duration: 0.7,
              ease: "power3.out",
            })
        : null

      const tlClose =
        closeLines && closeLines.length >= 2
          ? gsap
              .timeline({ paused: true })
              .to(closeLines[0], {
                x: 60,
                duration: 0.7,
                ease: "power3.out",
              })
              .to(
                closeLines[1],
                {
                  y: 60,
                  duration: 0.7,
                  ease: "power3.out",
                },
                "<+0.2"
              )
          : null

      const hBtn = hamburgerRef.current
      const cBtn = closeBtnRef.current

      const onHamburgerEnter = () => tlHamburger?.play()
      const onHamburgerLeave = () => tlHamburger?.reverse()
      const onCloseEnter = () => tlClose?.play()
      const onCloseLeave = () => tlClose?.reverse()

      hBtn?.addEventListener("mouseenter", onHamburgerEnter)
      hBtn?.addEventListener("mouseleave", onHamburgerLeave)
      cBtn?.addEventListener("mouseenter", onCloseEnter)
      cBtn?.addEventListener("mouseleave", onCloseLeave)

      const onKeyDown = (event: KeyboardEvent) => {
        if (event.key === "Escape" && isOpenRef.current) {
          closeMenu()
        }
      }
      window.addEventListener("keydown", onKeyDown)

      return () => {
        hBtn?.removeEventListener("mouseenter", onHamburgerEnter)
        hBtn?.removeEventListener("mouseleave", onHamburgerLeave)
        cBtn?.removeEventListener("mouseenter", onCloseEnter)
        cBtn?.removeEventListener("mouseleave", onCloseLeave)
        window.removeEventListener("keydown", onKeyDown)
      }
    }, rootRef)

    return () => ctx.revert()
  }, [closeMenu])

  return (
    <div ref={rootRef}>
      <header className="fixed top-5 right-6 z-30 sm:top-6 sm:right-8">
        <button
          ref={hamburgerRef}
          type="button"
          onClick={openMenu}
          aria-label="Open navigation menu"
          className="nav-hamburger outline-none"
        >
          <span aria-hidden="true" />
          <span aria-hidden="true" />
          <span aria-hidden="true" />
        </button>
      </header>

      <aside
        ref={menuRef}
        aria-label="Site navigation"
        aria-hidden="true"
        style={{ clipPath: "inset(100% 0 0 0)" }}
        className="bg-foreground text-background fixed inset-0 z-40 h-dvh w-full overflow-y-auto will-change-[clip-path]"
      >
        <div className="absolute top-5 right-6 z-50 sm:top-6 sm:right-8">
          <button
            ref={closeBtnRef}
            type="button"
            onClick={closeMenu}
            aria-label="Close navigation menu"
            className="nav-close outline-none"
          >
            <span aria-hidden="true" />
            <span aria-hidden="true" />
          </button>
        </div>

        <div className="flex h-full w-full gap-4">
          <div className="hidden h-full w-2/5 pr-6 lg:block">
            <div
              ref={imageWrapperRef}
              style={{ clipPath: "inset(100% 0 0 0)" }}
              className="h-full w-full will-change-[clip-path]"
            >
              <div ref={imagesRef} className="relative h-full w-full overflow-hidden">
                <div className="nav-image-layer">
                  <Image
                    src="/works/frame-01.avif"
                    alt=""
                    fill
                    sizes="40vw"
                    className="object-cover"
                  />
                </div>
              </div>
            </div>
          </div>

          <nav
            aria-label="Primary"
            className="flex h-full w-full flex-col justify-between px-8 pt-24 pb-10 lg:w-3/5 lg:px-20 lg:pt-24 lg:pb-12"
          >
            <div>
              <div className="nav-fade-item flex items-center justify-between">
                <p className="text-xs font-light tracking-[-0.04em] uppercase">
                  Index
                </p>
                <ThemeToggle className="text-background" />
              </div>

              <div className="nav-fade-item mt-6 grid grid-cols-1 gap-6 sm:grid-cols-2">
                <ul className="flex flex-col gap-2 text-3xl font-light tracking-[-0.04em] sm:text-5xl">
                  {PRIMARY_LINKS.map((item) => (
                    <li
                      key={item.label}
                      onMouseEnter={() => revealHoverImage(item.image)}
                      className="nav-fade-item w-max"
                    >
                      <Link
                        href={item.href}
                        onClick={closeMenu}
                        className="nav-link-underline block font-light tracking-[-0.04em]"
                      >
                        {item.label}
                      </Link>
                    </li>
                  ))}
                </ul>

                <ul className="flex flex-col gap-2 text-3xl font-light tracking-[-0.04em] sm:text-5xl">
                  {SERIES_LINKS.map((item) => (
                    <li
                      key={item.label}
                      onMouseEnter={() => revealHoverImage(item.image)}
                      className="nav-fade-item w-max"
                    >
                      <Link
                        href={item.href}
                        onClick={closeMenu}
                        className="nav-link-underline block font-light tracking-[-0.04em]"
                      >
                        {item.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="mt-12 flex flex-col gap-8">
              <div className="nav-fade-item">
                <h2 className="text-xs font-light tracking-[-0.04em] uppercase">
                  Social
                </h2>
                <ul className="mt-3 flex flex-wrap gap-6 text-base font-normal tracking-[-0.04em] sm:text-lg">
                  {SOCIAL_LINKS.map((social) => (
                    <li key={social.label}>
                      <a
                        href={social.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="nav-link-underline block"
                      >
                        {social.label}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="nav-fade-item">
                <h2 className="text-xs font-light tracking-[-0.04em] uppercase">
                  Direct
                </h2>
                <address className="mt-3 flex flex-wrap items-center gap-4 text-base font-normal tracking-[-0.04em] not-italic sm:text-lg">
                  <a href="mailto:studio@archive.photo" className="nav-link-underline">
                    studio@archive.photo
                  </a>
                  <span aria-hidden="true">/</span>
                  <a href="tel:+12125550148" className="nav-link-underline">
                    +1 212 555 0148
                  </a>
                </address>
              </div>
            </div>
          </nav>
        </div>
      </aside>
    </div>
  )
}
