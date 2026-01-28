import { Card, CardContent } from "@/components/ui/card";
import { GraduationCap } from "lucide-react";

export default function Education() {
  return (
    <section id="education" className="py-20">
      <div className="container px-4 md:px-6 mx-auto">
        <div className="space-y-12">
          <div className="space-y-4 text-center">
            <h2 className="text-3xl font-bold tracking-tighter sm:text-4xl md:text-5xl">
              Education
            </h2>
            <p className="mx-auto max-w-[700px] text-muted-foreground md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
              My academic background and professional training
            </p>
          </div>

          <div className="max-w-3xl mx-auto space-y-6">
            {/* Brototype */}
            <Card className="overflow-hidden">
              <CardContent className="p-0">
                <div className="bg-primary/10 p-6 flex items-center gap-4">
                  <div className="bg-primary/20 p-3 rounded-full">
                    <GraduationCap className="h-8 w-8 text-primary" />
                  </div>
                  <div>
                    <h3 className="text-xl font-bold">Brototype, Cochin</h3>
                    <p className="text-muted-foreground">
                      Full Stack Web Development Trainee (2024 – Present)
                    </p>
                  </div>
                </div>
                <div className="p-6">
                  <p className="text-muted-foreground">
                    Hands-on training in MERN stack development with a strong
                    focus on scalable system design, RESTful APIs, clean
                    architecture, and secure authentication mechanisms through
                    real-world projects.
                  </p>
                </div>
              </CardContent>
            </Card>

            {/* MG University */}
            <Card className="overflow-hidden">
              <CardContent className="p-0">
                <div className="bg-primary/10 p-6 flex items-center gap-4">
                  <div className="bg-primary/20 p-3 rounded-full">
                    <GraduationCap className="h-8 w-8 text-primary" />
                  </div>
                  <div>
                    <h3 className="text-xl font-bold">
                      Mahatma Gandhi University
                    </h3>
                    <p className="text-muted-foreground">
                      Bachelor of Commerce (B.Com) in Computer Application (2018
                      – 2021)
                    </p>
                  </div>
                </div>
                <div className="p-6">
                  <p className="text-muted-foreground">
                    Completed undergraduate studies with a blend of commerce and
                    computer applications, gaining foundational knowledge in
                    programming concepts, databases, and business-oriented
                    systems.
                  </p>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </section>
  );
}
