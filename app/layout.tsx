import type React from "react"
import type { Metadata } from "next"
import { Analytics } from "@/components/analytics"
import Header from "@/components/header"
import Footer from "@/components/footer"
import "./globals.css"
import "./editor.css"

const title = "Muhammed Ansar | Junior Full-Stack Developer"
const description = "MERN and TypeScript projects by Muhammed Ansar, including Justice Hub, a lawyer booking platform, and Ligua, a real-time transcription app."
const site = "https://portfolio1503.vercel.app"

export const metadata: Metadata = {
  manifest: "/manifest.json",
  metadataBase: new URL(site),
  title,
  description,
  authors: [{ name: "Muhammed Ansar" }],
  icons: { icon: "/favicon.ico", apple: "/apple-touch-icon.png" },
  openGraph: { type: "website", title, description, url: site, images: ["/favicon.png"] },
  twitter: { card: "summary", title, description, images: ["/favicon.png"] },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" className="dark">
      <body>
        <a className="skip-link" href="#main">Skip to content</a>
        <Header />
        <main id="main">{children}</main>
        <Footer />
        <Analytics />
      </body>
    </html>
  )
}
