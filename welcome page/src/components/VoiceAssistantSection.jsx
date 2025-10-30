import { useState } from "react";
import { Mic, MessageCircle, Sparkles } from "lucide-react";

export default function VoiceAssistantSection() {
  const [isListening, setIsListening] = useState(false);

  const questions = [
    "What crops are best for my soil?",
    "When should I plant rice?",
    "How can I improve crop yield?",
    "What's the weather forecast?",
  ];

  return (
    <section className="py-20 bg-gradient-to-br from-blue-50 via-cyan-50 to-teal-50">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        {/* Header */}
        <div className="text-center mb-12">
          <div className="inline-flex items-center gap-2 bg-blue-100 text-blue-800 px-4 py-2 rounded-full mb-4">
            <Sparkles className="h-4 w-4" />
            <span className="text-sm">Voice AI Assistant</span>
          </div>

          <h2 className="text-3xl md:text-4xl mb-4 text-gray-900">
            Talk to Your AI Farming Assistant
          </h2>

          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Get instant answers in your language. Ask anything about crops, weather, or farming techniques.
          </p>
        </div>

        {/* Voice Interface */}
        <div className="flex flex-col items-center mb-12">
          {/* Microphone Button */}
          <div className="relative">
            {isListening && (
              <>
                <div className="absolute inset-0 rounded-full border-4 border-green-500 animate-ping"></div>
                <div className="absolute inset-0 rounded-full border-4 border-green-400 animate-pulse"></div>
              </>
            )}

            <button
              onClick={() => setIsListening(!isListening)}
              className={`relative z-10 w-24 h-24 rounded-full flex items-center justify-center shadow-xl transition-all ${
                isListening
                  ? "bg-gradient-to-br from-green-500 to-emerald-600 scale-110"
                  : "bg-gradient-to-br from-green-600 to-emerald-700 hover:scale-105"
              }`}
            >
              <Mic className="h-10 w-10 text-white" />
            </button>
          </div>

          <p className="mt-6 text-gray-600">
            {isListening ? "🎤 Listening... Speak now" : "Tap to start speaking"}
          </p>
        </div>

        {/* Example Questions */}
        <div className="grid sm:grid-cols-2 gap-4 max-w-3xl mx-auto">
          {questions.map((question, index) => (
            <button
              key={index}
              onClick={() => setIsListening(true)}
              className="flex items-center gap-3 p-4 bg-white rounded-xl border border-gray-200 hover:border-green-300 hover:bg-green-50 transition-all text-left"
            >
              <MessageCircle className="h-5 w-5 text-green-600 flex-shrink-0" />
              <span className="text-sm text-gray-700">{question}</span>
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}
