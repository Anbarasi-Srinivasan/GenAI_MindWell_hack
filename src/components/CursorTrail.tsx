"use client";

import { useEffect, useState, useCallback, useMemo } from "react";
import { motion } from "framer-motion";

interface CursorPosition {
  x: number;
  y: number;
}

const CursorTrail = () => {
  const [mousePosition, setMousePosition] = useState<CursorPosition>({ x: 0, y: 0 });
  const [cursorVariant, setCursorVariant] = useState("default");
  const [isClicking, setIsClicking] = useState(false);
  const [isInModal, setIsInModal] = useState(false);

  // Generate deterministic glitter positions for performance
  const glitterParticles = useMemo(() => {
    return Array.from({ length: 8 }, (_, i) => {
      const angle = (i * 45) * (Math.PI / 180); // 45 degrees apart
      const radius = 25 + (i % 2) * 10; // Alternating distances
      return {
        id: i,
        angle,
        radius,
        offsetX: Math.cos(angle) * radius,
        offsetY: Math.sin(angle) * radius,
        delay: i * 0.1,
        size: 2 + (i % 3), // Varying sizes
        color: i % 3 === 0 ? 'bg-yellow-300' : i % 3 === 1 ? 'bg-pink-300' : 'bg-purple-300'
      };
    });
  }, []);

  const updateMousePosition = useCallback((e: MouseEvent) => {
    setMousePosition({
      x: e.clientX,
      y: e.clientY,
    });
  }, []);

  useEffect(() => {
    const mouseDown = () => setIsClicking(true);
    const mouseUp = () => setIsClicking(false);

    const mouseEnterButton = () => setCursorVariant("button");
    const mouseEnterInput = () => setCursorVariant("input");
    const mouseEnterLink = () => setCursorVariant("link");
    const mouseLeave = () => setCursorVariant("default");
    
    const checkModalArea = (e: MouseEvent) => {
      // Check if cursor is in modal area (center region)
      const centerX = window.innerWidth / 2;
      const centerY = window.innerHeight / 2;
      const distanceFromCenter = Math.sqrt(
        Math.pow(e.clientX - centerX, 2) + Math.pow(e.clientY - centerY, 2)
      );
      setIsInModal(distanceFromCenter < 300); // Within 300px of center
    };

    // Optimized mouse move handler
    const handleMouseMove = (e: MouseEvent) => {
      updateMousePosition(e);
      checkModalArea(e);
    };

    // Use passive listeners for better performance
    window.addEventListener("mousemove", handleMouseMove, { passive: true });
    window.addEventListener("mousedown", mouseDown, { passive: true });
    window.addEventListener("mouseup", mouseUp, { passive: true });
    
    // Add event listeners for different interactive elements
    const buttons = document.querySelectorAll("button");
    const inputs = document.querySelectorAll("input, textarea");
    const links = document.querySelectorAll("a");
    
    buttons.forEach(el => {
      el.addEventListener("mouseenter", mouseEnterButton, { passive: true });
      el.addEventListener("mouseleave", mouseLeave, { passive: true });
    });
    
    inputs.forEach(el => {
      el.addEventListener("mouseenter", mouseEnterInput, { passive: true });
      el.addEventListener("mouseleave", mouseLeave, { passive: true });
    });
    
    links.forEach(el => {
      el.addEventListener("mouseenter", mouseEnterLink, { passive: true });
      el.addEventListener("mouseleave", mouseLeave, { passive: true });
    });

    return () => {
      window.removeEventListener("mousemove", handleMouseMove);
      window.removeEventListener("mousedown", mouseDown);
      window.removeEventListener("mouseup", mouseUp);
      
      buttons.forEach(el => {
        el.removeEventListener("mouseenter", mouseEnterButton);
        el.removeEventListener("mouseleave", mouseLeave);
      });
      
      inputs.forEach(el => {
        el.removeEventListener("mouseenter", mouseEnterInput);
        el.removeEventListener("mouseleave", mouseLeave);
      });
      
      links.forEach(el => {
        el.removeEventListener("mouseenter", mouseEnterLink);
        el.removeEventListener("mouseleave", mouseLeave);
      });
    };
  }, [updateMousePosition]);

  const variants = {
    default: {
      x: mousePosition.x - 15,
      y: mousePosition.y - 15,
      scale: isClicking ? 0.8 : 1,
    },
    button: {
      x: mousePosition.x - 20,
      y: mousePosition.y - 20,
      scale: isClicking ? 1.5 : 1.8,
    },
    input: {
      x: mousePosition.x - 12,
      y: mousePosition.y - 12,
      scale: isClicking ? 1.1 : 1.3,
    },
    link: {
      x: mousePosition.x - 18,
      y: mousePosition.y - 18,
      scale: isClicking ? 1.3 : 1.6,
    },
  };

  return (
    <>
      {/* Simplified attractive cursor */}
      <motion.div
        className="fixed pointer-events-none z-[9999]"
        variants={variants}
        animate={cursorVariant}
        transition={{
          type: "spring",
          stiffness: 800,
          damping: 25,
          mass: 0.5,
        }}
      >
        {/* Main cursor body */}
        <motion.div 
          className="w-8 h-8 rounded-full border-2 border-purple-400"
          style={{
            background: 'radial-gradient(circle, rgba(255, 255, 255, 0.9) 0%, rgba(168, 85, 247, 0.8) 70%, rgba(147, 51, 234, 0.9) 100%)',
            boxShadow: '0 0 20px rgba(168, 85, 247, 0.6), 0 0 40px rgba(192, 132, 252, 0.4)',
          }}
          animate={{
            rotate: [0, 360],
            boxShadow: [
              '0 0 20px rgba(168, 85, 247, 0.6), 0 0 40px rgba(192, 132, 252, 0.4)',
              '0 0 30px rgba(192, 132, 252, 0.8), 0 0 60px rgba(168, 85, 247, 0.6)',
              '0 0 20px rgba(168, 85, 247, 0.6), 0 0 40px rgba(192, 132, 252, 0.4)',
            ],
          }}
          transition={{
            rotate: {
              duration: 3,
              repeat: Infinity,
              ease: "linear",
            },
            boxShadow: {
              duration: 2,
              repeat: Infinity,
              ease: "easeInOut",
            },
          }}
        />
        
        {/* Center dot */}
        <motion.div 
          className="absolute w-3 h-3 rounded-full bg-white"
          style={{
            left: '10px',
            top: '10px',
            boxShadow: '0 0 10px rgba(168, 85, 247, 0.8)',
          }}
          animate={{
            scale: isClicking ? [1, 0.5, 1] : [1, 1.2, 1],
          }}
          transition={{
            duration: 0.6,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        />
        
        {/* Dynamic cursor icon */}
        <motion.div 
          className="absolute text-xs"
          style={{
            left: '11px',
            top: '11px',
          }}
        >
          {cursorVariant === 'button' && '✨'}
          {cursorVariant === 'input' && '✏️'}
          {cursorVariant === 'link' && '🔗'}
          {cursorVariant === 'default' && '💜'}
        </motion.div>
        
        {/* Animated Glitter Particles - Reduced in modal areas */}
        {glitterParticles.slice(0, isInModal ? 4 : 8).map((particle) => (
          <motion.div
            key={particle.id}
            className={`absolute rounded-full ${particle.color}`}
            style={{
              width: `${particle.size}px`,
              height: `${particle.size}px`,
              left: '16px',
              top: '16px',
            }}
            animate={{
              x: [
                particle.offsetX * (isInModal ? 0.5 : 0.8),
                particle.offsetX * (isInModal ? 0.8 : 1.2),
                particle.offsetX * (isInModal ? 0.5 : 0.8)
              ],
              y: [
                particle.offsetY * (isInModal ? 0.5 : 0.8),
                particle.offsetY * (isInModal ? 0.8 : 1.2),
                particle.offsetY * (isInModal ? 0.5 : 0.8)
              ],
              scale: [0, 1, 0.8, 0],
              opacity: [0, 1, 0.8, 0],
              rotate: [0, 180, 360],
            }}
            transition={{
              duration: isInModal ? 1 : (2 + particle.delay),
              repeat: Infinity,
              ease: "linear",
              delay: particle.delay,
            }}
          />
        ))}
        
        {/* Extra sparkle effects on click */}
        {isClicking && glitterParticles.slice(0, 4).map((particle) => (
          <motion.div
            key={`click-${particle.id}`}
            className="absolute w-1 h-1 bg-white rounded-full"
            style={{
              left: '15px',
              top: '15px',
              boxShadow: '0 0 6px rgba(255, 255, 255, 0.8)',
            }}
            initial={{
              x: 0,
              y: 0,
              scale: 0,
              opacity: 1,
            }}
            animate={{
              x: particle.offsetX * 1.5,
              y: particle.offsetY * 1.5,
              scale: [0, 1.5, 0],
              opacity: [1, 0.8, 0],
            }}
            transition={{
              duration: 0.6,
              ease: "easeOut",
            }}
          />
        ))}
        
        {/* Orbiting glitter on hover */}
        {(cursorVariant === 'button' || cursorVariant === 'link') && (
          <motion.div
            className="absolute w-2 h-2 bg-yellow-400 rounded-full"
            style={{
              left: '14px',
              top: '14px',
              boxShadow: '0 0 8px rgba(251, 191, 36, 0.8)',
            }}
            animate={{
              rotate: [0, 360],
              x: [20, 0, -20, 0, 20],
              y: [0, 20, 0, -20, 0],
              scale: [1, 1.5, 1],
              opacity: [0.7, 1, 0.7],
            }}
            transition={{
              duration: 2,
              repeat: Infinity,
              ease: "linear",
            }}
          />
        )}
      </motion.div>
      
      {/* Enhanced trailing dots with glitter */}
      {[...Array(3)].map((_, i) => (
        <motion.div
          key={i}
          className="fixed pointer-events-none z-[9998]"
          animate={{
            x: mousePosition.x - 4,
            y: mousePosition.y - 4,
          }}
          transition={{
            type: "spring",
            stiffness: 400 - i * 100,
            damping: 20,
            mass: 0.3,
          }}
        >
          <motion.div 
            className="w-2 h-2 rounded-full bg-purple-500 relative"
            style={{ 
              opacity: 0.6 - i * 0.2,
              boxShadow: '0 0 8px rgba(168, 85, 247, 0.5)',
            }}
            animate={{
              scale: [1, 1.2, 1],
            }}
            transition={{
              duration: 1.5,
              repeat: Infinity,
              ease: "easeInOut",
              delay: i * 0.2,
            }}
          >
            {/* Mini glitter for trailing dots */}
            <motion.div
              className="absolute w-1 h-1 bg-pink-300 rounded-full"
              style={{
                left: '-2px',
                top: '-2px',
              }}
              animate={{
                scale: [0, 1, 0],
                rotate: [0, 180],
                opacity: [0, 1, 0],
              }}
              transition={{
                duration: 1,
                repeat: Infinity,
                ease: "easeInOut",
                delay: i * 0.3,
              }}
            />
          </motion.div>
        </motion.div>
      ))}
      
      {/* Enhanced click ripple effect with glitter burst */}
      {isClicking && (
        <>
          <motion.div
            className="fixed pointer-events-none z-[9996] border border-purple-400 rounded-full"
            style={{
              x: mousePosition.x - 20,
              y: mousePosition.y - 20,
            }}
            initial={{ width: 0, height: 0, opacity: 0.8 }}
            animate={{ 
              width: 60, 
              height: 60, 
              opacity: 0,
              x: mousePosition.x - 30,
              y: mousePosition.y - 30,
            }}
            transition={{
              duration: 0.4,
              ease: "easeOut",
            }}
          />
          
          {/* Glitter burst on click */}
          {[...Array(12)].map((_, i) => {
            const angle = (i * 30) * (Math.PI / 180);
            const distance = 40 + Math.random() * 20;
            return (
              <motion.div
                key={`burst-${i}`}
                className={`fixed pointer-events-none z-[9995] w-1 h-1 rounded-full ${
                  i % 3 === 0 ? 'bg-yellow-400' : i % 3 === 1 ? 'bg-pink-400' : 'bg-purple-400'
                }`}
                style={{
                  x: mousePosition.x,
                  y: mousePosition.y,
                  boxShadow: '0 0 6px currentColor',
                }}
                initial={{
                  scale: 0,
                  opacity: 1,
                }}
                animate={{
                  x: mousePosition.x + Math.cos(angle) * distance,
                  y: mousePosition.y + Math.sin(angle) * distance,
                  scale: [0, 1.5, 0],
                  opacity: [1, 0.8, 0],
                  rotate: [0, 360],
                }}
                transition={{
                  duration: 0.8,
                  ease: "easeOut",
                }}
              />
            );
          })}
        </>
      )}
    </>
  );
};

export default CursorTrail;