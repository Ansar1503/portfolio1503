"use client"

import { useState } from "react"
import { ArrowRight, FileCode2, FileText } from "lucide-react"

const files = {
  "booking.ts": [
    "// Justice Hub · checkout reservation",
    "export async function reserveSlot(",
    "  key: string, bookingId: string",
    ") {",
    "  return redis.set(key, bookingId, {",
    "    NX: true,",
    "    EX: 10 * 60,",
    "  });",
    "}",
  ],
  "about.ts": [
    "export const developer = {",
    '  name: "Muhammed Ansar",',
    '  location: "Thrissur, Kerala",',
    '  languages: ["TypeScript", "JavaScript"],',
    '  frontend: "React",',
    '  backend: ["Node.js", "Express"],',
    '  data: ["MongoDB", "Redis"],',
    "};",
  ],
}

function highlight(line: string) {
  if (line.startsWith("//")) return <span className="comment">{line}</span>
  return line.split(/("[^"]*"|\b(?:export|async|function|const|return|string|true|\d+)\b)/g).map((part, i) => {
    const color = part.startsWith('"') ? "literal" : /^(string|true|\d+)$/.test(part) ? "value" :
      /^(export|async|function|const|return)$/.test(part) ? "keyword" : undefined
    return <span key={i} className={color}>{part}</span>
  })
}

export default function Hero() {
  const [file, setFile] = useState<keyof typeof files>("booking.ts")
  return (
    <section id="home" className="intro">
      <div className="intro-copy">
        <p className="greeting">// Hello, I’m</p>
        <h1>Muhammed Ansar</h1>
        <h2>Junior <em>Full-Stack Developer</em></h2>
        <p className="stack-summary">Working with <strong>MERN</strong> and <strong>TypeScript</strong> in Kerala.</p>
        <div className="hero-actions">
          <a href="#projects" className="primary-action">View projects <ArrowRight size={19} /></a>
          <a href="/MuhammedAnsarMA.pdf" download className="secondary-action">Résumé <FileText size={18} /></a>
        </div>
      </div>
      <div className="code-window">
        <div className="file-switcher" aria-label="Code examples" role="group">
          {(["about.ts", "booking.ts"] as const).map(name =>
            <button key={name} type="button" aria-pressed={file === name} onClick={() => setFile(name)}>
              <FileCode2 size={16} />{name}
            </button>
          )}
        </div>
        <div className="code-body" tabIndex={0} role="region" aria-label={file + " example"}>
          <pre><code>{files[file].map((line, i) =>
            <span className="code-line" key={i}><span aria-hidden="true" className="line-number">{i + 1}</span>{highlight(line)}{"\n"}</span>
          )}</code></pre>
        </div>
      </div>
    </section>
  )
}
