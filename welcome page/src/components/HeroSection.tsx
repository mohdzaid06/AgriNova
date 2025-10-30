import { useState } from "react";
import { Button } from "./ui/button";
import { ArrowRight, Sparkles } from "lucide-react";
import { ImageWithFallback } from "./figma/ImageWithFallback";
import { motion } from "motion/react";

export function HeroSection() {
  const [isTransformed, setIsTransformed] = useState(false);

  return (
    <section className="relative min-h-screen flex items-center overflow-hidden bg-gradient-to-b from-sky-100 via-green-50 to-yellow-50">
      {/* Animated Background */}
      <div className="absolute inset-0 z-0">
        {/* Background transformation from dry to green */}
        <motion.div
          className="absolute inset-0"
          initial={{ opacity: 1 }}
          animate={{ opacity: isTransformed ? 0 : 1 }}
          transition={{ duration: 2 }}
        >
          <div className="absolute inset-0 bg-gradient-to-b from-yellow-100 via-amber-50 to-yellow-100" />
        </motion.div>
        <motion.div
          className="absolute inset-0"
          initial={{ opacity: 0 }}
          animate={{ opacity: isTransformed ? 1 : 0 }}
          transition={{ duration: 2 }}
        >
          <ImageWithFallback
            src="https://images.unsplash.com/photo-1655903724829-37b3cd3d4ab9?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxncmVlbiUyMHJpY2UlMjBmaWVsZHN8ZW58MXx8fHwxNzYxMjQ2OTY4fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
            alt="Green agricultural fields"
            className="w-full h-full object-cover opacity-30"
          />
        </motion.div>

        {/* Animated Sun */}
        <motion.div
          className="absolute top-20 right-20"
          animate={{
            scale: [1, 1.1, 1],
            rotate: [0, 360],
          }}
          transition={{
            scale: { duration: 3, repeat: Infinity, ease: "easeInOut" },
            rotate: { duration: 30, repeat: Infinity, ease: "linear" },
          }}
        >
          <div className="w-24 h-24 bg-gradient-to-br from-yellow-300 via-orange-300 to-yellow-400 rounded-full blur-sm opacity-80 shadow-2xl shadow-yellow-500" />
          <motion.div
            className="absolute inset-0 bg-gradient-to-br from-yellow-400 to-orange-400 rounded-full"
            animate={{
              boxShadow: [
                "0 0 40px 10px rgba(251, 191, 36, 0.6)",
                "0 0 60px 20px rgba(251, 191, 36, 0.8)",
                "0 0 40px 10px rgba(251, 191, 36, 0.6)",
              ],
            }}
            transition={{ duration: 2, repeat: Infinity }}
          />
        </motion.div>

        {/* Animated Clouds */}
        {[...Array(3)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute"
            style={{ top: `${20 + i * 15}%` }}
            animate={{
              x: ["-20%", "120%"],
            }}
            transition={{
              duration: 20 + i * 5,
              repeat: Infinity,
              ease: "linear",
              delay: i * 3,
            }}
          >
            <div className="w-32 h-16 bg-white/40 rounded-full blur-md" />
          </motion.div>
        ))}

        {/* Animated Growing Plants */}
        <div className="absolute bottom-0 left-0 right-0 flex justify-around items-end h-48">
          {[...Array(8)].map((_, i) => (
            <motion.div
              key={i}
              className="relative"
              initial={{ scaleY: 0, opacity: 0 }}
              animate={{ scaleY: 1, opacity: 1 }}
              transition={{
                duration: 1.5,
                delay: 2 + i * 0.2,
                ease: "easeOut",
              }}
              style={{ originY: 1 }}
            >
              <motion.div
                animate={{
                  rotate: [-2, 2, -2],
                  scaleX: [1, 1.05, 1],
                }}
                transition={{
                  duration: 2 + (i % 3),
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
                className="w-3 sm:w-4 h-24 sm:h-32 bg-gradient-to-t from-green-700 via-green-600 to-green-400 rounded-t-full opacity-60"
              >
                <motion.div
                  className="absolute -top-2 left-1/2 -translate-x-1/2 w-4 h-4 bg-green-300 rounded-full"
                  animate={{
                    scale: [0.8, 1.2, 0.8],
                    opacity: [0.6, 1, 0.6],
                  }}
                  transition={{
                    duration: 1.5,
                    repeat: Infinity,
                    delay: i * 0.1,
                  }}
                />
              </motion.div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="max-w-3xl">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="inline-flex items-center gap-2 bg-green-100 text-green-800 px-4 py-2 rounded-full mb-6"
          >
            <motion.div
              animate={{ rotate: [0, 360] }}
              transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
            >
              <Sparkles className="h-4 w-4" />
            </motion.div>
            <span>AI-Powered Sustainable Farming</span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.5 }}
            className="text-4xl sm:text-5xl md:text-6xl mb-6 text-foreground"
          >
            <span className="block">SasyaYojana:</span>
            <span className="block bg-gradient-to-r from-green-600 via-green-700 to-green-800 bg-clip-text text-transparent">
              AI for Sustainable Land Use Planning
            </span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.7 }}
            className="text-xl text-muted-foreground mb-8 leading-relaxed"
          >
            Empowering small farmers with AI-powered crop & land recommendations.
            Get personalized insights, weather predictions, and sustainable farming
            strategies tailored to your land.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.9 }}
            className="flex flex-col sm:flex-row gap-4"
          >
            <motion.div
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              <Button
                size="lg"
                onClick={() => setIsTransformed(!isTransformed)}
                className="bg-gradient-to-r from-green-600 to-green-700 hover:from-green-700 hover:to-green-800 text-white px-8 py-6 flex items-center gap-2 shadow-lg shadow-green-500/30"
              >
                Transform Your Farm
                <motion.div
                  animate={{ x: [0, 5, 0] }}
                  transition={{ duration: 1.5, repeat: Infinity }}
                >
                  <ArrowRight className="h-5 w-5" />
                </motion.div>
              </Button>
            </motion.div>

            <motion.div
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              <Button
                variant="outline"
                size="lg"
                className="border-2 border-green-600 text-green-700 hover:bg-green-50 px-8 py-6"
              >
                Watch Demo
              </Button>
            </motion.div>
          </motion.div>

          {/* Stats */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 1.1 }}
            className="mt-12 grid grid-cols-3 gap-8"
          >
            {[
              { value: "10K+", label: "Farmers Helped" },
              { value: "95%", label: "Success Rate" },
              { value: "50+", label: "Crop Types" },
            ].map((stat, i) => (
              <motion.div
                key={i}
                whileHover={{ scale: 1.1 }}
                className="text-center"
              >
                <motion.div
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  transition={{ duration: 0.5, delay: 1.3 + i * 0.1 }}
                  className="text-3xl text-green-700"
                >
                  {stat.value}
                </motion.div>
                <div className="text-muted-foreground mt-1">{stat.label}</div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
