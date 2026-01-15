import { motion, useInView } from "framer-motion";
import { useRef } from "react";

const skillCategories = [
  {
    title: "Programming",
    skills: ["Python","Java (Basic)","Data Structures & Algorithms", "Clean Code & Scalable Design"],
    color: "primary",
  },
  {
    title: "Machine Learning & Deep Learning",  
    skills: ["Regression", "Classification", "Clustering", "PCA", "CNN", "RNN", "LSTM", "NLP","Feature Engineering","Model Evaluation & Optimization"],
    color: "primary",
  },
  {
    title: "Generative AI",
    skills: ["LLMs", "Prompt Engineering", "AI Agents", "RAG", "Gemini API"],
    color: "accent",
  },
  {
    title: "Frameworks & Libraries",
    skills: ["TensorFlow", "PyTorch", "Scikit-learn", "NumPy", "Pandas", "OpenCV", "LangChain", "Pydantic"],
    color: "primary",
  },
  {
    title: "Databases",
    skills: ["MySQL", "MongoDB", "PostgreSQL"],
    color: "primary",
  },
  {
    title: "Web & Tools",
    skills: ["HTML", "CSS", "JavaScript", "React", "Node.js", "Streamlit", "Django", "FastAPI", "Git", "GitHub", "DevOps"],
    color: "primary",
  },
];

export const Skills = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="skills" className="py-24 bg-secondary/30 relative">
      {/* Background Pattern */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-primary/5 via-transparent to-transparent" />
      
      <div className="container mx-auto px-6 relative z-10">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 40 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
        >
          {/* Section Header */}
          <div className="text-center mb-16">
            <span className="text-primary text-sm font-medium tracking-wider uppercase">Technical Skills</span>
            <h2 className="text-3xl md:text-4xl font-bold mt-3">
              Technologies & <span className="text-gradient">Expertise</span>
            </h2>
          </div>

          {/* Skills Grid */}
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-6xl mx-auto">
            {skillCategories.map((category, categoryIndex) => (
              <motion.div
                key={category.title}
                initial={{ opacity: 0, y: 30 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.5, delay: 0.1 * categoryIndex }}
                className="bg-card p-6 rounded-xl border border-border hover:border-primary/30 transition-all group"
              >
                <h3 className="text-lg font-semibold mb-4 flex items-center gap-2">
                  <span className={`w-2 h-2 rounded-full ${category.color === 'accent' ? 'bg-accent' : 'bg-primary'}`} />
                  {category.title}
                </h3>
                <div className="flex flex-wrap gap-2">
                  {category.skills.map((skill) => (
                    <span
                      key={skill}
                      className={`px-3 py-1.5 text-xs rounded-lg border transition-colors ${
                        category.color === 'accent'
                          ? 'bg-accent/10 border-accent/20 text-accent hover:bg-accent/20'
                          : 'bg-primary/10 border-primary/20 text-primary hover:bg-primary/20'
                      }`}
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
};
