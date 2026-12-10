import Hero from "@/components/hero";
import About from "@/components/about";
import Projects from "@/components/projects";
import Education from "@/components/education";
import Contact from "@/components/contact";
import GalaxyBackground from "@/components/backgrounds/galaxybackrounds";

export default function Home() {
  return (
    <div className="w-full">
      <GalaxyBackground />
      <Hero />
      <About />
      <Projects />
      <Education />
      <Contact />
    </div>
  );
}
