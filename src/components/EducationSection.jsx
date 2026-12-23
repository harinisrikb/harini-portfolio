import { GraduationCap } from "lucide-react";

export const EducationSection = () => {
  return (
    <section id="education" className="py-24 px-4 relative">
      <div className="container mx-auto max-w-5xl">
        <h2 className="text-3xl md:text-4xl font-bold mb-12 text-center">
          My <span className="text-primary">Education</span>
        </h2>

        <div className="space-y-8">

          <div className="gradient-border p-6 card-hover">
            <div className="flex items-start gap-4">
              <div className="p-3 rounded-full bg-primary/10">
                <GraduationCap className="h-6 w-6 text-primary" />
              </div>

              <div className="text-left">
                <h3 className="text-xl font-semibold">
                  Master of Technology (M.Tech)
                </h3>

                <p className="text-primary mt-1">
                  Presidency University, Bengaluru
                </p>

                <p className="text-muted-foreground mt-2">
                  Computer Science and Engineering
                </p>

                <p className="text-muted-foreground">
                  Specialization: Software Engineering
                </p>

                <p className="text-sm text-muted-foreground mt-3">
                  2026 - 2028 (Expected) | Currently Pursuing
                </p>
              </div>
            </div>
          </div>

          <div className="gradient-border p-6 card-hover">
            <div className="flex items-start gap-4">
              <div className="p-3 rounded-full bg-primary/10">
                <GraduationCap className="h-6 w-6 text-primary" />
              </div>

              <div className="text-left">
                <h3 className="text-xl font-semibold">
                  Bachelor of Technology (B.Tech)
                </h3>

                <p className="text-primary mt-1">
                  Kalasalingam Academy of Research and Education
                </p>

                <p className="text-muted-foreground mt-2">
                  Computer Science and Engineering
                </p>

                <p className="text-muted-foreground">
                  Specialization: Artificial Intelligence and Machine Learning
                </p>

                <p className="text-sm text-muted-foreground mt-3">
                  Graduated in 2026 | CGPA: 8.13/10
                </p>
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};