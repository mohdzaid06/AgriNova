import { useState } from "react";
import { Leaf, Sprout, Flower2, TreeDeciduous, ArrowRight } from "lucide-react";

export default function AnimatedEntrySection() {
  const [isLoading, setIsLoading] = useState(false);
  const [progress, setProgress] = useState(0);

  const handleStart = () => {
    setIsLoading(true);
    setProgress(0);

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

  const stages = [
    { icon: <Sprout className="h-6 w-6" />, label: "Seed", threshold: 0 },
    { icon: <Leaf className="h-6 w-6" />, label: "Sprout", threshold: 33 },
    { icon: <TreeDeciduous className="h-6 w-6" />, label: "Growing", threshold: 66 },
    { icon: <Flower2 className="h-6 w-6" />, label: "Blooming", threshold: 90 },
  ];

  return (
    <section className="py-20 bg-gradient-to-br from-green-600 to-emerald-700 relative overflow-hidden">
      {/* Background pattern */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-20 left-20 w-32 h-32 border-4 border-white rounded-full"></div>
        <div className="absolute bottom-20 right-20 w-48 h-48 border-4 border-white rounded-full"></div>
      </div>

      <div className="max-w-4xl mx-auto px-4 sm:px-6 relative z-10">
        {/* Header */}
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl mb-4 text-white">
            Ready to Start Your Farming Journey?
          </h2>

          <p className="text-xl text-green-100">
            Join thousands of farmers transforming their land with AI
          </p>
        </div>

        {/* Growth Stages */}
        {isLoading && (
          <div className="mb-8">
            <div className="flex justify-between items-center mb-4">
              {stages.map((stage, index) => (
                <div
                  key={index}
                  className="flex flex-col items-center"
                >
                  <div
                    className={`p-3 rounded-full mb-2 transition-all ${
                      progress >= stage.threshold
                        ? "bg-white text-green-700 scale-110"
                        : "bg-white/20 text-white scale-90"
                    }`}
                  >
                    {stage.icon}
                  </div>
                  <span
                    className={`text-sm ${
                      progress >= stage.threshold ? "text-white" : "text-green-200"
                    }`}
                  >
                    {stage.label}
                  </span>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Progress Bar */}
        {isLoading && (
          <div className="mb-8">
            <div className="bg-white/20 rounded-full h-4 overflow-hidden backdrop-blur-sm">
              <div
                className="h-full bg-gradient-to-r from-green-300 to-emerald-400 rounded-full transition-all duration-300"
                style={{ width: `${progress}%` }}
              ></div>
            </div>

            <p className="text-center mt-3 text-white">
              Preparing your farm plan... {progress}%
            </p>
          </div>
        )}

        {/* CTA Button */}
        <div className="text-center">
          <button
            onClick={handleStart}
            disabled={isLoading}
            className="bg-white text-green-700 hover:bg-green-50 px-8 py-4 rounded-lg inline-flex items-center gap-2 shadow-xl transition-all hover:scale-105 disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {isLoading ? (
              <>
                <Sprout className="h-6 w-6 animate-spin" />
                Loading...
              </>
            ) : (
              <>
                Start Your Journey
                <ArrowRight className="h-5 w-5" />
              </>
            )}
          </button>

          {!isLoading && (
            <p className="mt-4 text-green-100">
              No credit card required • Free for small farmers
            </p>
          )}
        </div>

        {/* Success State */}
        {progress === 100 && (
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="bg-white rounded-2xl p-8 shadow-2xl text-center">
              <Flower2 className="h-16 w-16 text-green-600 mx-auto mb-4" />
              <p className="text-2xl text-gray-900">Welcome to SasyaYojana! 🌾</p>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
