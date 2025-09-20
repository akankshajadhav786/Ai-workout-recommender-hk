"use client"

import { Button } from "@/components/ui/button"
import Link from "next/link"
import { ArrowRight, Play, Dumbbell } from "lucide-react"
import { motion } from "framer-motion"

export function HeroSection() {
  return (
    <section className="relative overflow-hidden">
      <motion.div
        className="absolute inset-0 bg-gradient-to-br from-[#4facfe] via-[#00f2fe] to-[#f093fb]"
        animate={{
          backgroundPosition: ["0% 50%", "100% 50%", "0% 50%"],
        }}
        transition={{
          duration: 8,
          repeat: Number.POSITIVE_INFINITY,
          ease: "linear",
        }}
        style={{
          backgroundSize: "200% 200%",
        }}
      />

      <motion.div
        className="absolute top-20 right-20 text-white/20 hidden lg:block"
        animate={{
          y: [0, -20, 0],
          rotate: [0, 10, -10, 0],
        }}
        transition={{
          duration: 4,
          repeat: Number.POSITIVE_INFINITY,
          ease: "easeInOut",
        }}
      >
        <Dumbbell size={60} />
      </motion.div>

      <div className="relative container mx-auto px-4 py-20 lg:py-32">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Content */}
          <motion.div
            className="space-y-8"
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
          >
            <div className="space-y-4">
              <motion.div
                className="space-y-2"
                initial={{ opacity: 0, x: -50 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 1, delay: 0.2, type: "spring", stiffness: 100 }}
              >
                <motion.h2
                  className="text-xl lg:text-2xl font-bold text-[#1e3a8a] text-balance"
                  initial={{ opacity: 0, x: -50 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 1, delay: 0.2, type: "spring", stiffness: 100 }}
                >
                  Train Smarter, Not Harder
                </motion.h2>

                {/* Line 2: Main headline with white cyan glow and text shadow */}
                <motion.h1
                  className="text-4xl lg:text-6xl font-bold leading-tight text-balance text-[#e0f7ff]"
                  style={{
                    textShadow: "0 4px 8px rgba(26, 26, 26, 0.2), 0 0 20px rgba(224, 247, 255, 0.3)",
                  }}
                  animate={{
                    textShadow: [
                      "0 4px 8px rgba(26, 26, 26, 0.2), 0 0 20px rgba(224, 247, 255, 0.3)",
                      "0 4px 8px rgba(26, 26, 26, 0.2), 0 0 30px rgba(224, 247, 255, 0.4)",
                      "0 4px 8px rgba(26, 26, 26, 0.2), 0 0 20px rgba(224, 247, 255, 0.3)",
                    ],
                  }}
                  transition={{
                    duration: 3,
                    repeat: Number.POSITIVE_INFINITY,
                    ease: "easeInOut",
                  }}
                >
                  Your AI-Powered Fitness Companion
                </motion.h1>
              </motion.div>

              <motion.p
                className="text-xl text-[#f0f9ff]/90 text-pretty max-w-2xl"
                style={{
                  textShadow: "0 1px 2px rgba(26, 26, 26, 0.1)",
                }}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.4 }}
              >
                Get personalized workouts and diet plans tailored to your goals.
              </motion.p>
            </div>

            <motion.div
              className="flex flex-col sm:flex-row gap-4"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.6 }}
            >
              <Link href="/register">
                <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }} className="group">
                  <Button
                    size="lg"
                    className="bg-[#1e3a8a] text-white hover:bg-[#1e40af] shadow-lg hover:shadow-xl transition-all duration-300 hover:shadow-[#1e3a8a]/25"
                    style={{
                      boxShadow: "0 4px 15px rgba(30, 58, 138, 0.4)",
                    }}
                  >
                    Get Started
                    <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1" />
                  </Button>
                </motion.div>
              </Link>
              <Link href="/login">
                <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }} className="group">
                  <Button
                    variant="outline"
                    size="lg"
                    className="bg-gradient-to-r from-pink-500 to-purple-500 border-0 text-white hover:from-pink-600 hover:to-purple-600 transition-all duration-300 hover:shadow-lg hover:shadow-pink-500/25"
                  >
                    <Play className="mr-2 h-4 w-4" />
                    Login
                  </Button>
                </motion.div>
              </Link>
            </motion.div>

            {/* Stats */}
            <motion.div
              className="grid grid-cols-3 gap-8 pt-8 border-t border-white/20"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.8 }}
            >
              <motion.div
                whileHover={{ scale: 1.05, y: -5 }}
                transition={{ type: "spring", stiffness: 300 }}
                className="text-center"
              >
                <div
                  className="text-2xl font-bold text-[#f0f9ff]"
                  style={{ textShadow: "0 2px 4px rgba(26, 26, 26, 0.15)" }}
                >
                  10K+
                </div>
                <div className="text-sm text-[#a0f0ff]/80">Active Users</div>
              </motion.div>
              <motion.div
                whileHover={{ scale: 1.05, y: -5 }}
                transition={{ type: "spring", stiffness: 300 }}
                className="text-center"
              >
                <div
                  className="text-2xl font-bold text-[#f0f9ff]"
                  style={{ textShadow: "0 2px 4px rgba(26, 26, 26, 0.15)" }}
                >
                  50K+
                </div>
                <div className="text-sm text-[#a0f0ff]/80">Workouts Generated</div>
              </motion.div>
              <motion.div
                whileHover={{ scale: 1.05, y: -5 }}
                transition={{ type: "spring", stiffness: 300 }}
                className="text-center"
              >
                <div
                  className="text-2xl font-bold text-[#f0f9ff]"
                  style={{ textShadow: "0 2px 4px rgba(26, 26, 26, 0.15)" }}
                >
                  95%
                </div>
                <div className="text-sm text-[#a0f0ff]/80">Success Rate</div>
              </motion.div>
            </motion.div>
          </motion.div>

          {/* Hero Image */}
          <motion.div
            className="relative"
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1, delay: 0.3 }}
          >
            <motion.div
              className="aspect-square rounded-2xl backdrop-blur-sm p-8 shadow-2xl border-4"
              style={{
                background: "rgba(224, 247, 255, 0.1)",
                borderColor: "#e0f7ff",
                boxShadow: "0 0 30px rgba(224, 247, 255, 0.3), 0 8px 32px rgba(0, 0, 0, 0.2)",
              }}
              whileHover={{ scale: 1.02, rotateY: 5 }}
              transition={{ type: "spring", stiffness: 300 }}
            >
              <img
                src="/diverse-people-working-out-with-ai-technology--mod.jpg"
                alt="AI Fitness Technology"
                className="w-full h-full object-cover rounded-xl"
              />
            </motion.div>
            {/* Enhanced floating elements */}
            <motion.div
              className="absolute -top-4 -right-4 text-blue-600 p-4 rounded-xl shadow-lg border-2"
              style={{
                background: "#e0f7ff",
                borderColor: "#e0f7ff",
                boxShadow: "0 0 20px rgba(224, 247, 255, 0.4)",
              }}
              animate={{
                y: [0, -10, 0],
                rotate: [0, 5, 0],
              }}
              transition={{
                duration: 3,
                repeat: Number.POSITIVE_INFINITY,
                ease: "easeInOut",
              }}
            >
              <div className="text-sm font-semibold">AI Powered</div>
            </motion.div>
            <motion.div
              className="absolute -bottom-4 -left-4 bg-gradient-to-r from-pink-500 to-purple-500 text-white p-4 rounded-xl shadow-lg"
              animate={{
                y: [0, 10, 0],
                rotate: [0, -5, 0],
              }}
              transition={{
                duration: 3,
                repeat: Number.POSITIVE_INFINITY,
                ease: "easeInOut",
                delay: 1.5,
              }}
            >
              <div className="text-sm font-semibold">Personalized</div>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
