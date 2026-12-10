import { ArrowUpRight } from "lucide-react"

const projects = [
  {
    name: "Justice Hub",
    purpose: "Legal consultation booking",
    description: "Clients can find a lawyer, book an appointment and join a video consultation. I used a Redis lock during checkout, then a MongoDB transaction and unique index to prevent two clients from booking the same slot.",
    stack: "React · TypeScript · MongoDB · Redis · Stripe · Socket.IO",
    links: [
      { label: "Backend code", href: "https://github.com/Ansar1503/Justice-Hub-Server" },
      { label: "Live demo", href: "https://justiceui2.vercel.app/" },
    ],
  },
  {
    name: "Ligua",
    purpose: "Multilingual speech-to-text",
    description: "Ligua shows words as someone speaks. I streamed microphone audio over Socket.IO to the Gemini Live API and kept interim text separate so revisions don’t duplicate the final transcript.",
    stack: "Socket.IO · Gemini Live API",
    links: [
      { label: "Live demo", href: "https://ligua-trascription.onrender.com/" },
      { label: "Source code", href: "https://github.com/Ansar1503/Ligua" },
    ],
  },
  {
    name: "Bagify",
    purpose: "Bag storefront and order management",
    description: "Customers can save bags, check out with Razorpay and manage orders. I reserved stock for a limited time during payment retries so customers could finish checkout.",
    stack: "MERN · Razorpay · AWS EC2 · Amazon S3",
    links: [
      { label: "Live demo", href: "https://bagify.webhop.me/" },
      { label: "Source code", href: "https://github.com/Ansar1503/Bagify" },
    ],
  },
  {
    name: "Paradise Resort",
    purpose: "Resort booking management",
    description: "Guests submit their stay dates through a validated booking form. Staff can search and sort reservations and move through paginated results in an admin dashboard.",
    stack: "React · TypeScript · Tailwind CSS · Express · MongoDB",
    links: [
      { label: "Live demo", href: "https://resortparaside.vercel.app/" },
      { label: "Backend", href: "https://paradiseresort.onrender.com/" },
    ],
  },
  {
    name: "Speedo",
    purpose: "Travel speed visualizer",
    description: "Speedo takes GPS coordinates from a CSV file and maps speed along the route, showing where a journey sped up or slowed down.",
    stack: "GPS data · CSV",
    links: [{ label: "Live demo", href: "https://speedo-navy.vercel.app/" }],
  },
]

const waveform = [8, 16, 28, 12, 38, 18, 52, 26, 11, 42, 68, 33, 18, 50, 30, 12, 24, 54, 36, 16, 28, 10]

export default function Projects() {
  return (
    <section id="projects" className="work-section">
      <h2 className="section-title">Selected projects</h2>
      <div className="project-grid">
        {projects.map((project, i) => (
          <article className="work-card" key={project.name}>
            {i < 3 && <div aria-hidden="true" className={["cover legal-cover", "cover audio-cover", "cover bag-cover"][i]}>
              {i === 1 && waveform.map((height, j) => <i key={j} style={{ height }} />)}
            </div>}
            <div className="work-details">
              <h3>{project.name}</h3>
              <p>{project.purpose}</p>
              <details><summary>Implementation details</summary><p>{project.description}</p></details>
              <p className="tech-list">{project.stack}</p>
              <div className="work-links">
                {project.links.map(link => <a key={link.href} href={link.href} aria-label={project.name + " " + link.label}
                  target="_blank" rel="noopener noreferrer">{link.label}<ArrowUpRight size={14} /></a>)}
              </div>
            </div>
          </article>
        ))}
      </div>
    </section>
  )
}
