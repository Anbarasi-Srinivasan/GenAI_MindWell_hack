"use client";

import { useState, useMemo } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Home, MessageCircle, BookOpen, Heart, Menu, X } from "lucide-react";
import HomePage from "@/components/HomePage";
import ChatInterface from "@/components/ChatInterface";
import ResourcesSection from "@/components/ResourcesSection";
import CursorTrail from "@/components/CursorTrail";

type Page = "home" | "chat" | "resources";

interface NavigationItem {
  id: Page;
  name: string;
  icon: React.ComponentType<{ className?: string }>;
  description: string;
}

const Layout = () => {
  const [currentPage, setCurrentPage] = useState<Page>("home");
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  // Generate deterministic animation values to prevent hydration errors
  const floatingElements = useMemo(() => {
    return Array.from({ length: 30 }, (_, i) => {
      // Use index-based seed for consistent values
      const seed = i * 0.31459;
      return {
        id: i,
        width: (Math.sin(seed) * 20 + 35),
        height: (Math.cos(seed) * 20 + 35),
        left: ((Math.sin(seed * 2) + 1) * 50),
        top: ((Math.cos(seed * 3) + 1) * 50),
        xRange: Math.sin(seed * 4) * 75,
        yRange: Math.cos(seed * 5) * 75,
        duration: Math.abs(Math.sin(seed * 6)) * 4 + 6,
        delay: Math.abs(Math.cos(seed * 7)) * 2,
        scale: Math.abs(Math.sin(seed * 8)) * 0.3 + 0.8
      };
    });
  }, []);

  const orbs = useMemo(() => {
    return Array.from({ length: 6 }, (_, i) => {
      const seed = i * 0.57721;
      return {
        id: i,
        width: Math.abs(Math.sin(seed)) * 150 + 150,
        height: Math.abs(Math.cos(seed)) * 150 + 150,
        left: ((Math.sin(seed * 2) + 1) * 50),
        top: ((Math.cos(seed * 3) + 1) * 50),
        r: Math.floor(Math.abs(Math.sin(seed * 4)) * 100 + 100),
        g: Math.floor(Math.abs(Math.cos(seed * 5)) * 100 + 50),
        b: Math.floor(Math.abs(Math.sin(seed * 6)) * 100 + 200),
        opacity: Math.floor(Math.abs(Math.cos(seed * 7)) * 2 + 1),
        xRange: Math.sin(seed * 8) * 100,
        yRange: Math.cos(seed * 9) * 100,
        duration: Math.abs(Math.sin(seed * 10)) * 6 + 8,
        delay: Math.abs(Math.cos(seed * 11)) * 5,
        scale: Math.abs(Math.sin(seed * 12)) * 0.5 + 1.1
      };
    });
  }, []);

  const lines = useMemo(() => {
    return Array.from({ length: 8 }, (_, i) => {
      const seed = i * 0.69314;
      return {
        id: i,
        width: Math.abs(Math.sin(seed)) * 300 + 300,
        left: ((Math.sin(seed * 2) + 1) * 50),
        top: ((Math.cos(seed * 3) + 1) * 50),
        rotation: Math.sin(seed * 4) * 360,
        xRange: Math.cos(seed * 5) * 150,
        duration: Math.abs(Math.sin(seed * 6)) * 4 + 5,
        delay: Math.abs(Math.cos(seed * 7)) * 4
      };
    });
  }, []);

  const navigationItems: NavigationItem[] = [
    {
      id: "home",
      name: "Home",
      icon: Home,
      description: "Welcome to MindWell"
    },
    {
      id: "chat",
      name: "Chat",
      icon: MessageCircle,
      description: "Talk to our AI companion"
    },
    {
      id: "resources",
      name: "Resources",
      icon: BookOpen,
      description: "Mental wellness resources"
    }
  ];

  const renderPage = () => {
    switch (currentPage) {
      case "home":
        return <HomePage onNavigate={setCurrentPage} />;
      case "chat":
        return <ChatInterface />;
      case "resources":
        return <ResourcesSection />;
      default:
        return <HomePage onNavigate={setCurrentPage} />;
    }
  };

  return (
    <div className="min-h-screen text-white relative overflow-hidden">
      {/* Custom Cursor Trail */}
      <CursorTrail />
      
      {/* Massive Animated Background */}
      <div className="massive-background" />
      
      {/* Additional Floating Elements */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none z-0">
        {floatingElements.map((element) => (
          <motion.div
            key={element.id}
            className="floating-element"
            style={{
              width: `${element.width}px`,
              height: `${element.height}px`,
              left: `${element.left}%`,
              top: `${element.top}%`,
            }}
            animate={{
              x: [0, element.xRange, 0],
              y: [0, element.yRange, 0],
              rotate: [0, 360],
              scale: [1, element.scale, 1],
            }}
            transition={{
              duration: element.duration,
              repeat: Infinity,
              ease: "easeInOut",
              delay: element.delay,
            }}
          />
        ))}
        
        {/* Large Moving Orbs - Faster */}
        {orbs.map((orb) => (
          <motion.div
            key={`orb-${orb.id}`}
            className="absolute rounded-full blur-2xl"
            style={{
              width: `${orb.width}px`,
              height: `${orb.height}px`,
              background: `radial-gradient(circle, rgba(${orb.r}, ${orb.g}, ${orb.b}, 0.${orb.opacity}) 0%, transparent 60%)`,
              left: `${orb.left}%`,
              top: `${orb.top}%`,
            }}
            animate={{
              x: [0, orb.xRange, 0],
              y: [0, orb.yRange, 0],
              scale: [1, orb.scale, 1],
            }}
            transition={{
              duration: orb.duration,
              repeat: Infinity,
              ease: "easeInOut",
              delay: orb.delay,
            }}
          />
        ))}
        
        {/* Animated Lines - Faster */}
        {lines.map((line) => (
          <motion.div
            key={`line-${line.id}`}
            className="absolute bg-gradient-to-r from-transparent via-purple-500 to-transparent opacity-30"
            style={{
              width: `${line.width}px`,
              height: '1px',
              left: `${line.left}%`,
              top: `${line.top}%`,
              transform: `rotate(${line.rotation}deg)`,
            }}
            animate={{
              x: [0, line.xRange],
              opacity: [0.1, 0.5, 0.1],
              scaleX: [1, 1.5, 1],
            }}
            transition={{
              duration: line.duration,
              repeat: Infinity,
              ease: "easeInOut",
              delay: line.delay,
            }}
          />
        ))}
      </div>

      {/* Navigation */}
      <nav className="relative z-50 flex items-center justify-between p-6 md:p-8 backdrop-blur-md bg-black/20 border-b border-purple-500/30">
        {/* Logo */}
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
          className="flex items-center space-x-2 cursor-pointer"
          whileHover={{ scale: 1.05 }}
        >
          <Heart className="w-8 h-8 text-purple-400" />
          <span className="text-2xl font-bold bg-gradient-to-r from-purple-400 to-purple-600 bg-clip-text text-transparent">
            MindWell
          </span>
        </motion.div>

        {/* Desktop Navigation */}
        <div className="hidden md:flex items-center space-x-6">
          {navigationItems.map((item) => (
            <motion.button
              key={item.id}
              whileHover={{ scale: 1.05, y: -2 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => setCurrentPage(item.id)}
              className={`cursor-magnetic flex items-center space-x-2 px-4 py-2 rounded-full transition-all backdrop-blur-sm border ${
                currentPage === item.id
                  ? "bg-gradient-to-r from-purple-600 to-purple-800 text-white shadow-lg shadow-purple-500/25 border-purple-400"
                  : "text-purple-300 hover:text-white hover:bg-purple-900/30 border-purple-500/20 hover:border-purple-400/40"
              }`}
            >
              <item.icon className="w-4 h-4" />
              <span>{item.name}</span>
            </motion.button>
          ))}
        </div>

        {/* Mobile Menu Button */}
        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          className="cursor-magnetic md:hidden w-12 h-12 bg-gradient-to-r from-purple-600 to-purple-800 rounded-full flex items-center justify-center shadow-lg border border-purple-400/50 backdrop-blur-sm"
        >
          {isMobileMenuOpen ? (
            <X className="w-5 h-5 text-white" />
          ) : (
            <Menu className="w-5 h-5 text-white" />
          )}
        </motion.button>
      </nav>

      {/* Mobile Navigation Menu */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, x: "100%" }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: "100%" }}
            className="fixed top-0 right-0 w-80 h-full bg-gradient-to-b from-purple-900/95 to-black/95 backdrop-blur-xl z-40 p-6 md:hidden border-l border-purple-500/30"
          >
            <div className="mt-20 space-y-4">
              {navigationItems.map((item) => (
                <motion.button
                  key={item.id}
                  initial={{ opacity: 0, x: 50 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.1 }}
                  whileHover={{ scale: 1.02, x: 5 }}
                  onClick={() => {
                    setCurrentPage(item.id);
                    setIsMobileMenuOpen(false);
                  }}
                  className={`cursor-magnetic w-full flex items-center space-x-3 p-4 rounded-xl transition-all border ${
                    currentPage === item.id
                      ? "bg-gradient-to-r from-purple-600 to-purple-800 text-white border-purple-400 shadow-lg"
                      : "text-purple-300 hover:text-white hover:bg-purple-800/40 border-purple-500/20 hover:border-purple-400/40"
                  }`}
                >
                  <item.icon className="w-6 h-6" />
                  <div className="text-left">
                    <div className="font-semibold">{item.name}</div>
                    <div className="text-sm opacity-80">{item.description}</div>
                  </div>
                </motion.button>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Page Content */}
      <main className="relative z-10">
        <AnimatePresence mode="wait">
          <motion.div
            key={currentPage}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.5 }}
          >
            {renderPage()}
          </motion.div>
        </AnimatePresence>
      </main>

      {/* Floating Action Button for Quick Chat */}
      {currentPage !== "chat" && (
        <motion.button
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          whileHover={{ scale: 1.1, rotate: 5 }}
          whileTap={{ scale: 0.9 }}
          onClick={() => setCurrentPage("chat")}
          className="cursor-magnetic fixed bottom-6 right-6 w-16 h-16 bg-gradient-to-r from-purple-600 to-purple-800 rounded-full flex items-center justify-center shadow-xl hover:shadow-purple-500/50 transition-all z-40 border-2 border-purple-400/50 backdrop-blur-sm"
        >
          <MessageCircle className="w-6 h-6 text-white" />
          <motion.div
            className="absolute inset-0 rounded-full bg-gradient-to-r from-purple-400 to-purple-600 opacity-0"
            whileHover={{ opacity: 0.3 }}
            transition={{ duration: 0.3 }}
          />
        </motion.button>
      )}
    </div>
  );
};

export default Layout;