"use client"

import * as React from "react"
import { ContrastIcon } from "@hugeicons/core-free-icons"
import { HugeiconsIcon } from "@hugeicons/react"
import { motion } from "motion/react"
import { useTheme } from "next-themes"
import { cn } from "@/lib/utils"

const emptySubscribe = () => () => {}

/**
 * Bright, icon-only theme toggle animated smoothly with Motion.
 */
export function ThemeToggle({ className }: { className?: string }) {
  const { resolvedTheme, setTheme } = useTheme()
  const mounted = React.useSyncExternalStore(
    emptySubscribe,
    () => true,
    () => false
  )

  const isDark = mounted && resolvedTheme === "dark"

  return (
    <motion.button
      type="button"
      onClick={() => setTheme(isDark ? "light" : "dark")}
      aria-label={isDark ? "Switch to light theme" : "Switch to dark theme"}
      whileTap={{ scale: 0.9 }}
      className={cn(
        "text-foreground inline-flex cursor-pointer items-center justify-center bg-transparent p-1 outline-none",
        className
      )}
    >
      {mounted ? (
        <motion.span
          className="inline-flex items-center justify-center"
          initial={false}
          animate={{ rotate: isDark ? 180 : 0 }}
          transition={{ type: "spring", stiffness: 200, damping: 24 }}
        >
          <HugeiconsIcon
            icon={ContrastIcon}
            size={20}
            strokeWidth={1.75}
            aria-hidden="true"
          />
        </motion.span>
      ) : (
        <span className="block size-5" aria-hidden="true" />
      )}
    </motion.button>
  )
}
