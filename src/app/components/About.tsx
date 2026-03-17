import { motion } from "motion/react";
import { useInView } from "./hooks/useInView";
import { CheckCircle2 } from "lucide-react";
import { ImageWithFallback } from "./figma/ImageWithFallback";

export function About() {
  const { ref, isInView } = useInView();

  const principles = [
    "Clean architecture and solid engineering principles",
    "Practical system design for real-world scale",
    "Human-centric product thinking",
    "Responsible use of AI as a tool — not a replacement for engineering judgment",
  ];

  return (
    <section id="about" className="py-24 px-6 bg-white/50">
      <div className="max-w-6xl mx-auto">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
        >
          <div className="text-center mb-16">
            <motion.span
              className="inline-block px-4 py-2 bg-blue-100 text-blue-600 rounded-full text-sm font-medium mb-4"
              initial={{ opacity: 0, scale: 0.8 }}
              animate={isInView ? { opacity: 1, scale: 1 } : {}}
              transition={{ delay: 0.2 }}
            >
              About Me
            </motion.span>
            <motion.h2
              className="text-4xl md:text-5xl font-bold mb-6 bg-gradient-to-r from-slate-900 to-blue-900 bg-clip-text text-transparent"
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 0.3 }}
            >
              Systems Thinker & Engineer
            </motion.h2>
          </div>

          <div className="grid md:grid-cols-2 gap-12 items-center">
            <motion.div
              className="relative"
              initial={{ opacity: 0, x: -50 }}
              animate={isInView ? { opacity: 1, x: 0 } : {}}
              transition={{ delay: 0.4 }}
            >
              <div className="relative overflow-hidden rounded-3xl shadow-2xl mb-6">
                <ImageWithFallback
                  src="https://images.unsplash.com/photo-1597239451147-f163967b8581?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzb2Z0d2FyZSUyMGVuZ2luZWVyJTIwY29kaW5nJTIwd29ya3NwYWNlfGVufDF8fHx8MTc3MzY1MTc0OXww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
                  alt="Software Engineering Workspace"
                  className="w-full h-80 object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-blue-900/60 to-transparent" />
              </div>
              <div className="relative z-10 bg-gradient-to-br from-blue-600 to-purple-600 rounded-3xl p-8 text-white shadow-2xl">
                <p className="text-lg leading-relaxed mb-4">
                  I am a software engineer and systems thinker who focuses on
                  building reliable, scalable, and long-lasting software systems.
                </p>
                <p className="text-lg leading-relaxed opacity-90">
                  Over the years, I have learned that great software is not only
                  about code — it is about clear thinking, architecture,
                  maintainability, and human usability.
                </p>
              </div>
              <div className="absolute -bottom-4 -right-4 w-full h-full bg-blue-200 rounded-3xl -z-10" />
            </motion.div>

            <motion.div
              className="space-y-6"
              initial={{ opacity: 0, x: 50 }}
              animate={isInView ? { opacity: 1, x: 0 } : {}}
              transition={{ delay: 0.5 }}
            >
              <h3 className="text-2xl font-semibold text-slate-900 mb-6">
                My Approach Combines:
              </h3>
              {principles.map((principle, index) => (
                <motion.div
                  key={index}
                  className="flex items-start gap-3"
                  initial={{ opacity: 0, x: 20 }}
                  animate={isInView ? { opacity: 1, x: 0 } : {}}
                  transition={{ delay: 0.6 + index * 0.1 }}
                >
                  <CheckCircle2 className="w-6 h-6 text-blue-600 flex-shrink-0 mt-0.5" />
                  <p className="text-slate-700 text-lg">{principle}</p>
                </motion.div>
              ))}
            </motion.div>
          </div>

          <motion.div
            className="mt-12 text-center"
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 1 }}
          >
            <p className="text-xl text-slate-700">
              I help startups and organizations transform ideas into robust
              platforms that can evolve and scale for years.
            </p>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}