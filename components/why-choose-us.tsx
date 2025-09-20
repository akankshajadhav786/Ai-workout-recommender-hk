"use client"

import { Card, CardContent } from "@/components/ui/card"
import { Clock, Zap, Brain } from "lucide-react"
import { motion } from "framer-motion"

const benefits = [
  {
    icon: Clock,
    title: "Save Time",
    description:
      "No more hours spent researching workouts. Get instant, personalized recommendations that fit your schedule and maximize your results.",
    gradient: "from-blue-500 to-cyan-500",
  },
  {
    icon: Zap,
    title: "Flexible Workouts",
    description:
      "Adapt your fitness routine to any environment. Home, gym, or outdoors - our AI creates workouts that work for you.",
    gradient: "from-purple-500 to-pink-500",
  },
  {
    icon: Brain,
    title: "AI-Driven Results",
    description:
      "Experience the power of machine learning that continuously adapts to your progress and optimizes your fitness journey.",
    gradient: "from-orange-500 to-red-500",
  },
]

export function WhyChooseUs() {
  return (
    <section className="py-20 bg-muted/20">
      <div className="container mx-auto px-4">
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          <h2 className="text-3xl lg:text-4xl font-bold mb-4 text-balance">
            Why Choose{" "}
            <span className="bg-gradient-to-r from-blue-600 to-cyan-500 bg-clip-text text-transparent">FitAI</span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto text-pretty">
            Join thousands of users who have transformed their fitness journey with our intelligent platform
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-3 gap-8">
          {benefits.map((benefit, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.2 }}
              viewport={{ once: true }}
              whileHover={{ y: -12, scale: 1.02 }}
            >
              <Card className="group relative overflow-hidden border-0 bg-white dark:bg-card shadow-lg hover:shadow-2xl transition-all duration-500 h-full">
                <div
                  className={`absolute inset-0 bg-gradient-to-br ${benefit.gradient} opacity-0 group-hover:opacity-10 transition-opacity duration-500`}
                />
                <CardContent className="p-8 relative">
                  <motion.div
                    className={`mb-6 inline-flex items-center justify-center w-20 h-20 rounded-3xl bg-gradient-to-br ${benefit.gradient} shadow-xl`}
                    whileHover={{ scale: 1.15, rotate: 15 }}
                    transition={{ type: "spring", stiffness: 300 }}
                  >
                    <benefit.icon className="h-10 w-10 text-white" />
                  </motion.div>
                  <h3 className="text-2xl font-bold mb-4 text-balance">{benefit.title}</h3>
                  <p className="text-muted-foreground text-pretty leading-relaxed">{benefit.description}</p>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>

        <motion.div
          className="mt-20 grid grid-cols-2 lg:grid-cols-4 gap-8 text-center"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          viewport={{ once: true }}
        >
          {[
            { value: "98%", label: "User Satisfaction" },
            { value: "2.5M+", label: "Workouts Completed" },
            { value: "150+", label: "Exercise Types" },
            { value: "24/7", label: "AI Support" },
          ].map((stat, index) => (
            <motion.div
              key={index}
              className="space-y-2 p-4 rounded-xl bg-gradient-to-br from-blue-50 to-cyan-50 dark:from-blue-950/20 dark:to-cyan-950/20"
              whileHover={{ scale: 1.1, y: -5 }}
              transition={{ type: "spring", stiffness: 300 }}
            >
              <div className="text-4xl font-bold bg-gradient-to-r from-blue-600 to-cyan-500 bg-clip-text text-transparent">
                {stat.value}
              </div>
              <div className="text-sm text-muted-foreground font-medium">{stat.label}</div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}
