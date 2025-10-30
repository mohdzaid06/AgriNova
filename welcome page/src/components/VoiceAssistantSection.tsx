import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Mic, MessageCircle, Sparkles } from "lucide-react";
import { Button } from "./ui/button";

export function VoiceAssistantSection() {
  const [isListening, setIsListening] = useState(false);
  const [showMessage, setShowMessage] = useState(false);

  const messages = [
    "What crops are best for my soil?",
    "When should I plant rice?",
    "How can I improve crop yield?",
    "What's the weather forecast?",
  ];

  return (
    <section className="py-20 bg-gradient-to-br from-green-50 via-white to-blue-50 relative overflow-hidden">
      {/* Animated background elements */}
      <motion.div
        className="absolute top-20 right-20 w-64 h-64 bg-green-200 rounded-full blur-3xl opacity-20"
        animate={{
          scale: [1, 1.2, 1],
          x: [0, 20, 0],
          y: [0, -20, 0],
        }}
        transition={{ duration: 8, repeat: Infinity }}
      />
      <motion.div
        className="absolute bottom-20 left-20 w-64 h-64 bg-blue-200 rounded-full blur-3xl opacity-20"
        animate={{
          scale: [1, 1.3, 1],
          x: [0, -20, 0],
          y: [0, 20, 0],
        }}
        transition={{ duration: 10, repeat: Infinity }}
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center mb-12">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="inline-flex items-center gap-2 bg-blue-100 text-blue-800 px-4 py-2 rounded-full mb-4"
          >
            <Sparkles className="h-4 w-4" />
            <span>Voice AI Assistant</span>
          </motion.div>
          
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-3xl md:text-4xl mb-4 text-foreground"
          >
            Talk to Your AI Farming Assistant
          </motion.h2>
          
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="text-xl text-muted-foreground max-w-2xl mx-auto"
          >
            Get instant answers in your language. Ask anything about crops, weather,
            soil health, or farming techniques.
          </motion.p>
        </div>

        <div className="flex flex-col items-center">
          {/* Voice Assistant Interface */}
          <motion.div
            className="relative"
            initial={{ opacity: 0, scale: 0.8 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.4 }}
          >
            {/* Pulsing rings when listening */}
            <AnimatePresence>
              {isListening && (
                <>
                  {[...Array(3)].map((_, i) => (
                    <motion.div
                      key={i}
                      className="absolute inset-0 rounded-full border-4 border-green-500"
                      initial={{ scale: 1, opacity: 0.6 }}
                      animate={{ scale: 2 + i * 0.5, opacity: 0 }}
                      exit={{ opacity: 0 }}
                      transition={{
                        duration: 2,
                        repeat: Infinity,
                        delay: i * 0.3,
                      }}
                    />
                  ))}
                </>
              )}
            </AnimatePresence>

            {/* Microphone Button */}
            <motion.button
              onClick={() => {
                setIsListening(!isListening);
                if (!isListening) {
                  setShowMessage(true);
                  setTimeout(() => setShowMessage(false), 3000);
                }
              }}
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
              className={`relative z-10 w-32 h-32 rounded-full flex items-center justify-center shadow-2xl transition-all duration-300 ${
                isListening
                  ? "bg-gradient-to-br from-green-500 to-green-600"
                  : "bg-gradient-to-br from-green-600 to-green-700"
              }`}
            >
              <motion.div
                animate={isListening ? { scale: [1, 1.2, 1] } : {}}
                transition={{ duration: 0.8, repeat: Infinity }}
              >
                <Mic className="h-12 w-12 text-white" />
              </motion.div>
            </motion.button>
          </motion.div>

          <motion.p
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.6 }}
            className="mt-6 text-muted-foreground"
          >
            {isListening ? "Listening... Speak now" : "Tap the microphone to start"}
          </motion.p>

          {/* Chat Message Preview */}
          <AnimatePresence>
            {showMessage && (
              <motion.div
                initial={{ opacity: 0, y: 20, scale: 0.8 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: -20, scale: 0.8 }}
                className="mt-8 bg-white rounded-2xl shadow-lg p-6 max-w-md"
              >
                <div className="flex items-start gap-3">
                  <div className="bg-green-100 p-2 rounded-lg">
                    <MessageCircle className="h-5 w-5 text-green-700" />
                  </div>
                  <div>
                    <p className="text-sm text-muted-foreground mb-2">You asked:</p>
                    <p className="text-foreground">
                      {messages[Math.floor(Math.random() * messages.length)]}
                    </p>
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>

          {/* Example Questions */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.8 }}
            className="mt-12 grid grid-cols-1 sm:grid-cols-2 gap-4 max-w-3xl w-full"
          >
            {messages.map((message, i) => (
              <motion.div
                key={i}
                whileHover={{ scale: 1.05, backgroundColor: "rgba(34, 197, 94, 0.05)" }}
                className="flex items-center gap-3 p-4 rounded-lg border border-border bg-white cursor-pointer transition-colors"
                onClick={() => {
                  setIsListening(true);
                  setShowMessage(true);
                  setTimeout(() => {
                    setIsListening(false);
                    setShowMessage(true);
                  }, 2000);
                }}
              >
                <MessageCircle className="h-5 w-5 text-green-600 flex-shrink-0" />
                <span className="text-sm text-foreground">{message}</span>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
