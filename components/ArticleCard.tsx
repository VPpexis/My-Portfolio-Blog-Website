import Link from "next/link"
import { ArrowUpRight, Calendar, Clock, Star } from "lucide-react"
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { formatShortDate } from "@/lib/format"

export interface ArticlePost {
  title: string
  slug: string
  description: string
  date: string
  updatedAt?: string
  tags: string[]
  category: string
  readingTime: number
}

interface ArticleCardProps {
  featured?: boolean
  post: ArticlePost
}

export function ArticleCard({ post, featured = false }: ArticleCardProps) {
  return (
    <Link
      href={`/blog/${post.slug}`}
      className="group block rounded-xl"
      aria-label={featured ? `Featured article: ${post.title}` : post.title}
    >
      <Card className="h-full gap-3 pt-5 transition-shadow group-hover:ring-primary/40 sm:pt-6">
        <CardHeader className="gap-3 px-5 sm:px-6">
          <div className="flex flex-wrap items-center gap-2 text-xs font-medium text-primary">
            {featured && (
              <span className="inline-flex items-center gap-1.5">
                <Star className="size-3.5 fill-current" aria-hidden="true" />
                Featured
              </span>
            )}
            <Badge
              variant="secondary"
              className="bg-muted text-muted-foreground"
            >
              {post.category}
            </Badge>
            <ArrowUpRight className="ml-auto size-5" aria-hidden="true" />
          </div>
          <CardTitle className="text-xl leading-snug font-semibold tracking-tight text-pretty transition-colors group-hover:text-primary">
            {post.title}
          </CardTitle>
        </CardHeader>
        <CardContent className="flex-1 px-5 pb-2 sm:px-6">
          <CardDescription className="text-sm leading-relaxed">
            {post.description}
          </CardDescription>
        </CardContent>
        <CardFooter className="flex-col items-start gap-3 bg-transparent px-5 sm:px-6">
          <div className="flex flex-wrap items-center gap-x-4 gap-y-2 font-mono text-xs text-muted-foreground">
            <span className="inline-flex items-center gap-1.5">
              <Calendar className="size-3.5" aria-hidden="true" />
              {formatShortDate(post.date)}
            </span>
            <span className="inline-flex items-center gap-1.5">
              <Clock className="size-3.5" aria-hidden="true" />
              {post.readingTime} min read
            </span>
          </div>
          {!featured && (
            <div className="flex flex-wrap gap-1.5">
              {post.tags.map((tag) => (
                <Badge
                  key={tag}
                  variant="outline"
                  className="font-mono text-[10px]"
                >
                  {tag}
                </Badge>
              ))}
            </div>
          )}
        </CardFooter>
      </Card>
    </Link>
  )
}
