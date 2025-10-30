import { Sprout, CloudRain, MapPin, Tractor, TrendingUp, Users, Smartphone, Leaf } from "lucide-react";

export default function FeaturesSection() {
  const features = [
    {
      icon: <Sprout className="h-6 w-6" />,
      title: "Crop Recommendations",
      description: "AI-powered suggestions for the best crops based on your soil and climate.",
      color: "green",
    },
    {
      icon: <CloudRain className="h-6 w-6" />,
      title: "Weather Intelligence",
      description: "Real-time weather forecasts and seasonal predictions for planning.",
      color: "blue",
    },
    {
      icon: <MapPin className="h-6 w-6" />,
      title: "Land Use Planning",
      description: "Optimize your land with sustainable farming and crop rotation.",
      color: "amber",
    },
    {
      icon: <Tractor className="h-6 w-6" />,
      title: "Smart Farming Tools",
      description: "Access modern equipment guides and technology integration.",
      color: "yellow",
    },
  ];

  const benefits = [
    {
      icon: <TrendingUp className="h-5 w-5" />,
      title: "Yield Optimization",
      description: "Maximize harvest with data-driven strategies",
    },
    {
      icon: <Users className="h-5 w-5" />,
      title: "Farmer Community",
      description: "Connect with 10,000+ farmers",
    },
    {
      icon: <Smartphone className="h-5 w-5" />,
      title: "Mobile First",
      description: "Access everywhere, anytime",
    },
    {
      icon: <Leaf className="h-5 w-5" />,
      title: "Eco-Friendly",
      description: "Sustainable farming practices",
    },
  ];

  const colorClasses = {
    green: "from-green-500 to-emerald-600",
    blue: "from-blue-500 to-cyan-600",
    amber: "from-amber-500 to-orange-600",
    yellow: "from-yellow-500 to-amber-600",
  };

  return (
    <section className="py-20 bg-white">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        {/* Header */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 bg-green-100 text-green-800 px-4 py-2 rounded-full mb-4">
            <Sprout className="h-4 w-4" />
            <span className="text-sm">Features</span>
          </div>

          <h2 className="text-3xl md:text-4xl mb-4 text-gray-900">
            Everything for Successful Farming
          </h2>

          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            AI-powered platform guides you through every step of modern farming.
          </p>
        </div>

        {/* Main Features Grid */}
        <div className="grid md:grid-cols-2 gap-6 mb-12">
          {features.map((feature, index) => (
            <div
              key={index}
              className="bg-white border border-gray-200 rounded-2xl p-6 hover:shadow-lg transition-all group"
            >
              <div className={`inline-flex p-3 rounded-xl bg-gradient-to-br ${colorClasses[feature.color]} mb-4`}>
                <div className="text-white">{feature.icon}</div>
              </div>

              <h3 className="text-xl mb-2 text-gray-900">{feature.title}</h3>
              <p className="text-gray-600 mb-4">{feature.description}</p>

              {/* Progress bar */}
              <div className="h-1 bg-gray-100 rounded-full overflow-hidden">
                <div 
                  className={`h-full bg-gradient-to-r ${colorClasses[feature.color]} w-full`}
                  style={{ animation: `slideIn 1.5s ease-out ${index * 0.2}s backwards` }}
                ></div>
              </div>
            </div>
          ))}
        </div>

        {/* Benefits Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {benefits.map((benefit, index) => (
            <div
              key={index}
              className="text-center p-6 bg-green-50 rounded-xl hover:bg-green-100 transition-colors"
            >
              <div className="inline-flex p-3 bg-green-200 rounded-full mb-3">
                <div className="text-green-700">{benefit.icon}</div>
              </div>
              <h4 className="mb-1 text-gray-900">{benefit.title}</h4>
              <p className="text-sm text-gray-600">{benefit.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
