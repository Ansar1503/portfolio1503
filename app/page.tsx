import Hero from "@/components/hero";
import About from "@/components/about";
import Projects from "@/components/projects";
import Education from "@/components/education";
import Contact from "@/components/contact";

export default function Home() {
  return (
    <div className="w-full">
      <Hero />
      <Projects />
      <About />
      <Education />
      <Contact />
    </div>
  );
}
