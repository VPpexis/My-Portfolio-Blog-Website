"use client"

import { useEffect } from "react"
import { usePathname } from "next/navigation"

// Only watch content below the fold. First paint and route entrances use CSS.
const targets = [
  ".stack > *",
  ".work-heading",
  ".work",
  ".chapter",
  ".chapter-section .grid:not([data-slot]) > *",
  "#credentials a",
  "#contact a",
  ".chapter-section h2",
  ".end",
].join(",")

export function SectionMotion() {
  const path = usePathname()

  useEffect(() => {
    if (!("IntersectionObserver" in window)) return
    const motion = window.matchMedia("(prefers-reduced-motion: no-preference)")
    if (!motion.matches) return

    const observer = new IntersectionObserver((entries) => {
      let order = 0
      for (const { target, isIntersecting } of entries) {
        if (!isIntersecting) continue
        observer.unobserve(target)
        if (!motion.matches || target.matches(":focus-within")) continue
        target.animate(
          [
            { opacity: 0.35, translate: "0 14px" },
            { opacity: 1, translate: "0 0" },
          ],
          {
            duration: 460,
            delay: Math.min(order++, 4) * 45,
            easing: "cubic-bezier(.2,.75,.25,1)",
            fill: "backwards",
          },
        )
      }
    })

    document.querySelectorAll(targets).forEach((element) => {
      if (element.closest(".prose") || element.matches(".chapter h2")) return
      if (element.getBoundingClientRect().top >= window.innerHeight) {
        observer.observe(element)
      }
    })
    return () => observer.disconnect()
  }, [path])

  return null
}
