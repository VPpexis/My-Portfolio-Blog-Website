"use client"
import Link from "next/link"
import { usePathname } from "next/navigation"
import { useState } from "react"
import { ArrowUpRight, Menu, X } from "lucide-react"
import { ModeToggle } from "./ModeToggle"

const pages = ["Home", "Projects", "About", "Blog"]
export function Navbar() {
  const path = usePathname()
  const [open, setOpen] = useState(false)
  return (
    <header
      className="mast"
      onKeyDown={(e) => {
        if (e.key === "Escape") setOpen(false)
      }}
    >
      <div className="frame">
        <Link href="/" className="brand" onClick={() => setOpen(false)}>
          <svg
            viewBox="0 0 40 32"
            width="40"
            fill="currentColor"
            aria-hidden="true"
          >
            <path d="M0 3h8v8H0zM8 11h8v8H8zM16 19h8v8h-8zM24 11h8v8h-8zM32 3h8v8h-8zM16 3h8v8h-8z" />
          </svg>
          vppexis<span>.</span>
        </Link>
        <nav id="pages" className={open ? "expanded" : ""}>
          {pages.map((label) => {
            const url = label === "Home" ? "/" : "/" + label.toLowerCase()
            return (
              <Link
                key={url}
                href={url}
                onClick={() => setOpen(false)}
                aria-current={
                  path === url || path.startsWith(url + "/")
                    ? "page"
                    : undefined
                }
              >
                {label}
              </Link>
            )
          })}
        </nav>
        <div className="controls">
          <ModeToggle />
          <Link
            href="/contact"
            className="solid"
            onClick={() => setOpen(false)}
          >
            Contact <ArrowUpRight />
          </Link>
          <button
            className="hamb"
            aria-expanded={open}
            aria-controls="pages"
            aria-label="Navigation menu"
            onClick={() => setOpen(!open)}
          >
            {open ? <X /> : <Menu />}
          </button>
        </div>
      </div>
    </header>
  )
}
