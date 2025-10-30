import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Leaf, Sprout, Flower2, TreeDeciduous, ArrowRight } from "lucide-react";
import { Button } from "./ui/button";

export function AnimatedEntrySection() {
  const [isLoading, setIsLoading] = useState(false);
  const [progress, setProgress] = useState(0);

  const handleStartJourney = () => {
    setIsLoading(true);
    setProgress(0);

    // Simulate loading progress
    const interval = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          clearInterval(interval);
          setTimeout(() => {
            setIsLoading(false);
            setProgress(0);
          }, 1000);
          return 100;
        }
        return prev + 2;
      });
    }, 50);
  };

  const growthStages = [
    { icon: <Sprout className="h-6 w-6" />, label: "Seed", threshold: 0 },
    { icon: <Leaf className="h-6 w-6" />, label: "Sprout", threshold: 25 },
    { icon: <TreeDeciduous className="h-6 w-6" />, label: "Growing", threshold: 50 },
    { icon: <Flower2 className="h-6 w-6" />, label: "Blooming", threshold: 75 },
  ];

  return (
    <section className="py-20 bg-gradient-to-br from-green-600 via-green-700 to-green-800 relative overflow-hidden">
      {/* Animated background patterns */}
      <div className="absolute inset-0 opacity-10">
        {[...Array(20)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
            }}
            animate={{
              y: [0, -30, 0],
              opacity: [0.3, 0.6, 0.3],
            }}
            transition={{
              duration: 3 + Math.random() * 2,
              repeat: Infinity,
              delay: Math.random() * 2,
            }}
          >
            <Leaf className="h-8 w-8 text-white" />
          </motion.div>
        ))}
      </div>

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center mb-12">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-3xl md:text-4xl mb-4 text-white"
          >
            Ready to Start Your Farming Journey?
          </motion.h2>
          
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-xl text-green-100"
          >
            Join thousands of farmers transforming their land with AI-powered insights
          </motion.p>
        </div>

        {/* Growth Stages Indicator */}
        <AnimatePresence>
          {isLoading && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="mb-8"
            >
              <div className="flex justify-between items-center mb-4">
                {growthStages.map((stage, index) => (
                  <motion.div
                    key={index}
                    className="flex flex-col items-center"
                    initial={{ opacity: 0.3, scale: 0.8 }}
                    animate={{
                      opacity: progress >= stage.threshold ? 1 : 0.3,
                      scale: progress >= stage.threshold ? 1 : 0.8,
                    }}
                    transition={{ duration: 0.3 }}
                  >
                    <motion.div
                      className={`p-3 rounded-full mb-2 ${
                        progress >= stage.threshold
                          ? "bg-white text-green-700"
                          : "bg-white/20 text-white"
                      }`}
                      animate={
                        progress >= stage.threshold
                          ? {
                              scale: [1, 1.2, 1],
                              rotate: [0, 360],
                            }
                          : {}
                      }
                      transition={{ duration: 0.6 }}
                    >
                      {stage.icon}
                    </motion.div>
                    <span
                      className={`text-sm ${
                        progress >= stage.threshold ? "text-white" : "text-green-200"
                      }`}
                    >
                      {stage.label}
                    </span>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Animated Progress Bar */}
        <AnimatePresence>
          {isLoading && (
            <motion.div
              initial={{ opacity: 0, scaleX: 0 }}
              animate={{ opacity: 1, scaleX: 1 }}
              exit={{ opacity: 0, scaleX: 0 }}
              className="mb-8"
            >
              <div className="bg-white/20 rounded-full h-4 overflow-hidden backdrop-blur-sm">
                <motion.div
                  className="h-full bg-gradient-to-r from-green-300 via-green-400 to-green-500 rounded-full relative overflow-hidden"
                  initial={{ width: "0%" }}
                  animate={{ width: `${progress}%` }}
                  transition={{ duration: 0.3 }}
                >
                  {/* Animated shimmer effect */}
                  <motion.div
                    className="absolute inset-0 bg-gradient-to-r from-transparent via-white/30 to-transparent"
                    animate={{ x: ["-100%", "200%"] }}
                    transition={{ duration: 1.5, repeat: Infinity }}
                  />
                  
                  {/* Growing leaves along the progress bar */}
                  {[...Array(5)].map((_, i) => (
                    <motion.div
                      key={i}
                      className="absolute top-1/2 -translate-y-1/2"
                      style={{ left: `${i * 20}%` }}
                      initial={{ scale: 0, rotate: 0 }}
                      animate={
                        progress >= i * 20
                          ? {
                              scale: [0, 1.2, 1],
                              rotate: [0, 360],
                            }
                          : {}
                      }
                      transition={{ duration: 0.5 }}
                    >
                      <Leaf className="h-4 w-4 text-white" />
                    </motion.div>
                  ))}
                </motion.div>
              </div>
              
              <motion.p
                className="text-center mt-3 text-white"
                animate={{ opacity: [0.6, 1, 0.6] }}
                transition={{ duration: 1.5, repeat: Infinity }}
              >
                Preparing your personalized farm plan... {progress}%
              </motion.p>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Call to Action Button */}
        <div className="text-center">
          <motion.div
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            <Button
              size="lg"
              onClick={handleStartJourney}
              disabled={isLoading}
              className="bg-white text-green-700 hover:bg-green-50 px-8 py-6 text-lg shadow-xl"
            >
              {isLoading ? (
                <motion.div
                  animate={{ rotate: 360 }}
                  transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
                >
                  <Sprout className="h-6 w-6" />
                </motion.div>
              ) : (
                <>
                  Start Your Journey
                  <motion.div
                    animate={{ x: [0, 5, 0] }}
                    transition={{ duration: 1.5, repeat: Infinity }}
                  >
                    <ArrowRight className="h-5 w-5 ml-2" />
                  </motion.div>
                </>
              )}
            </Button>
          </motion.div>

          {!isLoading && (
            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.5 }}
              className="mt-4 text-green-100"
            >
              No credit card required • Free forever for small farmers
            </motion.p>
          )}
        </div>

        {/* Success Animation */}
        <AnimatePresence>
          {progress === 100 && (
            <motion.div
              initial={{ opacity: 0, scale: 0 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0 }}
              className="absolute inset-0 flex items-center justify-center"
            >
              <motion.div
                className="bg-white rounded-2xl p-8 shadow-2xl"
                initial={{ y: 50 }}
                animate={{ y: 0 }}
              >
                <motion.div
                  animate={{
                    scale: [1, 1.2, 1],
                    rotate: [0, 360],
                  }}
                  transition={{ duration: 0.6 }}
                  className="text-green-600 mb-4 flex justify-center"
                >
                  <Flower2 className="h-16 w-16" />
                </motion.div>
                <p className="text-2xl text-center text-foreground">
                  Welcome to SasyaYojana! 🌾
                </p>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
}
