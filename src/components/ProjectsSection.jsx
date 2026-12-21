
import { ArrowRight, ExternalLink, Github, Image } from "lucide-react";

const projects = [
  {
    id: 1,
    title: "StreamFinder",
    description:
      "An OTT discovery and subscription optimization platform featuring regional streaming availability, licensing timelines, watchlists, and algorithm-based subscription recommendations.",
    image: "/projects/streamfinder.png",
    screenshotUrl: "/projects/streamfinder-demo.png",
    tags: ["Python", "Flask", "SQLite", "TMDB API", "DSA"],
    demoUrl: "https://streamfinder-2uvn.onrender.com/",
    githubUrl: "https://github.com/harinisrikb/StreamFinder",
  },
  {
    id: 2,
    title: "ElderCare AI",
    description:
      "A privacy-preserving edge computer vision framework for real-time fall detection and elderly activity monitoring, featuring activity analytics, alerts, and a simulated public dashboard.",
    image: "/projects/eldercare.png",
    tags: ["Python", "OpenCV", "MediaPipe", "Flask", "Edge AI"],
    demoUrl: "https://eldercare-ai-3h6n.onrender.com/",
    githubUrl: null,
  },
  {
    id: 3,
    title: "Q-Cipher",
    description:
      "A quantum-inspired image encryption and decryption application using simulated quantum circuits, with image recovery, entropy analysis, and performance visualization.",
    image: "/projects/qcipher.png",
    tags: ["Python", "Qiskit", "Quantum Computing", "Flask"],
    demoUrl: null,
    githubUrl: "https://github.com/harinisrikb/Q-Cipher",
  },
  {
    id: 4,
    title: "Brain Tumor Detection",
    description:
      "A deep learning-based research project for MRI tumor classification and segmentation using image preprocessing and Fuzzy C-Means clustering.",
    image: "/projects/project2.png",
    tags: ["Python", "TensorFlow", "Keras", "OpenCV", "Deep Learning"],
    demoUrl: null,
    githubUrl: "https://github.com/harinisrikb/Brain-tumor-segmentation",
  },
  {
    id: 5,
    title: "Graph-Based Social Network Analysis",
    description:
      "A graph-based analytical framework for studying social connections, node importance, network relationships, and centrality measures through mathematical modeling and visualization.",
    image: "/projects/socialnetwork.png",
    tags: ["Python", "NetworkX", "Matplotlib", "Graph Theory"],
    demoUrl: null,
    githubUrl: null,
  },
  {
    id: 6,
    title: "Heart Stroke Prediction System",
    description:
      "A machine learning research project that analyzes patient health parameters to estimate stroke risk and compare classification algorithms.",
    image: "/projects/project1.png",
    tags: ["Python", "Scikit-learn", "XGBoost", "Machine Learning"],
    demoUrl: null,
    githubUrl: "https://github.com/harinisrikb/Heart-stroke-prediction",
  },
  {
    id: 7,
    title: "Save Food App",
    description:
      "A cross-platform mobile application project designed to reduce food waste by connecting food donors and recipients through location-based food donation services.",
    image: "/projects/project4.png",
    tags: ["Flutter", "Dart", "Firebase", "Google Maps API"],
    demoUrl: null,
    githubUrl: null,
  },
  {
    id: 8,
    title: "Psychology Chatbot",
    description:
      "A machine learning-powered chatbot prototype that analyzes user responses and provides interactive mental wellness feedback.",
    image: "/projects/project3.png",
    tags: ["Python", "NLP", "Scikit-learn", "Streamlit"],
    demoUrl: null,
    githubUrl: null,
  },
];

export const ProjectsSection = () => {
  return (
    <section id="projects" className="py-24 px-4 relative">
      <div className="container mx-auto max-w-6xl">

        <h2 className="text-3xl md:text-4xl font-bold mb-4 text-center">
          Featured <span className="text-primary">Projects</span>
        </h2>

        <p className="text-center text-muted-foreground mb-12 max-w-2xl mx-auto">
          A collection of academic and personal projects exploring artificial
          intelligence, machine learning, computer vision, software engineering,
          quantum computing, and real-world problem solving.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">

          {projects.map((project) => (
            <div
              key={project.id}
              className="group bg-card rounded-lg overflow-hidden shadow-xs card-hover flex flex-col h-full"
            >

              <div className="h-48 overflow-hidden bg-secondary">
                <img
                  src={project.image}
                  alt={project.title}
                  loading="lazy"
                  className={`w-full h-full transition-transform duration-500 group-hover:scale-105 ${
                    project.id === 5 ? "object-contain" : "object-cover"
                  }`}
                />
              </div>

              <div className="p-6 flex flex-col flex-grow">

                <div className="flex flex-wrap gap-2 mb-4">
                  {project.tags.map((tag) => (
                    <span
                      key={tag}
                      className="px-2 py-1 text-xs font-medium border rounded-full bg-secondary text-secondary-foreground"
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                <h3 className="text-xl font-semibold mb-3">
                  {project.title}
                </h3>

                <p className="text-muted-foreground text-sm leading-relaxed mb-6 flex-grow">
                  {project.description}
                </p>

                <div className="flex flex-wrap items-center gap-4 mt-auto">

                  {project.demoUrl && (
                    <a
                      href={project.demoUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-2 text-sm font-medium text-foreground/80 hover:text-primary transition-colors duration-300"
                    >
                      <ExternalLink size={17} />
                      Live Demo
                    </a>
                  )}

                  {project.githubUrl && (
                    <a
                      href={project.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-2 text-sm font-medium text-foreground/80 hover:text-primary transition-colors duration-300"
                    >
                      <Github size={17} />
                      Source Code
                    </a>
                  )}

                  {project.screenshotUrl && (
                    <a
                      href={project.screenshotUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-2 text-sm font-medium text-foreground/80 hover:text-primary transition-colors duration-300"
                    >
                      <Image size={17} />
                      Preview
                    </a>
                  )}

                  {!project.demoUrl &&
                    !project.githubUrl &&
                    !project.screenshotUrl && (
                      <span className="text-xs text-muted-foreground">
                        Academic Project
                      </span>
                    )}

                </div>
              </div>
            </div>
          ))}

        </div>

        <div className="text-center mt-12">
          <a
            className="cosmic-button w-fit flex items-center mx-auto gap-2"
            target="_blank"
            rel="noopener noreferrer"
            href="https://github.com/harinisrikb"
          >
            Explore My GitHub <ArrowRight size={16} />
          </a>
        </div>

      </div>
    </section>
  );
};