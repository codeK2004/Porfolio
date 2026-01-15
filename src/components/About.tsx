import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import { Brain, Code2, Lightbulb, Rocket } from "lucide-react";

const highlights = [
  { icon: Brain, label: "AI Engineering", description: "Building intelligent systems" },
  { icon: Code2, label: "Full-Stack Development", description: "End-to-end applications" },
  { icon: Lightbulb, label: "Problem Solving", description: "Creative solutions" },
  { icon: Rocket, label: "Continuous Learning", description: "Always growing" },
];

export const About = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="about" className="py-24 relative">
      <div className="container mx-auto px-6">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 40 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="max-w-4xl mx-auto"
        >
          {/* Section Header */}
          <div className="text-center mb-16">
            <span className="text-primary text-sm font-medium tracking-wider uppercase">About Me</span>
            <h2 className="text-3xl md:text-4xl font-bold mt-3">
              Passionate About Building <span className="text-gradient">AI-Powered Solutions</span>
            </h2>
          </div>

          {/* About Content */}
          <div className="grid md:grid-cols-2 gap-12 items-center">
            {/* Text Content */}
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              animate={isInView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.2 }}
            >
              <p className="text-muted-foreground leading-relaxed mb-6">
                I'm a Software Engineer specializing in AI Engineering, Machine Learning, and 
                Generative AI. With a strong foundation in Python and modern frameworks, I build 
                intelligent systems that solve real-world problems.
              </p>
              <p className="text-muted-foreground leading-relaxed mb-6">
                My expertise spans from traditional ML algorithms to cutting-edge LLMs and 
                RAG systems. I'm passionate about creating production-ready AI applications 
                that deliver measurable impact.
              </p>
              <p className="text-muted-foreground leading-relaxed">
                Currently focused on building full-stack AI applications, exploring AI agents, 
                and continuously learning to stay at the forefront of this rapidly evolving field.
              </p>
            </motion.div>

            {/* Highlights Grid */}
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              animate={isInView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="grid grid-cols-2 gap-4"
            >
              {highlights.map((item, index) => (
                <motion.div
                  key={item.label}
                  initial={{ opacity: 0, y: 20 }}
                  animate={isInView ? { opacity: 1, y: 0 } : {}}
                  transition={{ duration: 0.4, delay: 0.4 + index * 0.1 }}
                  className="bg-card p-5 rounded-xl border border-border hover:border-primary/50 transition-colors group"
                >
                  <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center mb-3 group-hover:bg-primary/20 transition-colors">
                    <item.icon className="w-5 h-5 text-primary" />
                  </div>
                  <h3 className="font-medium text-sm mb-1">{item.label}</h3>
                  <p className="text-xs text-muted-foreground">{item.description}</p>
                </motion.div>
              ))}
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};
