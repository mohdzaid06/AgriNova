import { motion } from "motion/react";
import { ImageWithFallback } from "./figma/ImageWithFallback";
import {
  Sprout,
  CloudRain,
  TrendingUp,
  Smartphone,
  Users,
  Leaf,
  Tractor,
  MapPin,
} from "lucide-react";

export function FeaturesSection() {
  const features = [
    {
      icon: <Sprout className="h-8 w-8" />,
      title: "Crop Recommendations",
      description: "AI-powered suggestions for the best crops based on your soil, climate, and market demand.",
      color: "from-green-500 to-green-600",
      image: "https://images.unsplash.com/photo-1689111515057-a26ed5f3a6c5?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx3aGVhdCUyMGdyb3dpbmclMjBwbGFudHN8ZW58MXx8fHwxNzYxMjQ2OTY5fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    },
    {
      icon: <CloudRain className="h-8 w-8" />,
      title: "Weather Intelligence",
      description: "Real-time weather forecasts and seasonal predictions to plan your farming activities.",
      color: "from-blue-500 to-blue-600",
      image: "https://images.unsplash.com/photo-1655903724829-37b3cd3d4ab9?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxncmVlbiUyMHJpY2UlMjBmaWVsZHN8ZW58MXx8fHwxNzYxMjQ2OTY4fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    },
    {
      icon: <MapPin className="h-8 w-8" />,
      title: "Land Use Planning",
      description: "Optimize your land allocation with sustainable farming practices and crop rotation plans.",
      color: "from-amber-500 to-orange-600",
      image: "https://images.unsplash.com/photo-1707721691170-bf913a7a6231?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxmYXJtZXIlMjBhZ3JpY3VsdHVyZSUyMGluZGlhfGVufDF8fHx8MTc2MTI0Njk2OHww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    },
    {
      icon: <Tractor className="h-8 w-8" />,
      title: "Smart Farming Tools",
      description: "Access modern farming equipment guides and technology integration for your farm.",
      color: "from-yellow-500 to-amber-600",
      image: "https://images.unsplash.com/photo-1713952160156-bb59cac789a9?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxkcm9uZSUyMGFncmljdWx0dXJlfGVufDF8fHx8MTc2MTI0Njk2OXww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    },
  ];

  const additionalFeatures = [
    {
      icon: <TrendingUp className="h-6 w-6" />,
      title: "Yield Optimization",
      description: "Maximize your harvest with data-driven farming strategies",
    },
    {
      icon: <Users className="h-6 w-6" />,
      title: "Farmer Community",
      description: "Connect with 10,000+ farmers and share experiences",
    },
    {
      icon: <Smartphone className="h-6 w-6" />,
      title: "Mobile First",
      description: "Access everything from your smartphone, anytime, anywhere",
    },
    {
      icon: <Leaf className="h-6 w-6" />,
      title: "Sustainable Practices",
      description: "Learn eco-friendly methods that protect the environment",
    },
  ];

  return (
    <section className="py-20 bg-gradient-to-b from-white via-green-50/30 to-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="inline-flex items-center gap-2 bg-green-100 text-green-800 px-4 py-2 rounded-full mb-4"
          >
            <Sprout className="h-4 w-4" />
            <span>Features</span>
          </motion.div>

          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-3xl md:text-4xl mb-4 text-foreground"
          >
            Everything You Need for Successful Farming
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="text-xl text-muted-foreground max-w-3xl mx-auto"
          >
            From crop selection to harvest, our AI-powered platform guides you
            through every step of modern farming.
          </motion.p>
        </div>

        {/* Main Features Grid */}
        <div className="grid md:grid-cols-2 gap-8 mb-16">
          {features.map((feature, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              whileHover={{ y: -8 }}
              className="bg-white rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300 group"
            >
              <div className="relative aspect-video overflow-hidden">
                <motion.div
                  whileHover={{ scale: 1.1 }}
                  transition={{ duration: 0.4 }}
                  className="w-full h-full"
                >
                  <ImageWithFallback
                    src={feature.image}
                    alt={feature.title}
                    className="w-full h-full object-cover"
                  />
                </motion.div>
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                
                {/* Floating Icon */}
                <motion.div
                  className={`absolute top-4 right-4 p-3 rounded-xl bg-gradient-to-br ${feature.color} shadow-lg`}
                  whileHover={{ rotate: 360, scale: 1.2 }}
                  transition={{ duration: 0.6 }}
                >
                  <div className="text-white">{feature.icon}</div>
                </motion.div>
              </div>

              <div className="p-6">
                <h3 className="mb-2 text-foreground">{feature.title}</h3>
                <p className="text-muted-foreground">{feature.description}</p>

                {/* Animated progress indicator */}
                <motion.div
                  className="mt-4 h-1 bg-gray-200 rounded-full overflow-hidden"
                  initial={{ width: 0 }}
                  whileInView={{ width: "100%" }}
                  viewport={{ once: true }}
                  transition={{ duration: 1, delay: 0.5 + index * 0.1 }}
                >
                  <motion.div
                    className={`h-full bg-gradient-to-r ${feature.color}`}
                    initial={{ width: "0%" }}
                    whileInView={{ width: "100%" }}
                    viewport={{ once: true }}
                    transition={{ duration: 1.5, delay: 0.7 + index * 0.1 }}
                  />
                </motion.div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Additional Features Grid */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="grid md:grid-cols-2 lg:grid-cols-4 gap-6"
        >
          {additionalFeatures.map((feature, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: index * 0.1 }}
              whileHover={{ scale: 1.05 }}
              className="flex flex-col items-center text-center p-6 bg-white rounded-xl shadow-md hover:shadow-lg transition-all"
            >
              <motion.div
                className="bg-gradient-to-br from-green-100 to-green-200 p-4 rounded-full mb-4"
                whileHover={{ rotate: 360 }}
                transition={{ duration: 0.6 }}
              >
                <div className="text-green-700">{feature.icon}</div>
              </motion.div>
              <h4 className="mb-2 text-foreground">{feature.title}</h4>
              <p className="text-sm text-muted-foreground">{feature.description}</p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
