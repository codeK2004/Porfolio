import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { Github, Folder, ArrowUpRight } from "lucide-react";

const projects = [
  {
    title: "EduHub",
    subtitle: "AI-Enhanced Academic Collaboration Platform",
    description: "Built an academic collaboration platform integrated with a Generative AI research assistant. Enabled literature review support and idea generation.",
    tech: ["React", "TypeScript", "Vite", "Gemini Flash 1.5"],
    github: "https://github.com/codeK2004/EduHub",
    featured: true,
  },
  {
    title: "RAG Assistant",
    subtitle: "Document Q&A System",
    description: "Built a RAG-based application to answer questions from uploaded PDFs. Implemented semantic search and AI-generated responses.",
    tech: ["Python", "Qdrant", "Gemini", "Streamlit"],
    github: "https://github.com/codeK2004/Basic_RAG-Agent",
    featured: true,
  },
  {
    title: "AI-SmartChat",
    subtitle: "Intelligent Research Assistant",
    description: "Developed a structured AI chat system with source-backed responses. Implemented LangChain tools for reliable AI research assistance.",
    tech: ["Python", "LangChain", "Pydantic", "Gemini API"],
    github: "https://github.com/codeK2004/AI-SmartChat",
    featured: false,
  },
  {
    title: "JobMatch",
    subtitle: "Resume-Based Job Matching Platform",
    description: "Built an AI-powered system to match resumes with job listings. Implemented threshold-based scoring and visual analytics.",
    tech: ["React", "Node.js", "Gemini 1.5 Flash"],
    github: "https://github.com/codeK2004/JobMatch-Resume_Based_Job_Finding",
    featured: true,
  },
  {
    title: "DeepVision",
    subtitle: "DeepFake Detection System",
    description: "Developed a deep learning model to detect fake images and videos. Focused on ethical AI and security use cases.",
    tech: ["Python", "Deep Learning"],
    featured: false,
  },
];

const currentProject = {
  title: "EduMentor",
  subtitle: "AI-Powered Study Planner",
  description: "Building a full-stack AI application to generate personalized study plans. Implemented secure authentication and data management.",
  tech: ["Python", "FastAPI", "PostgreSQL", "JWT"],
  status: "In Progress",
};

export const Projects = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="projects" className="py-24 relative">
      <div className="container mx-auto px-6">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 40 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
        >
          {/* Section Header */}
          <div className="text-center mb-16">
            <span className="text-primary text-sm font-medium tracking-wider uppercase">Portfolio</span>
            <h2 className="text-3xl md:text-4xl font-bold mt-3">
              Featured <span className="text-gradient">Projects</span>
            </h2>
            <p className="text-muted-foreground mt-4 max-w-2xl mx-auto">
              A selection of AI and machine learning projects showcasing my expertise in building intelligent systems.
            </p>
          </div>

          {/* Projects Grid */}
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-6xl mx-auto mb-12">
            {projects.map((project, index) => (
              <motion.div
                key={project.title}
                initial={{ opacity: 0, y: 30 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.5, delay: 0.1 * index }}
                className={`group bg-card rounded-xl border border-border overflow-hidden hover:border-primary/50 transition-all hover:shadow-lg hover:shadow-primary/5 ${
                  project.featured ? 'md:col-span-1' : ''
                }`}
              >
                <div className="p-6">
                  <div className="flex items-start justify-between mb-4">
                    <div className="w-12 h-12 rounded-lg bg-gradient-primary flex items-center justify-center">
                      <Folder className="w-6 h-6 text-primary-foreground" />
                    </div>
                    {project.github ? (
                      <a
                        href={project.github}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center gap-1 text-muted-foreground hover:text-primary transition-colors"
                      >
                        <Github className="w-5 h-5" />
                        <ArrowUpRight className="w-4 h-4 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                      </a>
                    ) : (
                      <ArrowUpRight className="w-5 h-5 text-muted-foreground group-hover:text-primary group-hover:translate-x-1 group-hover:-translate-y-1 transition-all" />
                    )}
                  </div>
                  <h3 className="text-xl font-semibold mb-1">{project.title}</h3>
                  <p className="text-sm text-primary mb-3">{project.subtitle}</p>
                  <p className="text-muted-foreground text-sm leading-relaxed mb-4">
                    {project.description}
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {project.tech.map((tech) => (
                      <span
                        key={tech}
                        className="px-2 py-1 text-xs bg-secondary rounded-md text-muted-foreground font-mono"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              </motion.div>
            ))}
          </div>

          {/* Currently Working On */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.5, delay: 0.6 }}
            className="max-w-4xl mx-auto"
          >
            <h3 className="text-xl font-semibold mb-6 text-center">
              🚀 Currently Working On
            </h3>
            <div className="bg-gradient-to-r from-card via-secondary to-card p-6 rounded-xl border border-primary/30 relative overflow-hidden">
              <div className="absolute top-0 right-0 px-4 py-1 bg-primary text-primary-foreground text-xs font-medium rounded-bl-lg">
                {currentProject.status}
              </div>
              <div className="flex flex-col md:flex-row md:items-center gap-6">
                <div className="flex-1">
                  <h4 className="text-xl font-semibold mb-1">{currentProject.title}</h4>
                  <p className="text-sm text-primary mb-3">{currentProject.subtitle}</p>
                  <p className="text-muted-foreground text-sm leading-relaxed">
                    {currentProject.description}
                  </p>
                </div>
                <div className="flex flex-wrap gap-2">
                  {currentProject.tech.map((tech) => (
                    <span
                      key={tech}
                      className="px-3 py-1.5 text-xs bg-primary/10 border border-primary/20 rounded-lg text-primary font-mono"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};
