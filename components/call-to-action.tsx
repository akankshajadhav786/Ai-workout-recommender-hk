"use client"

import { Button } from "@/components/ui/button"
import Link from "next/link"
import { ArrowRight, Sparkles, Heart } from "lucide-react"
import { motion } from "framer-motion"

export function CallToAction() {
  return (
    <section className="py-20 bg-gradient-to-br from-blue-600 via-cyan-500 to-purple-600 relative overflow-hidden">
      <motion.div
        className="absolute inset-0 bg-gradient-to-br from-blue-600 via-cyan-500 to-purple-600"
        animate={{
          backgroundPosition: ["0% 50%", "100% 50%", "0% 50%"],
        }}
        transition={{
          duration: 10,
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
          y: [0, -15, 0],
          scale: [1, 1.2, 1],
        }}
        transition={{
          duration: 3,
          repeat: Number.POSITIVE_INFINITY,
          ease: "easeInOut",
        }}
      >
        <Heart size={40} />
      </motion.div>

      <div className="container mx-auto px-4 relative">
        <motion.div
          className="max-w-4xl mx-auto text-center space-y-8"
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          <motion.div
            className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-white/20 backdrop-blur-sm text-white text-sm font-medium"
            initial={{ opacity: 0, scale: 0.8 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            viewport={{ once: true }}
            whileHover={{ scale: 1.05 }}
          >
            <Sparkles className="h-4 w-4" />
            Start Your Transformation Today
          </motion.div>

          <motion.h2
            className="text-4xl lg:text-6xl font-bold text-balance text-white"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.3 }}
            viewport={{ once: true }}
          >
            Your fitness journey starts today.{" "}
            <motion.span
              className="bg-gradient-to-r from-white to-blue-100 bg-clip-text text-transparent"
              animate={{
                backgroundPosition: ["0% 50%", "100% 50%", "0% 50%"],
              }}
              transition={{
                duration: 4,
                repeat: Number.POSITIVE_INFINITY,
              }}
              style={{ backgroundSize: "200% 200%" }}
            >
              Don't wait — Join Now!
            </motion.span>
          </motion.h2>

          <motion.p
            className="text-xl text-white/90 max-w-2xl mx-auto text-pretty"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            viewport={{ once: true }}
          >
            Join thousands of users who have already transformed their lives with AI-powered fitness recommendations.
            Your personalized workout and nutrition plan is just one click away.
          </motion.p>

          <motion.div
            className="flex flex-col sm:flex-row gap-4 justify-center items-center"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.5 }}
            viewport={{ once: true }}
          >
            <Link href="/register">
              <motion.div whileHover={{ scale: 1.1, y: -2 }} whileTap={{ scale: 0.95 }} className="relative">
                <div className="absolute inset-0 bg-gradient-to-r from-white to-blue-100 rounded-lg blur opacity-75 group-hover:opacity-100 transition duration-300"></div>
                <Button
                  size="lg"
                  className="relative group px-8 py-6 text-lg font-bold bg-white text-blue-600 hover:bg-blue-50 shadow-2xl hover:shadow-3xl transition-all duration-300"
                >
                  Get Started Free
                  <ArrowRight className="ml-2 h-5 w-5 transition-transform group-hover:translate-x-1" />
                </Button>
              </motion.div>
            </Link>
            <Link href="/login">
              <motion.div whileHover={{ scale: 1.05, y: -2 }} whileTap={{ scale: 0.95 }}>
                <Button
                  variant="outline"
                  size="lg"
                  className="px-8 py-6 text-lg font-semibold bg-transparent border-white text-white hover:bg-white hover:text-blue-600 transition-all duration-300"
                >
                  I Already Have an Account
                </Button>
              </motion.div>
            </Link>
          </motion.div>

          {/* Trust indicators */}
          <motion.div
            className="pt-8 border-t border-white/20"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.6 }}
            viewport={{ once: true }}
          >
            <p className="text-sm text-white/80 mb-4">Trusted by fitness enthusiasts worldwide</p>
            <div className="flex justify-center items-center gap-8 text-white/70">
              <motion.div className="text-xs font-medium" whileHover={{ scale: 1.1 }}>
                ✓ No Credit Card Required
              </motion.div>
              <motion.div className="text-xs font-medium" whileHover={{ scale: 1.1 }}>
                ✓ 30-Day Free Trial
              </motion.div>
              <motion.div className="text-xs font-medium" whileHover={{ scale: 1.1 }}>
                ✓ Cancel Anytime
              </motion.div>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  )
}
