import { Files, UserRound, GraduationCap, Mail, Terminal } from "lucide-react"

const sections = [
  { label: "Projects", href: "#projects", icon: Files },
  { label: "About", href: "#about", icon: UserRound },
  { label: "Education", href: "#education", icon: GraduationCap },
  { label: "Contact", href: "#contact", icon: Mail },
]

export default function Header() {
  return (
    <>
      <header className="workbench-header">
        <a className="wordmark" href="/"><Terminal aria-hidden="true" /> Muhammed Ansar</a>
        <nav aria-label="Main navigation">
          {sections.filter(section => section.label !== "Education").map(section =>
            <a key={section.href} href={section.href}>{section.label}</a>
          )}
        </nav>
      </header>
      <nav className="activity-rail" aria-label="Section shortcuts">
        {sections.map(({ label, href, icon: Icon }) =>
          <a key={href} href={href} aria-label={label} title={label}><Icon size={21} /></a>
        )}
      </nav>
    </>
  )
}
