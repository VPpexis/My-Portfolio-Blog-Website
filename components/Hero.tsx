import Image from "next/image"
import Link from "next/link"
import { ArrowRight, ArrowUpRight } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Container } from "@/components/ui/container"
import { AnimatedGreeting } from "./AnimatedGreeting"
import { profile } from "@/data/metadata.json"

export function Hero() {
  return (
    <section className="bg-linear-to-br from-background via-background to-primary/5">
      <Container className="grid items-center gap-6 pb-10 sm:pb-14 md:grid-cols-[1.1fr_1fr] lg:pb-16">
        <div>
          <p className="eyebrow flex items-center gap-3">
            <AnimatedGreeting />
            <span className="h-px w-8 bg-primary/50" />
            Computer Engineer
          </p>
          <h1 className="mt-5 max-w-[8.5ch] text-[clamp(2.75rem,14vw,4.5rem)] leading-[0.99] font-bold tracking-[-0.06em] md:text-[clamp(3.5rem,6.6vw,5.5rem)]">
            {profile.name}
            <span className="text-primary">.</span>
          </h1>
          <p className="mt-5 max-w-[48ch] text-base leading-relaxed text-pretty text-muted-foreground lg:text-lg">
            {profile.description}
          </p>
          <div className="mt-7 flex flex-wrap items-center gap-3">
            <Button asChild size="lg">
              <Link href="/projects">
                View projects <ArrowRight />
              </Link>
            </Button>
            <Button variant="outline" size="lg" asChild>
              <Link href="/contact">Get in touch</Link>
            </Button>
            <Link
              href="/about"
              className="hidden min-[460px]:inline-flex md:hidden lg:inline-flex min-h-11 items-center gap-1 px-2 text-sm font-medium hover:text-primary"
            >
              About me <ArrowUpRight className="size-4" />
            </Link>
          </div>
        </div>
        <Image
          src="/assets/backend.svg"
          alt=""
          width={580}
          height={460}
          loading="eager"
          className="w-full max-w-xs justify-self-center sm:max-w-sm md:max-w-none"
        />
      </Container>
    </section>
  )
}
