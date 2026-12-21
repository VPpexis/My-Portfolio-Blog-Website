import type { Metadata } from "next"
import siteData from "@/data/metadata.json"

const baseUrl = (
  process.env.NEXT_PUBLIC_SITE_URL ||
  (process.env.VERCEL_URL && `https://${process.env.VERCEL_URL}`) ||
  (process.env.NODE_ENV === "production"
    ? "https://www.vanphilippanugan.com"
    : "http://localhost:3000")
).replace(/\/+$/, "")

// Preview builds can inherit the production site URL. Keep their cards on the
// same deployment as the article while preserving the canonical site address.
const socialBase =
  process.env.VERCEL_ENV === "preview" && process.env.VERCEL_URL
    ? `https://${process.env.VERCEL_URL}`
    : baseUrl

export const siteConfig = {
  name: siteData.profile.name,
  title: siteData.profile.title,
  description: siteData.profile.description,
  url: baseUrl,
  socialBase,
  ogImage: `${socialBase}/assets/covers/servers.jpg`,
  links: siteData.socials,
} as const

interface PageMetadataOptions {
  title?: string
  description?: string
  path?: string
  ogImage?: string
  twitterImage?: string
  imageAlt?: string
  type?: "website" | "article"
  publishedTime?: string
  modifiedTime?: string
  tags?: string[]
}

export function createMetadata(options: PageMetadataOptions = {}): Metadata {
  const title = options.title
    ? `${options.title} — ${siteConfig.name}`
    : `${siteConfig.name} — ${siteConfig.title}`

  const description = options.description ?? siteConfig.description
  const url = options.path ? `${siteConfig.url}${options.path}` : siteConfig.url
  const ogImage = options.ogImage ?? siteConfig.ogImage
  const alt = options.imageAlt ?? title

  return {
    title,
    description,
    metadataBase: new URL(siteConfig.url),
    alternates: {
      canonical: url,
    },
    openGraph: {
      type: options.type ?? "website",
      title,
      description,
      url: `${socialBase}${options.path ?? ""}`,
      siteName: siteConfig.name,
      locale: "en_US",
      images: [{ url: ogImage, width: 1200, height: 630, type: "image/jpeg", alt }],
      ...(options.publishedTime && {
        publishedTime: options.publishedTime,
      }),
      ...(options.modifiedTime && {
        modifiedTime: options.modifiedTime,
      }),
      ...(options.tags && {
        tags: options.tags,
      }),
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [{ url: options.twitterImage ?? ogImage, alt }],
    },
  }
}
