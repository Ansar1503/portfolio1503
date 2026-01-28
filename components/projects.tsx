import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { ExternalLink, Github } from "lucide-react";
import Link from "next/link";
import OpenSource from "./open-source";

export default function Projects() {
  const projects = [
    {
      title: "Justice Hub – Legal Consultancy Booking Platform",
      description:
        "A full-stack legal consultancy platform enabling clients to book lawyers with role-based access, secure authentication, and real-time communication. Built using Clean Architecture principles for scalability and maintainability.",
      tags: ["MERN", "Clean Architecture", "JWT", "Google OAuth", "WebSocket"],
      codeLink: "https://github.com/Ansar1503/Justice-Hub-Server",
      liveLink: "https://justiceui2.vercel.app/",
    },
    {
      title: "Bagify – E-Commerce Platform for Bag Sales",
      description:
        "A complete e-commerce application featuring cart, wishlist, orders, refunds, coupons, and admin dashboards. Includes multiple payment options and analytics-driven sales insights.",
      tags: ["Node.js", "MongoDB", "AWS", "Razorpay", "E-Commerce"],
      codeLink: "https://github.com/Ansar1503/Bagify",
      liveLink: null,
    },
    {
      title: "Paradise Resort – Booking Management System",
      description:
        "A full-stack resort booking platform with end-to-end booking flow, admin management, search, sorting, pagination, and robust validation using Zod.",
      tags: ["React", "TypeScript", "Express", "MongoDB", "Zod"],
      codeLink: "https://github.com/Ansar1503",
      liveLink: "https://resortparaside.vercel.app/",
    },
    {
      title: "CineTrack – Movie & TV Show Tracker",
      description:
        "A MERN application to browse, track, and manage favourite movies and TV shows with API-driven search and a modern responsive UI.",
      tags: ["MERN", "API Integration", "Authentication"],
      codeLink: "https://github.com/Ansar1503/CineTrack",
      liveLink: null,
    },
    {
      title: "User Management System",
      description:
        "A role-based user management system with authentication, authorization, admin controls, and secure API access.",
      tags: ["RBAC", "JWT", "Node.js", "MongoDB"],
      codeLink: "https://github.com/Ansar1503/user_management_backend",
      liveLink: null,
    },
    {
      title: "OLX Clone",
      description:
        "A classified ads platform inspired by OLX with product listings, user authentication, and real-time interactions.",
      tags: ["React", "Node.js", "MongoDB"],
      codeLink: "https://github.com/Ansar1503/OLX-clone-React",
      liveLink: null,
    },
    {
      title: "Netflix Clone",
      description:
        "A Netflix-inspired UI with movie browsing, dynamic content loading, and responsive design.",
      tags: ["React", "API Integration", "UI/UX"],
      codeLink: "https://github.com/Ansar1503/Netflix-Clone-React",
      liveLink: null,
    },
  ];

  return (
    <section id="projects" className="py-20">
      <div className="container px-4 md:px-6 mx-auto">
        <div className="space-y-12">
          <div className="space-y-4 text-center">
            <h2 className="text-3xl font-bold tracking-tighter sm:text-4xl md:text-5xl">
              Projects
            </h2>
            <p className="mx-auto max-w-[700px] text-muted-foreground md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
              A selection of my personal and professional projects
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mt-12">
            {projects.map((project, index) => (
              <div key={index} className="project-card">
                <Card className="overflow-hidden h-full flex flex-col">
                  <CardContent className="project-content flex-1 flex flex-col p-5">
                    <h3 className="text-lg font-bold">{project.title}</h3>
                    <p className="text-sm text-muted-foreground mt-2 flex-1">
                      {project.description}
                    </p>
                    <div className="project-tags mt-3">
                      {project.tags.slice(0, 3).map((tag, i) => (
                        <span key={i} className="project-tag">
                          {tag}
                        </span>
                      ))}
                    </div>
                    <div className="project-links mt-4">
                      <Button size="sm" variant="outline" asChild>
                        <Link
                          href={project.codeLink}
                          target="_blank"
                          rel="noopener noreferrer"
                        >
                          <Github className="mr-1 h-4 w-4" /> Code
                        </Link>
                      </Button>
                      {project.liveLink && (
                        <Button size="sm" variant="outline" asChild>
                          <Link
                            href={project.liveLink}
                            target="_blank"
                            rel="noopener noreferrer"
                          >
                            <ExternalLink className="mr-1 h-4 w-4" /> Live
                          </Link>
                        </Button>
                      )}
                    </div>
                  </CardContent>
                </Card>
              </div>
            ))}
          </div>

          {/* Include Open Source section directly under Projects */}
          {/* <div className="mt-20">
              <OpenSource />
            </div> */}
        </div>
      </div>
    </section>
  );
}
