import { Card, CardContent } from "@/components/ui/card";
import { Code2, Globe, Server, Users } from "lucide-react";

export default function About() {
  const features = [
    {
      icon: <Code2 className="h-10 w-10 text-primary" />,
      title: "MERN & Full Stack Development",
      description:
        "Building end-to-end web applications using MongoDB, Express, React, Next.js, and Node.js with clean, maintainable code.",
    },
    {
      icon: <Server className="h-10 w-10 text-primary" />,
      title: "Backend & System Design",
      description:
        "Designing scalable APIs, authentication systems, and backend architectures following Clean Architecture and SOLID principles.",
    },
    {
      icon: <Users className="h-10 w-10 text-primary" />,
      title: "Real-World Problem Solving",
      description:
        "Experience working on production-level features like payments, role-based access, booking systems, and real-time communication.",
    },
    {
      icon: <Globe className="h-10 w-10 text-primary" />,
      title: "Modern Web Practices",
      description:
        "Focused on performance, security, and user experience using modern tooling, best practices, and industry standards.",
    },
  ];

  return (
    <div className="w-full bg-muted/30">
      <section id="about" className="py-20 w-full">
        <div className="container px-4 md:px-6 mx-auto">
          <div className="space-y-12">
            <div className="space-y-4 text-center">
              <h2 className="text-3xl font-bold tracking-tighter sm:text-4xl md:text-5xl">
                About Me
              </h2>
              <p className="mx-auto max-w-[700px] text-muted-foreground md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
                I am a MERN Stack and Full Stack Developer who enjoys building
                scalable, secure, and production-ready web applications using
                modern JavaScript technologies.
              </p>
            </div>

            <div className="mx-auto max-w-3xl text-center">
              <p className="text-muted-foreground md:text-lg/relaxed lg:text-base/relaxed xl:text-lg/relaxed">
                I have hands-on experience developing full-stack applications
                from scratch — from database design and backend APIs to
                responsive frontend interfaces. I focus on writing clean,
                maintainable code and structuring projects in a way that is easy
                to scale and extend over time.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-12">
              {features.map((feature, index) => (
                <div key={index} className="animate-in">
                  <Card className="h-full transition-all duration-300 hover:shadow-lg hover:border-primary/50">
                    <CardContent className="p-6 flex flex-col items-center text-center space-y-4">
                      <div className="p-2 rounded-full bg-primary/10">
                        {feature.icon}
                      </div>
                      <h3 className="text-xl font-bold">{feature.title}</h3>
                      <p className="text-muted-foreground">
                        {feature.description}
                      </p>
                    </CardContent>
                  </Card>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
