import Link from "next/link"
import Image from "next/image"
import { ArrowUpRight, ArrowRight } from "lucide-react"
import { projects } from "@/data/metadata.json"

export function Projects() {
  return (
    <section id="projects" className="frame showcase">
      <div className="work-heading">
        <h2>Selected work</h2>
        <Link href="/projects">
          All projects <ArrowRight size={18} />
        </Link>
      </div>
      <div className="works">
        {projects.map((p, i) => (
          <a
            href={p.link}
            key={p.title}
            target="_blank"
            rel="noreferrer"
            className="work"
          >
            <div>
              <Image
                src={p.image}
                alt=""
                fill
                sizes="(min-width: 960px) 23vw, (min-width: 600px) 48vw, 96vw"
              />
              <small>0{i + 1}</small>
            </div>
            <h3>
              {p.title} <ArrowUpRight size={22} />
            </h3>
            <p>{p.tags.slice(0, 3).join(" / ")}</p>
          </a>
        ))}
      </div>
    </section>
  )
}
