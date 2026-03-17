import { motion } from "motion/react";
import { useInView } from "./hooks/useInView";
import {
  Boxes,
  Server,
  Code2,
  Sparkles,
} from "lucide-react";
import { ImageWithFallback } from "./figma/ImageWithFallback";

export function Expertise() {
  const { ref, isInView } = useInView();

  const expertiseAreas = [
    {
      icon: Boxes,
      title: "System Architecture",
      skills: [
        "Distributed systems design",
        "Microservices architecture",
        "Scalable backend platforms",
        "API-first systems",
      ],
      gradient: "from-blue-500 to-cyan-500",
    },
    {
      icon: Server,
      title: "Backend Engineering",
      skills: [
        "High-performance backend services",
        "Event-driven systems",
        "Cloud-native development",
        "Secure and maintainable APIs",
      ],
      gradient: "from-purple-500 to-pink-500",
    },
    {
      icon: Code2,
      title: "Modern Development Stack",
      skills: [
        "TypeScript ecosystem",
        "Modern runtime platforms",
        "Cloud infrastructure",
        "Containerized systems",
      ],
      gradient: "from-orange-500 to-red-500",
    },
    {
      icon: Sparkles,
      title: "AI-Assisted Development",
      skills: [
        "LLM integration",
        "Retrieval systems (RAG)",
        "Context-aware AI workflows",
        "AI-enhanced developer tools",
      ],
      gradient: "from-green-500 to-emerald-500",
    },
  ];

  return (
    <section id="expertise" className="py-24 px-6 bg-gradient-to-br from-slate-900 to-slate-800">
      <div className="max-w-7xl mx-auto">
        <motion.div
          ref={ref}
          className="text-center mb-16"
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
        >
          <motion.span
            className="inline-block px-4 py-2 bg-blue-500/20 text-blue-400 rounded-full text-sm font-medium mb-4"
            initial={{ opacity: 0, scale: 0.8 }}
            animate={isInView ? { opacity: 1, scale: 1 } : {}}
            transition={{ delay: 0.2 }}
          >
            Core Expertise
          </motion.span>
          <motion.h2
            className="text-4xl md:text-5xl font-bold mb-6 bg-gradient-to-r from-white to-blue-200 bg-clip-text text-transparent"
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 0.3 }}
          >
            Technical Excellence
          </motion.h2>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {expertiseAreas.map((area, index) => (
            <motion.div
              key={index}
              className="relative group"
              initial={{ opacity: 0, y: 50 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 0.4 + index * 0.1 }}
            >
              <div className="bg-white/10 backdrop-blur-sm rounded-2xl overflow-hidden h-full border border-white/20 hover:border-white/40 transition-all duration-300 hover:shadow-2xl hover:shadow-blue-500/20 hover:-translate-y-2">
                {/* Image overlay based on expertise area */}
                <div className="relative h-32 overflow-hidden">
                  <ImageWithFallback
                    src={
                      index === 0
                        ? "https://images.unsplash.com/photo-1664526937033-fe2c11f1be25?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxkaXN0cmlidXRlZCUyMHN5c3RlbXMlMjBhcmNoaXRlY3R1cmUlMjBkaWFncmFtfGVufDF8fHx8MTc3MzY2NTc2OXww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
                        : index === 1
                        ? "https://images.unsplash.com/photo-1489436969537-cf0c1dc69cba?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxiYWNrZW5kJTIwc2VydmVyJTIwaW5mcmFzdHJ1Y3R1cmV8ZW58MXx8fHwxNzczNjY1NzcxfDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
                        : index === 2
                        ? "https://images.unsplash.com/photo-1707927438677-592d30e1262a?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtb2Rlcm4lMjB0ZWNobm9sb2d5JTIwZGV2ZWxvcG1lbnR8ZW58MXx8fHwxNzczNjY1NzcwfDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
                        : "https://images.unsplash.com/photo-1737505599159-5ffc1dcbc08f?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhcnRpZmljaWFsJTIwaW50ZWxsaWdlbmNlJTIwbmV1cmFsJTIwbmV0d29ya3xlbnwxfHx8fDE3NzM1NzkzNTV8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
                    }
                    alt={area.title}
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-b from-transparent to-slate-900/90" />
                </div>

                <div className="p-6">
                  <div
                    className={`w-14 h-14 bg-gradient-to-br ${area.gradient} rounded-xl flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300 -mt-14 relative z-10 shadow-lg`}
                  >
                    <area.icon className="w-7 h-7 text-white" />
                  </div>

                  <h3 className="text-xl font-semibold text-white mb-4">
                    {area.title}
                  </h3>

                  <ul className="space-y-2">
                    {area.skills.map((skill, skillIndex) => (
                      <li
                        key={skillIndex}
                        className="text-slate-300 text-sm flex items-start gap-2"
                      >
                        <span className="text-blue-400 mt-1.5">•</span>
                        <span>{skill}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}