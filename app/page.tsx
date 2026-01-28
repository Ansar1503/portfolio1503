import Hero from "@/components/hero";
import About from "@/components/about";
import Experience from "@/components/experience";
import Projects from "@/components/projects";
import Education from "@/components/education";
import Blog from "@/components/blog";
import Contact from "@/components/contact";
import type { Metadata } from "next";
import GalaxyBackground from "@/components/backgrounds/galaxybackrounds";

export const metadata: Metadata = {
  title: "Muhammed Ansar | MERN Stack & Full Stack Developer",
  description:
    "Muhammed Ansar is a MERN Stack and Full Stack Developer specializing in JavaScript, TypeScript, React, Next.js, Node.js, MongoDB, and AWS. Experienced in building scalable, production-ready web applications with clean architecture.",
};

export default function Home() {
  return (
    <div className="w-full">
      <GalaxyBackground />
      <Hero />
      <About />
      {/* <Experience /> */}
      <Projects />
      <Education />
      {/* <Blog /> */}
      <Contact />
    </div>
  );
}
