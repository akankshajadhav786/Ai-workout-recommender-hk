"use client"

import { Card, CardContent } from "@/components/ui/card"
import { Bot, Utensils, BarChart3, Target } from "lucide-react"
import { motion } from "framer-motion"

const features = [
  {
    icon: Bot,
    title: "AI Workout Recommendations",
    description:
      "Get personalized workout plans powered by advanced AI algorithms tailored to your fitness level and goals.",
    gradient: "from-blue-500 to-cyan-500",
  },
  {
    icon: Utensils,
    title: "Personalized Diet Plans",
    description:
      "Receive custom nutrition plans that complement your workouts and dietary preferences for optimal results.",
    gradient: "from-green-500 to-emerald-500",
  },
  {
    icon: BarChart3,
    title: "Track Progress with Charts",
    description: "Visualize your fitness journey with detailed analytics and progress tracking to stay motivated.",
    gradient: "from-purple-500 to-pink-500",
  },
  {
    icon: Target,
    title: "Gamification & Badges",
    description: "Earn achievements, maintain streaks, and unlock badges as you reach your fitness milestones.",
    gradient: "from-orange-500 to-red-500",
  },
]

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.2,
    },
  },
}

const itemVariants = {
  hidden: { opacity: 0, y: 50 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.6,
      ease: "easeOut",
    },
  },
}

export function FeatureHighlights() {
  return (
    <section className="py-20 bg-gradient-to-b from-background to-muted/30">
      <div className="container mx-auto px-4">
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          <h2 className="text-3xl lg:text-4xl font-bold mb-4 text-balance">
            Everything You Need to{" "}
            <span className="bg-gradient-to-r from-blue-600 to-cyan-500 bg-clip-text text-transparent">Succeed</span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto text-pretty">
            Our AI-powered platform provides comprehensive tools to transform your fitness journey
          </p>
        </motion.div>

        <motion.div
          className="grid md:grid-cols-2 lg:grid-cols-4 gap-6"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
        >
          {features.map((feature, index) => (
            <motion.div key={index} variants={itemVariants}>
              <motion.div whileHover={{ y: -10, scale: 1.02 }} transition={{ type: "spring", stiffness: 300 }}>
                <Card className="group relative overflow-hidden border-0 bg-white dark:bg-card shadow-lg hover:shadow-2xl transition-all duration-500 h-full">
                  <div
                    className={`absolute inset-0 bg-gradient-to-br ${feature.gradient} opacity-0 group-hover:opacity-10 transition-opacity duration-500`}
                  />
                  <CardContent className="p-6 text-center relative">
                    <motion.div
                      className={`mb-4 inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-gradient-to-br ${feature.gradient} shadow-lg`}
                      whileHover={{ scale: 1.2, rotate: 10 }}
                      transition={{ type: "spring", stiffness: 300 }}
                    >
                      <feature.icon className="h-8 w-8 text-white" />
                    </motion.div>
                    <h3 className="font-bold text-lg mb-3 text-balance">{feature.title}</h3>
                    <p className="text-sm text-muted-foreground text-pretty leading-relaxed">{feature.description}</p>
                  </CardContent>
                </Card>
              </motion.div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}
