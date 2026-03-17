import { motion } from "motion/react";
import { useInView } from "./hooks/useInView";
import {
  LayoutGrid,
  Server,
  Cog,
  Sparkles,
  MessageSquare,
  Rocket,
  Users,
  Building2,
} from "lucide-react";
import { ImageWithFallback } from "./figma/ImageWithFallback";

export function Services() {
  const { ref, isInView } = useInView();

  const services = [
    {
      icon: LayoutGrid,
      title: "System Design & Architecture",
      description: "Design scalable architecture for startups and growing platforms.",
      gradient: "from-blue-500 to-cyan-500",
    },
    {
      icon: Server,
      title: "Backend Development",
      description: "Develop reliable backend systems and APIs.",
      gradient: "from-purple-500 to-pink-500",
    },
    {
      icon: Cog,
      title: "Platform Engineering",
      description: "Build infrastructure and developer platforms.",
      gradient: "from-orange-500 to-red-500",
    },
    {
      icon: Sparkles,
      title: "AI Integration",
      description: "Add intelligent capabilities to existing systems responsibly.",
      gradient: "from-green-500 to-emerald-500",
    },
    {
      icon: MessageSquare,
      title: "Technical Consulting",
      description: "Review systems and help teams make better engineering decisions.",
      gradient: "from-indigo-500 to-purple-500",
    },
  ];

  const idealClients = [
    {
      icon: Rocket,
      title: "Startups building their first serious platform",
    },
    {
      icon: Building2,
      title: "Companies modernizing legacy systems",
    },
    {
      icon: Users,
      title: "Teams designing scalable backend architecture",
    },
    {
      icon: Sparkles,
      title: "Founders who value engineering quality",
    },
  ];

  return (
    <section id="services" className="py-24 px-6 bg-gradient-to-br from-slate-50 to-blue-50">
      <div className="max-w-7xl mx-auto">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
        >
          {/* Services Section */}
          <div className="text-center mb-16">
            <motion.span
              className="inline-block px-4 py-2 bg-blue-100 text-blue-600 rounded-full text-sm font-medium mb-4"
              initial={{ opacity: 0, scale: 0.8 }}
              animate={isInView ? { opacity: 1, scale: 1 } : {}}
              transition={{ delay: 0.2 }}
            >
              Services I Offer
            </motion.span>
            <motion.h2
              className="text-4xl md:text-5xl font-bold mb-6 bg-gradient-to-r from-slate-900 to-blue-900 bg-clip-text text-transparent"
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 0.3 }}
            >
              How I Can Help
            </motion.h2>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mb-20">
            {services.map((service, index) => (
              <motion.div
                key={index}
                className="group relative bg-white rounded-2xl p-8 shadow-lg hover:shadow-2xl transition-all duration-300 border border-slate-200 hover:border-blue-300 hover:-translate-y-2"
                initial={{ opacity: 0, y: 50 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ delay: 0.4 + index * 0.1 }}
              >
                <div
                  className={`w-14 h-14 bg-gradient-to-br ${service.gradient} rounded-xl flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300 shadow-lg`}
                >
                  <service.icon className="w-7 h-7 text-white" />
                </div>
                <h3 className="text-xl font-semibold text-slate-900 mb-3">
                  {service.title}
                </h3>
                <p className="text-slate-600">{service.description}</p>
              </motion.div>
            ))}
          </div>

          {/* Ideal Clients Section */}
          <motion.div
            className="bg-white rounded-3xl overflow-hidden shadow-xl border border-slate-200"
            initial={{ opacity: 0, y: 30 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 0.9 }}
          >
            {/* Hero Image */}
            <div className="relative h-64 overflow-hidden">
              <ImageWithFallback
                src="https://images.unsplash.com/photo-1761250246894-ee2314939662?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwcm9mZXNzaW9uYWwlMjBjb2xsYWJvcmF0aW9uJTIwbWVldGluZ3xlbnwxfHx8fDE3NzM2NjU3NzF8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
                alt="Professional Collaboration"
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-b from-transparent via-white/20 to-white" />
            </div>

            <div className="p-8 md:p-12 -mt-20 relative z-10">
              <div className="text-center mb-12">
                <h3 className="text-3xl md:text-4xl font-bold text-slate-900 mb-4">
                  Ideal Clients
                </h3>
                <p className="text-xl text-slate-600">I work best with:</p>
              </div>

              <div className="grid md:grid-cols-2 gap-6 max-w-4xl mx-auto">
                {idealClients.map((client, index) => (
                  <motion.div
                    key={index}
                    className="flex items-start gap-4 p-6 bg-gradient-to-br from-blue-50 to-purple-50 rounded-xl border border-blue-100"
                    initial={{ opacity: 0, x: index % 2 === 0 ? -20 : 20 }}
                    animate={isInView ? { opacity: 1, x: 0 } : {}}
                    transition={{ delay: 1 + index * 0.1 }}
                  >
                    <div className="w-12 h-12 bg-gradient-to-br from-blue-600 to-purple-600 rounded-lg flex items-center justify-center flex-shrink-0">
                      <client.icon className="w-6 h-6 text-white" />
                    </div>
                    <p className="text-slate-700 font-medium pt-2">{client.title}</p>
                  </motion.div>
                ))}
              </div>

              {/* Work Style */}
              <motion.div
                className="mt-12 pt-12 border-t border-slate-200"
                initial={{ opacity: 0, y: 20 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ delay: 1.4 }}
              >
                <h4 className="text-2xl font-semibold text-slate-900 mb-6 text-center">
                  Work Style
                </h4>
                <div className="grid md:grid-cols-4 gap-4 text-center">
                  {[
                    "Understand the real problem",
                    "Design a clean and scalable solution",
                    "Build with strong engineering discipline",
                    "Deliver maintainable and documented systems",
                  ].map((step, index) => (
                    <motion.div
                      key={index}
                      className="relative"
                      initial={{ opacity: 0, scale: 0.8 }}
                      animate={isInView ? { opacity: 1, scale: 1 } : {}}
                      transition={{ delay: 1.5 + index * 0.1 }}
                    >
                      <div className="bg-gradient-to-br from-blue-600 to-purple-600 text-white rounded-full w-10 h-10 flex items-center justify-center mx-auto mb-3 font-bold">
                        {index + 1}
                      </div>
                      <p className="text-slate-700">{step}</p>
                    </motion.div>
                  ))}
                </div>
              </motion.div>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}