import { Card, CardContent } from "@/components/ui/card";
import { Code2, Globe, Server, Users } from "lucide-react";

export default function About() {
  const features = [
    { icon: <Code2 />, title: "Frontend", description: "React, TypeScript, Redux Toolkit, TanStack Query, Tailwind CSS and shadcn/ui." },
    { icon: <Server />, title: "Backend and data", description: "Node.js, Express, MongoDB, Mongoose and Redis. I use JWT and role checks to control access to APIs." },
    { icon: <Users />, title: "Real-time features", description: "Socket.IO for chat, notifications and streaming microphone audio. Gemini Live API for speech-to-text." },
    { icon: <Globe />, title: "Deployment", description: "AWS EC2 and S3 for Bagify, plus experience deploying apps with Nginx, Vercel and Render." },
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
                I’m a developer from Kodungallur, Thrissur. After studying commerce
                and computer applications, I trained in MERN development at Brototype.
                I especially enjoy working out what should happen when two people book
                the same slot or a customer retries a payment.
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
