import { ArrowUpRight } from "lucide-react"
import { Card, CardContent } from "@/components/ui/card"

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

export default function Projects() {
  return (
    <section id="projects" className="container mx-auto max-w-6xl px-4 py-20">
      <h2 className="mb-10 text-3xl font-bold tracking-tight sm:text-5xl">Selected projects</h2>
      <div className="grid gap-5 md:grid-cols-2">
        {projects.map((project, index) => (
          <Card key={project.name} className={index === 0 ? "border-primary/50 bg-primary/5 md:col-span-2" : ""}>
            <CardContent className="flex h-full flex-col items-start gap-3 p-6 md:p-8">
              <p className="text-sm text-muted-foreground">{project.purpose}</p>
              <h3 className="text-2xl font-bold">{project.name}</h3>
              <p className="max-w-3xl leading-relaxed">{project.description}</p>
              <p className="mb-3 text-sm text-muted-foreground">{project.stack}</p>
              <div className="mt-auto flex flex-wrap gap-5">
                {project.links.map(link => (
                  <a key={link.href} href={link.href} aria-label={project.name + " " + link.label}
                     target="_blank" rel="noopener noreferrer"
                     className="inline-flex items-center gap-1 font-medium underline underline-offset-4">
                    {link.label}<ArrowUpRight size={16} aria-hidden="true" />
                  </a>
                ))}
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </section>
  )
}
