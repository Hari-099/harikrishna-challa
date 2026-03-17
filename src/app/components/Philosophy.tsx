import { motion } from "motion/react";
import { useInView } from "./hooks/useInView";
import { Shield, Puzzle, Eye, Wrench, Clock } from "lucide-react";

export function Philosophy() {
  const { ref, isInView } = useInView();

  const principles = [
    {
      icon: Puzzle,
      title: "Clean Architecture",
      description: "Modular, maintainable code structures",
    },
    {
      icon: Shield,
      title: "SOLID Principles",
      description: "Time-tested software design patterns",
    },
    {
      icon: Wrench,
      title: "Modular System Design",
      description: "Flexible and scalable components",
    },
    {
      icon: Eye,
      title: "Observability & Reliability",
      description: "Production-ready monitoring and stability",
    },
    {
      icon: Clock,
      title: "Long-term Maintainability",
      description: "Code that lasts and adapts",
    },
  ];

  return (
    <section id="philosophy" className="py-24 px-6 bg-white/50">
      <div className="max-w-6xl mx-auto">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
        >
          <div className="text-center mb-16">
            <motion.span
              className="inline-block px-4 py-2 bg-purple-100 text-purple-600 rounded-full text-sm font-medium mb-4"
              initial={{ opacity: 0, scale: 0.8 }}
              animate={isInView ? { opacity: 1, scale: 1 } : {}}
              transition={{ delay: 0.2 }}
            >
              Engineering Philosophy
            </motion.span>
            <motion.h2
              className="text-4xl md:text-5xl font-bold mb-6 bg-gradient-to-r from-slate-900 to-purple-900 bg-clip-text text-transparent"
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 0.3 }}
            >
              Built on Proven Principles
            </motion.h2>
            <motion.p
              className="text-xl text-slate-700 max-w-3xl mx-auto"
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 0.4 }}
            >
              My work follows principles used by leading engineering organizations
            </motion.p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-5 gap-6 mb-12">
            {principles.map((principle, index) => (
              <motion.div
                key={index}
                className="text-center"
                initial={{ opacity: 0, scale: 0.8 }}
                animate={isInView ? { opacity: 1, scale: 1 } : {}}
                transition={{ delay: 0.5 + index * 0.1 }}
                whileHover={{ scale: 1.05 }}
              >
                <div className="bg-gradient-to-br from-purple-100 to-blue-100 rounded-2xl p-6 h-full hover:shadow-xl transition-all duration-300 border border-purple-200">
                  <div className="w-12 h-12 bg-gradient-to-br from-purple-600 to-blue-600 rounded-xl flex items-center justify-center mx-auto mb-4">
                    <principle.icon className="w-6 h-6 text-white" />
                  </div>
                  <h3 className="font-semibold text-slate-900 mb-2">
                    {principle.title}
                  </h3>
                  <p className="text-sm text-slate-600">{principle.description}</p>
                </div>
              </motion.div>
            ))}
          </div>

          <motion.div
            className="bg-gradient-to-br from-slate-900 to-slate-800 rounded-3xl p-8 md:p-12 text-center text-white shadow-2xl"
            initial={{ opacity: 0, y: 30 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 1 }}
          >
            <p className="text-2xl md:text-3xl font-semibold mb-2">
              Systems that are easy to understand,
            </p>
            <p className="text-2xl md:text-3xl font-semibold mb-2">
              easy to extend,
            </p>
            <p className="text-2xl md:text-3xl font-semibold">
              and safe to operate in production.
            </p>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
