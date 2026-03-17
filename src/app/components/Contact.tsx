import { motion } from "motion/react";
import { useInView } from "./hooks/useInView";
import { Mail, MessageSquare, Star, Heart } from "lucide-react";

export function Contact() {
  const { ref, isInView } = useInView();

  const appreciations = [
    { icon: Star, text: "Clear technical thinking" },
    { icon: MessageSquare, text: "Honest feedback" },
    { icon: Heart, text: "Reliable delivery" },
    { icon: Star, text: "Well-structured systems instead of quick hacks" },
  ];

  return (
    <section id="contact" className="py-24 px-6 bg-gradient-to-br from-slate-900 via-blue-900 to-purple-900 relative overflow-hidden">
      {/* Animated background elements */}
      <div className="absolute inset-0 overflow-hidden opacity-20">
        <motion.div
          className="absolute top-20 left-10 w-96 h-96 bg-blue-400 rounded-full blur-3xl"
          animate={{
            scale: [1, 1.3, 1],
            opacity: [0.3, 0.5, 0.3],
          }}
          transition={{
            duration: 10,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        />
        <motion.div
          className="absolute bottom-20 right-10 w-96 h-96 bg-purple-400 rounded-full blur-3xl"
          animate={{
            scale: [1.3, 1, 1.3],
            opacity: [0.5, 0.3, 0.5],
          }}
          transition={{
            duration: 12,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        />
      </div>

      <div className="max-w-5xl mx-auto relative z-10">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
        >
          <div className="text-center mb-16">
            <motion.span
              className="inline-block px-4 py-2 bg-blue-500/20 text-blue-300 rounded-full text-sm font-medium mb-4 backdrop-blur-sm"
              initial={{ opacity: 0, scale: 0.8 }}
              animate={isInView ? { opacity: 1, scale: 1 } : {}}
              transition={{ delay: 0.2 }}
            >
              What Clients Appreciate
            </motion.span>

            <motion.div
              className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-16 max-w-4xl mx-auto"
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 0.3 }}
            >
              {appreciations.map((item, index) => (
                <motion.div
                  key={index}
                  className="bg-white/10 backdrop-blur-sm rounded-xl p-4 border border-white/20 hover:bg-white/20 transition-all duration-300"
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={isInView ? { opacity: 1, scale: 1 } : {}}
                  transition={{ delay: 0.4 + index * 0.1 }}
                  whileHover={{ scale: 1.05 }}
                >
                  <item.icon className="w-6 h-6 text-blue-300 mx-auto mb-2" />
                  <p className="text-white text-sm text-center">{item.text}</p>
                </motion.div>
              ))}
            </motion.div>

            <motion.h2
              className="text-5xl md:text-6xl font-bold mb-6 text-white"
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 0.5 }}
            >
              Let's Build Something Meaningful
            </motion.h2>
            <motion.p
              className="text-xl md:text-2xl text-blue-200 mb-12"
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 0.6 }}
            >
              If you are building a product and want engineering that lasts,
              feel free to reach out.
            </motion.p>
          </div>

          <motion.div
            className="bg-white/10 backdrop-blur-lg rounded-3xl p-8 md:p-12 border border-white/20 max-w-2xl mx-auto shadow-2xl"
            initial={{ opacity: 0, y: 30 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 0.7 }}
          >
            <div className="text-center mb-8">
              <div className="w-16 h-16 bg-gradient-to-br from-blue-500 to-purple-500 rounded-2xl flex items-center justify-center mx-auto mb-4">
                <Mail className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-2xl font-semibold text-white mb-2">
                Ready to Start?
              </h3>
              <p className="text-blue-200">
                Let's discuss your project and how I can help
              </p>
            </div>

            <motion.button
              whileHover={{ scale: 1.05, boxShadow: "0 20px 60px rgba(59, 130, 246, 0.3)" }}
              whileTap={{ scale: 0.95 }}
              className="w-full py-5 bg-gradient-to-r from-blue-500 to-purple-500 text-white rounded-full text-lg font-semibold shadow-xl hover:shadow-2xl transition-all duration-300"
            >
              Get In Touch
            </motion.button>

            <p className="text-center text-blue-200 text-sm mt-6">
              Collaborative • Transparent • Quality-Focused
            </p>
          </motion.div>

          {/* Footer */}
          <motion.div
            className="text-center mt-16 pt-8 border-t border-white/20"
            initial={{ opacity: 0 }}
            animate={isInView ? { opacity: 1 } : {}}
            transition={{ delay: 1 }}
          >
            <p className="text-blue-200">
              © 2026 Hari Krishna Challa. Building software that lasts.
            </p>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}