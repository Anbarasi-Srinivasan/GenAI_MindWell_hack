"use client";

import { motion } from "framer-motion";
import { MessageCircle, Shield, Users, Brain, Sparkles } from "lucide-react";
import { useEffect, useState } from "react";

interface HomePageProps {
  onNavigate: (page: "home" | "chat" | "resources") => void;
}

const HomePage = ({ onNavigate }: HomePageProps) => {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    setIsVisible(true);
  }, []);

  return (
    <div className="relative">
      {/* Hero Section */}
      <section className="flex flex-col items-center justify-center min-h-[calc(100vh-120px)] px-6 text-center">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: isVisible ? 1 : 0, y: isVisible ? 0 : 50 }}
          transition={{ duration: 1, delay: 0.3 }}
          className="max-w-4xl mx-auto"
        >
          <motion.div
            animate={{ rotate: [0, 360] }}
            transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
            className="inline-block mb-6"
          >
            <Sparkles className="w-16 h-16 text-purple-400 mx-auto" />
          </motion.div>
          
          <h1 className="text-5xl md:text-7xl font-bold mb-6 bg-gradient-to-r from-purple-400 via-purple-600 to-purple-800 bg-clip-text text-transparent">
            Your Mental Wellness
            <br />
            <span className="text-white">Journey Starts Here</span>
          </h1>
          
          <p className="text-xl md:text-2xl text-purple-200 mb-8 leading-relaxed">
            A safe, confidential, and empathetic AI companion designed specifically for Indian youth.
            Break the stigma, find support, and prioritize your mental well-being.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => onNavigate("chat")}
              className="cursor-magnetic bg-gradient-to-r from-purple-600 to-purple-800 hover:from-purple-700 hover:to-purple-900 text-white px-8 py-4 rounded-full text-lg font-semibold transition-all duration-300 shadow-lg hover:shadow-purple-500/25"
            >
              Start Your Journey
            </motion.button>
            
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => onNavigate("resources")}
              className="cursor-magnetic border-2 border-purple-500 text-purple-300 hover:bg-purple-500 hover:text-white px-8 py-4 rounded-full text-lg font-semibold transition-all duration-300"
            >
              Explore Resources
            </motion.button>
          </div>
        </motion.div>
      </section>

      {/* Features Preview */}
      <section className="py-20 px-6">
        <div className="max-w-6xl mx-auto">
          <motion.h2
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-4xl md:text-5xl font-bold text-center mb-16 bg-gradient-to-r from-purple-400 to-white bg-clip-text text-transparent"
          >
            Why Choose MindWell?
          </motion.h2>
          
          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                icon: Shield,
                title: "100% Confidential",
                description: "Your conversations are private and secure. No judgment, no records, just support."
              },
              {
                icon: Brain,
                title: "AI-Powered Empathy",
                description: "Advanced AI trained to understand and respond to mental health concerns with compassion."
              },
              {
                icon: Users,
                title: "Cultural Sensitivity",
                description: "Designed specifically for Indian youth, understanding cultural contexts and social pressures."
              }
            ].map((feature, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.2 }}
                whileHover={{ y: -10 }}
                className="bg-gradient-to-br from-purple-900/50 to-black/50 backdrop-blur-sm p-8 rounded-2xl border border-purple-500/20 hover:border-purple-400/40 transition-all duration-300"
              >
                <feature.icon className="w-12 h-12 text-purple-400 mb-4" />
                <h3 className="text-2xl font-bold mb-4 text-white">{feature.title}</h3>
                <p className="text-purple-200 leading-relaxed">{feature.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Statistics Section */}
      <section className="py-20 px-6">
        <div className="max-w-6xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl md:text-5xl font-bold mb-6 text-white">
              You&apos;re Not Alone
            </h2>
            <p className="text-xl text-purple-200 max-w-3xl mx-auto">
              Mental health challenges are more common than you think. Here&apos;s what research tells us about Indian youth.
            </p>
          </motion.div>
          
          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                stat: "1 in 7",
                description: "Indian youth experience mental health disorders",
                source: "WHO, 2022"
              },
              {
                stat: "70%",
                description: "Don't seek help due to stigma and lack of awareness",
                source: "NIMHANS Study"
              },
              {
                stat: "24/7",
                description: "Our AI companion is available whenever you need support",
                source: "Always Here"
              }
            ].map((item, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="text-center bg-gradient-to-br from-purple-900/30 to-black/30 backdrop-blur-sm p-8 rounded-2xl border border-purple-500/20"
              >
                <div className="text-5xl md:text-6xl font-bold text-purple-400 mb-4">
                  {item.stat}
                </div>
                <p className="text-lg text-white mb-2">{item.description}</p>
                <p className="text-sm text-purple-300">{item.source}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Call to Action */}
      <section className="py-20 px-6 text-center">
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8 }}
          className="max-w-4xl mx-auto bg-gradient-to-r from-purple-900/30 to-black/30 backdrop-blur-sm p-12 rounded-3xl border border-purple-500/20"
        >
          <MessageCircle className="w-16 h-16 text-purple-400 mx-auto mb-6" />
          <h2 className="text-4xl md:text-5xl font-bold mb-6 text-white">
            Ready to Talk?
          </h2>
          <p className="text-xl text-purple-200 mb-8">
            Take the first step towards better mental health. Our AI companion is here to listen, understand, and support you.
          </p>
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => onNavigate("chat")}
            className="cursor-magnetic bg-gradient-to-r from-purple-600 to-purple-800 hover:from-purple-700 hover:to-purple-900 text-white px-10 py-5 rounded-full text-xl font-semibold transition-all duration-300 shadow-lg hover:shadow-purple-500/25"
          >
            Start Chatting Now
          </motion.button>
        </motion.div>
      </section>
    </div>
  );
};

export default HomePage;