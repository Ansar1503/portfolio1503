import { Button } from "@/components/ui/button"
import { Download, Github, Linkedin, Mail } from "lucide-react"
import Link from "next/link"

export default function Hero() {
  return (
    <section
      id="home"
      className="py-20 md:py-32 flex flex-col items-center justify-center min-h-[90vh]"
    >
      <div className="container px-4 md:px-6 mx-auto">
        <div className="flex flex-col items-center space-y-4 text-center">
          <div className="space-y-2">
            <h1 className="text-3xl font-bold tracking-tighter sm:text-4xl md:text-5xl lg:text-6xl/none">
              Hi, I&apos;m <span className="gradient-text">Muhammed Ansar</span>
            </h1>

            <p className="mx-auto max-w-[700px] text-xl text-muted-foreground md:text-2xl">
              Junior Full-Stack Developer · MERN &amp; TypeScript
            </p>
          </div>

          <div className="max-w-[720px] text-muted-foreground">
            <p className="text-lg">
              I build booking and e-commerce apps in Kerala. My recent work
              includes keeping lawyer appointments from being booked twice and
              showing live transcripts while someone speaks.
            </p>
          </div>

          <div className="flex flex-col sm:flex-row gap-4 mt-6">
            <Button asChild size="lg" className="rounded-full">
              <Link href="#projects">View my projects</Link>
            </Button>

            <Button asChild variant="outline" size="lg" className="rounded-full">
              <a
                href="/MuhammedAnsarMA.pdf"
                download
              >
                <Download className="mr-2 h-4 w-4" />
                Download Resume
              </a>
            </Button>
          </div>

          <div className="flex gap-4 mt-6">
            <Button variant="ghost" size="icon" asChild>
              <Link
                href="https://github.com/Ansar1503"
                target="_blank"
                rel="noopener noreferrer"
              >
                <Github className="h-5 w-5" />
                <span className="sr-only">GitHub</span>
              </Link>
            </Button>

            <Button variant="ghost" size="icon" asChild>
              <Link
                href="https://linkedin.com/in/ansar1503"
                target="_blank"
                rel="noopener noreferrer"
              >
                <Linkedin className="h-5 w-5" />
                <span className="sr-only">LinkedIn</span>
              </Link>
            </Button>

            <Button variant="ghost" size="icon" asChild>
              <Link href="mailto:muhammedansarma3@gmail.com">
                <Mail className="h-5 w-5" />
                <span className="sr-only">Email</span>
              </Link>
            </Button>
          </div>
        </div>

      </div>
    </section>
  )
}
