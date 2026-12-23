import { Briefcase, Code, User } from "lucide-react";

export const AboutSection = () => {
  return (
    <section id="about" className="py-24 px-4 relative">
      {" "}
      <div className="container mx-auto max-w-5xl">
        <h2 className="text-3xl md:text-4xl font-bold mb-12 text-center">
          About <span className="text-primary"> Me</span>
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
          <div className="space-y-6">
            <h3 className="text-2xl font-semibold">
              M.Tech Software Engineering | Aspiring Software Engineer
            </h3>

            <p className="text-muted-foreground">
              I am currently pursuing an M.Tech in Computer Science and
              Engineering with a specialization in Software Engineering at
              Presidency University, Bengaluru. I hold a B.Tech in Computer
              Science and Engineering specializing in Artificial Intelligence
              and Machine Learning.
            </p>

            <p className="text-muted-foreground">
              Through academic projects and internships in web development
              and software engineering, I have gained practical experience
              in Python, frontend development, API integration, and AI-driven
              applications. I am passionate about building user-friendly
              software solutions and continuously improving my technical skills.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 pt-4 justify-center">
              <a href="#contact" className="cosmic-button">
                {" "}
                Get In Touch
              </a>

              <a
  href="/Harini_Resume.pdf"
  download
  className="px-6 py-2 rounded-full border border-primary text-primary hover:bg-primary/10 transition-colors duration-300"
>
  Download Resume
</a>
            </div>
          </div>

          <div className="grid grid-cols-1 gap-6">
            <div className="gradient-border p-6 card-hover">
              <div className="flex items-start gap-4">
                <div className="p-3 rounded-full bg-primary/10">
                  <Code className="h-6 w-6 text-primary" />
                </div>
                <div className="text-left">
                  <h4 className="font-semibold text-lg"> Software Engineering</h4>
                  <p className="text-muted-foreground">
                    Developing practical software applications using Python,
                    problem-solving techniques, and foundational backend technologies.
                  </p>
                </div>
              </div>
            </div>
            <div className="gradient-border p-6 card-hover">
              <div className="flex items-start gap-4">
                <div className="p-3 rounded-full bg-primary/10">
                  <User className="h-6 w-6 text-primary" />
                </div>
                <div className="text-left">
                  <h4 className="font-semibold text-lg">Artificial Intelligence & ML</h4>
                  <p className="text-muted-foreground">
                    Exploring machine learning, computer vision, and AI-driven
                    solutions for real-world applications.
                  </p>
                </div>
              </div>
            </div>
            <div className="gradient-border p-6 card-hover">
              <div className="flex items-start gap-4">
                <div className="p-3 rounded-full bg-primary/10">
                  <Briefcase className="h-6 w-6 text-primary" />
                </div>

                <div className="text-left">
                  <h4 className="font-semibold text-lg">Frontend Development</h4>
                  <p className="text-muted-foreground">
                    Building responsive and user-friendly web applications using
                    HTML, CSS, JavaScript, React, and modern frontend technologies.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};