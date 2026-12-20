const layers = {
  projects: ["guides", "lower", "lattice", "upper"],
  blog: ["guides", "sheets", "page", "quotes"],
  about: ["scope", "lens", "iris", "pupil"],
  contact: ["tracks", "beam", "plane", "relay"],
  tags: ["guides", "tabs", "hash", "index"],
}

export type Artwork = keyof typeof layers

export function PageArt({ name }: { name: Artwork }) {
  return (
    <svg className="page-art" aria-hidden="true" viewBox="0 0 480 260">
      {layers[name].map((part) => {
        const id = name + "-" + part
        return (
          <image
            key={part}
            className={id}
            href={`/assets/layers/${id}.svg`}
            width="480"
            height="260"
          />
        )
      })}
    </svg>
  )
}

// Stable per-post rhythm, including posts with a common series prefix.
export function ArticleArt({ slug }: { slug: string }) {
  const key = [...slug].reduce(
    (sum, char) => (sum * 31 + char.charCodeAt(0)) >>> 0,
    0,
  )
  return (
    <svg className="article-art" aria-hidden="true" viewBox="0 0 214 40">
      <path d="M0 20H214" stroke="currentColor" strokeOpacity=".35" />
      {Array.from({ length: 32 }, (_, i) => {
        const height =
          4 + ((slug.charCodeAt(i % slug.length) + (key >>> (i % 24))) % 16) * 2
        return (
          <rect
            key={i}
            x={i * 6}
            y={20 - height / 2}
            width={i % 4 === 0 ? 4 : 2}
            height={height}
            fill={i % 4 === 0 ? "#79a4c7" : "currentColor"}
          />
        )
      })}
      <circle cx="206" cy="20" r="6" fill="none" stroke="currentColor" />
      <circle cx="206" cy="20" r="2" fill="currentColor" />
    </svg>
  )
}
