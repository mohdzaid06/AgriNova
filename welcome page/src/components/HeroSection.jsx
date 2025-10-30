import { ArrowRight, Sparkles } from "lucide-react";

export default function HeroSection() {
  return (
    <section className="relative min-h-screen flex items-center overflow-hidden bg-gradient-to-br from-green-50 via-emerald-50 to-teal-50">
      {/* Animated background elements */}
      <div className="absolute inset-0">
        {/* Animated circles */}
        <div className="absolute top-20 right-20 w-64 h-64 bg-green-200/30 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute bottom-20 left-20 w-96 h-96 bg-emerald-200/20 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '1s' }}></div>
        
        {/* Decorative plants */}
        <div className="absolute bottom-0 left-0 right-0 h-48 bg-gradient-to-t from-green-100/50 to-transparent"></div>
      </div>

      {/* Content */}
      <div className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6 py-20">
        <div className="max-w-3xl">
          {/* Badge */}
          <div className="inline-flex items-center gap-2 bg-green-100 text-green-800 px-4 py-2 rounded-full mb-6">
            <Sparkles className="h-4 w-4" />
            <span className="text-sm">AI-Powered Sustainable Farming</span>
          </div>

          {/* Main heading */}
          <h1 className="text-4xl sm:text-5xl md:text-6xl mb-6 text-gray-900">
            <span className="block mb-2">SasyaYojana</span>
            <span className="block bg-gradient-to-r from-green-600 to-emerald-600 bg-clip-text text-transparent">
              Smart Land Use Planning
            </span>
          </h1>

          {/* Subtitle */}
          <p className="text-lg sm:text-xl text-gray-600 mb-8 leading-relaxed">
            Empowering small farmers with AI-powered crop recommendations.
            Get personalized insights for your land, weather predictions, and sustainable farming strategies.
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 mb-12">
            <button className="bg-green-600 hover:bg-green-700 text-white px-8 py-4 rounded-lg flex items-center justify-center gap-2 transition-all hover:shadow-lg">
              Get Started Free
              <ArrowRight className="h-5 w-5" />
            </button>

            <button className="border-2 border-green-600 text-green-700 hover:bg-green-50 px-8 py-4 rounded-lg transition-all">
              Watch Demo
            </button>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-3 gap-6">
            <div className="text-center p-4 bg-white/60 backdrop-blur-sm rounded-lg">
              <div className="text-2xl sm:text-3xl font-semibold text-green-700">10K+</div>
              <div className="text-sm text-gray-600">Farmers</div>
            </div>
            <div className="text-center p-4 bg-white/60 backdrop-blur-sm rounded-lg">
              <div className="text-2xl sm:text-3xl font-semibold text-green-700">95%</div>
              <div className="text-sm text-gray-600">Success</div>
            </div>
            <div className="text-center p-4 bg-white/60 backdrop-blur-sm rounded-lg">
              <div className="text-2xl sm:text-3xl font-semibold text-green-700">50+</div>
              <div className="text-sm text-gray-600">Crops</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
