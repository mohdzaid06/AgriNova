import { motion } from "motion/react";
import { Sprout, Facebook, Twitter, Instagram, Youtube, Mail, Phone, MapPin } from "lucide-react";

export function Footer() {
  const socialLinks = [
    { icon: <Facebook className="h-5 w-5" />, label: "Facebook" },
    { icon: <Twitter className="h-5 w-5" />, label: "Twitter" },
    { icon: <Instagram className="h-5 w-5" />, label: "Instagram" },
    { icon: <Youtube className="h-5 w-5" />, label: "YouTube" },
  ];

  const quickLinks = [
    "About Us",
    "How It Works",
    "Features",
    "Pricing",
    "Success Stories",
    "Blog",
  ];

  const resources = [
    "Help Center",
    "Farmer Community",
    "Video Tutorials",
    "API Documentation",
    "Mobile App",
    "Partner With Us",
  ];

  return (
    <footer className="bg-gradient-to-br from-green-900 via-green-800 to-green-900 text-white relative overflow-hidden">
      {/* Decorative background */}
      <div className="absolute inset-0 opacity-5">
        {[...Array(15)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
            }}
            animate={{
              y: [0, -20, 0],
              opacity: [0.3, 0.6, 0.3],
            }}
            transition={{
              duration: 3 + Math.random() * 2,
              repeat: Infinity,
              delay: Math.random() * 2,
            }}
          >
            <Sprout className="h-12 w-12" />
          </motion.div>
        ))}
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 relative z-10">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 mb-12">
          {/* Brand */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <div className="flex items-center gap-2 mb-4">
              <motion.div
                className="bg-gradient-to-br from-green-400 to-green-600 p-2 rounded-xl"
                whileHover={{ rotate: 360 }}
                transition={{ duration: 0.6 }}
              >
                <Sprout className="h-6 w-6 text-white" />
              </motion.div>
              <div>
                <div className="font-semibold">SasyaYojana</div>
                <div className="text-xs text-green-300">AI Farm Assistant</div>
              </div>
            </div>
            <p className="text-green-200 mb-4">
              Empowering small farmers worldwide with AI-powered sustainable farming
              solutions and land use planning.
            </p>

            {/* Social Links */}
            <div className="flex gap-3">
              {socialLinks.map((social, index) => (
                <motion.a
                  key={index}
                  href="#"
                  whileHover={{ scale: 1.2, rotate: 360 }}
                  whileTap={{ scale: 0.9 }}
                  className="bg-green-700 p-2 rounded-lg hover:bg-green-600 transition-colors"
                  aria-label={social.label}
                >
                  {social.icon}
                </motion.a>
              ))}
            </div>
          </motion.div>

          {/* Quick Links */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
          >
            <h4 className="mb-4">Quick Links</h4>
            <ul className="space-y-2">
              {quickLinks.map((link, index) => (
                <motion.li
                  key={index}
                  whileHover={{ x: 5 }}
                  transition={{ duration: 0.2 }}
                >
                  <a
                    href="#"
                    className="text-green-200 hover:text-white transition-colors flex items-center gap-2"
                  >
                    <span className="w-1 h-1 bg-green-400 rounded-full" />
                    {link}
                  </a>
                </motion.li>
              ))}
            </ul>
          </motion.div>

          {/* Resources */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <h4 className="mb-4">Resources</h4>
            <ul className="space-y-2">
              {resources.map((resource, index) => (
                <motion.li
                  key={index}
                  whileHover={{ x: 5 }}
                  transition={{ duration: 0.2 }}
                >
                  <a
                    href="#"
                    className="text-green-200 hover:text-white transition-colors flex items-center gap-2"
                  >
                    <span className="w-1 h-1 bg-green-400 rounded-full" />
                    {resource}
                  </a>
                </motion.li>
              ))}
            </ul>
          </motion.div>

          {/* Contact */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.3 }}
          >
            <h4 className="mb-4">Contact Us</h4>
            <div className="space-y-3">
              <motion.a
                href="mailto:support@sasyayojana.com"
                whileHover={{ x: 5 }}
                className="flex items-center gap-3 text-green-200 hover:text-white transition-colors"
              >
                <Mail className="h-5 w-5" />
                <span>support@sasyayojana.com</span>
              </motion.a>
              
              <motion.a
                href="tel:+1234567890"
                whileHover={{ x: 5 }}
                className="flex items-center gap-3 text-green-200 hover:text-white transition-colors"
              >
                <Phone className="h-5 w-5" />
                <span>+1 (234) 567-890</span>
              </motion.a>
              
              <motion.div
                whileHover={{ x: 5 }}
                className="flex items-start gap-3 text-green-200"
              >
                <MapPin className="h-5 w-5 flex-shrink-0 mt-1" />
                <span>Agricultural Innovation Hub<br />New Delhi, India</span>
              </motion.div>
            </div>
          </motion.div>
        </div>

        {/* Bottom Bar */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="border-t border-green-700 pt-8"
        >
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-green-200 text-center md:text-left">
              &copy; 2025 SasyaYojana. All rights reserved. Made with ❤️ for farmers.
            </p>
            
            <div className="flex gap-6 text-sm text-green-200">
              <motion.a
                href="#"
                whileHover={{ scale: 1.1 }}
                className="hover:text-white transition-colors"
              >
                Privacy Policy
              </motion.a>
              <motion.a
                href="#"
                whileHover={{ scale: 1.1 }}
                className="hover:text-white transition-colors"
              >
                Terms of Service
              </motion.a>
              <motion.a
                href="#"
                whileHover={{ scale: 1.1 }}
                className="hover:text-white transition-colors"
              >
                Cookie Policy
              </motion.a>
            </div>
          </div>
        </motion.div>
      </div>
    </footer>
  );
}
