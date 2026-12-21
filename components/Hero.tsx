import { PosterArt } from "./PosterArt"
import Link from "next/link"
import { ArrowUpRight, Scan } from "lucide-react"
import {
  SiGo,
  SiPostgresql,
  SiDocker,
  SiTypescript,
  SiLinux,
} from "react-icons/si"
import { FaAws } from "react-icons/fa"
import { profile } from "@/data/metadata.json"

const stack = [
  [SiGo, "Go"],
  [SiPostgresql, "PostgreSQL"],
  [FaAws, "AWS"],
  [SiDocker, "Docker"],
  [SiTypescript, "TypeScript"],
  [SiLinux, "Linux"],
] as const

export function Hero() {
  const parts = profile.name.split(" ")
  return (
    <>
      <section className="intro frame">
        <PosterArt />
        <div className="identity">
          <div className="role">
            <i /> {profile.title}
          </div>
          <h1>
            {parts.slice(0, -1).join(" ")} <br />
            {parts.at(-1)}
            <span>.</span>
          </h1>
          <p>
            I build backend systems, REST APIs, and cloud infrastructure with
            Go, PostgreSQL, and AWS.
          </p>
          <div className="actions">
            <Link className="solid" href="/projects">
              View projects <ArrowUpRight />
            </Link>
            <Link href="/about">
              About me <Scan size={19} />
            </Link>
          </div>
        </div>
      </section>
      <div className="stack frame">
        <Link href="#skills">
          <span>{"//"}</span> Tech stack
        </Link>
        {stack.map(([Icon, label]) => (
          <div key={label}>
            <Icon />
            {label}
          </div>
        ))}
      </div>
    </>
  )
}
