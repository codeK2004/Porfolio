import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { Briefcase, GraduationCap, Award, Trophy } from "lucide-react";

const certifications = [
  "Generative AI",
  "CCNA – Computer Networking",
  "Web Development",
  "Cambridge English C1",
];

const achievements = [
  { icon: Trophy, text: "Coordinator – Google Solution Challenge 2025" },
  { icon: Award, text: "Design Co-Lead – Espirito 2025" },
  { icon: Award, text: "Best Poster Presentation – Espirito 2025" },
  { icon: Trophy, text: "Best Orator – Avishkar 2023" },
];

export const Experience = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="experience" className="py-24 bg-secondary/30 relative">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_bottom,_var(--tw-gradient-stops))] from-accent/5 via-transparent to-transparent" />
      
      <div className="container mx-auto px-6 relative z-10">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 40 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
        >
          {/* Section Header */}
          <div className="text-center mb-16">
            <span className="text-primary text-sm font-medium tracking-wider uppercase">Background</span>
            <h2 className="text-3xl md:text-4xl font-bold mt-3">
              Experience & <span className="text-gradient">Education</span>
            </h2>
          </div>

          <div className="grid lg:grid-cols-2 gap-12 max-w-6xl mx-auto">
            {/* Left Column - Experience & Education */}
            <div className="space-y-8">
              {/* Experience */}
              <motion.div
                initial={{ opacity: 0, x: -30 }}
                animate={isInView ? { opacity: 1, x: 0 } : {}}
                transition={{ duration: 0.5, delay: 0.2 }}
                className="bg-card p-6 rounded-xl border border-border"
              >
                <div className="flex items-center gap-3 mb-6">
                  <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center">
                    <Briefcase className="w-5 h-5 text-primary" />
                  </div>
                  <h3 className="text-xl font-semibold">Experience</h3>
                </div>
                
                <div className="relative pl-6 border-l-2 border-primary/30">
                  <div className="absolute left-0 top-0 w-3 h-3 rounded-full bg-primary -translate-x-[7px]" />
                  <div>
                    <h4 className="font-semibold text-lg">AI Engineer Intern</h4>
                    <p className="text-primary text-sm mb-2">GENAI LAKES • May 2025 – July 2025</p>
                    <ul className="text-muted-foreground text-sm leading-relaxed space-y-2 list-disc list-inside">
                      <li>Developed and deployed production-ready AI systems using Large Language Models (LLMs) and Generative AI frameworks</li>
                      <li>Built intelligent resume-job matching algorithms with semantic similarity scoring, achieving high precision in candidate recommendations</li>
                      <li>Implemented RAG (Retrieval-Augmented Generation) pipelines for document processing and context-aware AI responses</li>
                      <li>Designed and integrated NLP solutions for text analysis, classification, and automated content generation</li>
                      <li>Automated internal workflows using AI agents, reducing manual processing time significantly</li>
                    </ul>
                  </div>
                </div>
              </motion.div>

              {/* Education */}
              <motion.div
                initial={{ opacity: 0, x: -30 }}
                animate={isInView ? { opacity: 1, x: 0 } : {}}
                transition={{ duration: 0.5, delay: 0.3 }}
                className="bg-card p-6 rounded-xl border border-border"
              >
                <div className="flex items-center gap-3 mb-6">
                  <div className="w-10 h-10 rounded-lg bg-accent/10 flex items-center justify-center">
                    <GraduationCap className="w-5 h-5 text-accent" />
                  </div>
                  <h3 className="text-xl font-semibold">Education</h3>
                </div>
                
                <div className="relative pl-6 border-l-2 border-accent/30">
                  <div className="absolute left-0 top-0 w-3 h-3 rounded-full bg-accent -translate-x-[7px]" />
                  <div>
                    <h4 className="font-semibold text-lg">Bachelor of Technology (B.Tech)</h4>
                    <p className="text-accent text-sm mb-2">Computer Science</p>
                    <p className="text-muted-foreground text-sm mb-2">
                      Malla Reddy College of Engineering and Technology
                    </p>
                    <div className="inline-flex items-center gap-2 px-3 py-1 bg-accent/10 rounded-full">
                      <span className="text-accent text-sm font-semibold">CGPA: 9.26</span>
                    </div>
                  </div>
                </div>
              </motion.div>
            </div>

            {/* Right Column - Certifications & Achievements */}
            <div className="space-y-8">
              {/* Certifications */}
              <motion.div
                initial={{ opacity: 0, x: 30 }}
                animate={isInView ? { opacity: 1, x: 0 } : {}}
                transition={{ duration: 0.5, delay: 0.4 }}
                className="bg-card p-6 rounded-xl border border-border"
              >
                <div className="flex items-center gap-3 mb-6">
                  <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center">
                    <Award className="w-5 h-5 text-primary" />
                  </div>
                  <h3 className="text-xl font-semibold">Certifications</h3>
                </div>
                
                <div className="grid grid-cols-2 gap-3">
                  {certifications.map((cert, index) => (
                    <motion.div
                      key={cert}
                      initial={{ opacity: 0, scale: 0.9 }}
                      animate={isInView ? { opacity: 1, scale: 1 } : {}}
                      transition={{ duration: 0.3, delay: 0.5 + index * 0.1 }}
                      className="flex items-center gap-2 px-4 py-3 bg-secondary rounded-lg"
                    >
                      <span className="w-1.5 h-1.5 rounded-full bg-primary" />
                      <span className="text-sm">{cert}</span>
                    </motion.div>
                  ))}
                </div>
              </motion.div>

              {/* Achievements */}
              <motion.div
                initial={{ opacity: 0, x: 30 }}
                animate={isInView ? { opacity: 1, x: 0 } : {}}
                transition={{ duration: 0.5, delay: 0.5 }}
                className="bg-card p-6 rounded-xl border border-border"
              >
                <div className="flex items-center gap-3 mb-6">
                  <div className="w-10 h-10 rounded-lg bg-accent/10 flex items-center justify-center">
                    <Trophy className="w-5 h-5 text-accent" />
                  </div>
                  <h3 className="text-xl font-semibold">Achievements</h3>
                </div>
                
                <div className="space-y-3">
                  {achievements.map((achievement, index) => (
                    <motion.div
                      key={achievement.text}
                      initial={{ opacity: 0, y: 10 }}
                      animate={isInView ? { opacity: 1, y: 0 } : {}}
                      transition={{ duration: 0.3, delay: 0.6 + index * 0.1 }}
                      className="flex items-center gap-3 px-4 py-3 bg-secondary rounded-lg"
                    >
                      <achievement.icon className="w-4 h-4 text-accent flex-shrink-0" />
                      <span className="text-sm">{achievement.text}</span>
                    </motion.div>
                  ))}
                </div>
              </motion.div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};
