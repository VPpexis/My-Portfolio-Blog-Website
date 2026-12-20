import { ArrowUp } from "lucide-react"
import { socialLinks } from "@/lib/socials"
import { profile } from "@/data/metadata.json"

export function Footer() {
  return (
    <footer className="frame end">
      <span>
        © {new Date().getFullYear()} {profile.name}
      </span>
      {socialLinks.map(({ platform, label, href }) => (
        <a href={href} key={platform}>
          {label}
        </a>
      ))}
      <a href="#">
        Top <ArrowUp size={16} />
      </a>
    </footer>
  )
}
