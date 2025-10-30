import { CheckCircle, Smartphone, Cloud, Users, BookOpen } from "lucide-react";

export default function CallToActionSection() {
  const benefits = [
    {
      icon: <Smartphone className="h-5 w-5" />,
      text: "Mobile app for iOS and Android",
    },
    {
      icon: <Cloud className="h-5 w-5" />,
      text: "Real-time weather and market data",
    },
    {
      icon: <Users className="h-5 w-5" />,
      text: "Community support from 10,000+ farmers",
    },
    {
      icon: <BookOpen className="h-5 w-5" />,
      text: "Free educational resources",
    },
  ];

  const stats = [
    { value: "10,000+", label: "Active Farmers" },
    { value: "95%", label: "Success Rate" },
    { value: "50+", label: "Crop Types" },
    { value: "24/7", label: "AI Support" },
  ];

  return (
    <section className="py-20 bg-gradient-to-br from-amber-50 via-yellow-50 to-orange-50">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        {/* Header */}
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl mb-4 text-gray-900">
            Why Farmers Trust SasyaYojana
          </h2>

          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Join the growing community of farmers increasing yields with AI technology.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-8 items-start">
          {/* Benefits List */}
          <div className="space-y-4">
            {benefits.map((benefit, index) => (
              <div
                key={index}
                className="flex items-center gap-4 p-4 bg-white rounded-xl shadow-sm hover:shadow-md transition-shadow"
              >
                <div className="bg-green-100 p-3 rounded-lg flex-shrink-0">
                  <div className="text-green-700">{benefit.icon}</div>
                </div>
                <span className="text-gray-700">{benefit.text}</span>
              </div>
            ))}
          </div>

          {/* Stats Card */}
          <div className="bg-white p-8 rounded-2xl shadow-lg">
            {/* Stats Grid */}
            <div className="grid grid-cols-2 gap-4 mb-8">
              {stats.map((stat, index) => (
                <div
                  key={index}
                  className="text-center p-4 bg-green-50 rounded-xl"
                >
                  <div className="text-2xl font-semibold text-green-700 mb-1">
                    {stat.value}
                  </div>
                  <div className="text-sm text-gray-600">{stat.label}</div>
                </div>
              ))}
            </div>

            {/* Key Points */}
            <div className="space-y-4">
              <div className="flex items-start gap-3">
                <CheckCircle className="h-6 w-6 text-green-600 flex-shrink-0 mt-0.5" />
                <div>
                  <h4 className="text-gray-900 mb-1">Proven Results</h4>
                  <p className="text-sm text-gray-600">
                    Average 30% increase in crop yields
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <CheckCircle className="h-6 w-6 text-green-600 flex-shrink-0 mt-0.5" />
                <div>
                  <h4 className="text-gray-900 mb-1">Easy to Use</h4>
                  <p className="text-sm text-gray-600">
                    Simple interface in your local language
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <CheckCircle className="h-6 w-6 text-green-600 flex-shrink-0 mt-0.5" />
                <div>
                  <h4 className="text-gray-900 mb-1">Always Free</h4>
                  <p className="text-sm text-gray-600">
                    Core features free forever for small farmers
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
