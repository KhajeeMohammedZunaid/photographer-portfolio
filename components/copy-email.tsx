"use client"

import * as React from "react"
import { AnimatePresence, motion } from "motion/react"

/**
 * Minimal borderless copy-to-clipboard action for the studio email.
 */
export function CopyEmail({ email }: { email: string }) {
  const [copied, setCopied] = React.useState(false)

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(email)
      setCopied(true)
      window.setTimeout(() => setCopied(false), 1800)
    } catch {
      setCopied(false)
    }
  }

  return (
    <button
      type="button"
      onClick={handleCopy}
      className="text-foreground inline-flex cursor-pointer items-center bg-transparent p-0 text-sm font-normal tracking-[-0.04em] outline-none"
    >
      <AnimatePresence mode="wait" initial={false}>
        <motion.span
          key={copied ? "copied" : "copy"}
          initial={{ opacity: 0, y: 4 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -4 }}
          transition={{ duration: 0.18 }}
        >
          {copied ? "Copied to clipboard" : "Copy address"}
        </motion.span>
      </AnimatePresence>
    </button>
  )
}
