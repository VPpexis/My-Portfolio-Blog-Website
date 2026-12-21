import { socialImage } from "@/lib/social-image"

export { generateStaticParams } from "@/lib/social-image"
export const dynamic = "force-static"
export const GET = socialImage(630)
