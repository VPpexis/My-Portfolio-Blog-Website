import path from "node:path"
import sharp from "sharp"
import { posts } from "#site/content"

const published = posts.filter(
  (post) => process.env.NODE_ENV !== "production" || !post.isDraft
)

export function generateStaticParams() {
  return published.map(({ slug }) => ({ slug }))
}

export function socialImage(height: 630 | 600) {
  return async function GET(
    _request: Request,
    { params }: { params: Promise<{ slug: string }> }
  ) {
    const { slug } = await params
    const post = published.find((post) => post.slug === slug)
    if (!post) return new Response("Not found", { status: 404 })

    const source = path.join(process.cwd(), "public/assets", post.socialImage.src)
    const image = await sharp(source)
      .autoOrient()
      .resize(1200, height, { fit: "cover", position: "centre" })
      .jpeg({ quality: 85 })
      .toBuffer()

    return new Response(new Uint8Array(image), {
      headers: { "Content-Type": "image/jpeg" },
    })
  }
}
