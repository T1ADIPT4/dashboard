import React from 'react';
import { motion } from 'framer-motion';

// Workaround for framer-motion type issues
const MotionPath = motion.path as any;
const MotionCircle = motion.circle as any;

interface LogoProps {
  className?: string;
  animated?: boolean;
}

export const Logo: React.FC<LogoProps> = ({ className = "w-32 h-32", animated = false }) => {
  const pathVariants = {
    hidden: { pathLength: 0, opacity: 0 },
    visible: {
      pathLength: 1,
      opacity: 1,
      transition: {
        duration: 1.5,
        ease: "easeInOut",
      }
    }
  };

  const dotVariants = {
    hidden: { scale: 0, opacity: 0 },
    visible: (i: number) => ({
      scale: 1,
      opacity: 1,
      transition: {
        delay: 1.2 + (i * 0.1),
        type: "spring",
        stiffness: 300,
        damping: 10
      }
    })
  };

  return (
    <div className={`relative ${className} flex items-center justify-center`}>
      <svg
        viewBox="0 0 100 100"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="w-full h-full drop-shadow-[0_0_15px_rgba(6,182,212,0.5)]"
      >
        <defs>
          <linearGradient id="gradient" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#06b6d4" /> {/* Cyan-500 */}
            <stop offset="100%" stopColor="#8b5cf6" /> {/* Violet-500 */}
          </linearGradient>
        </defs>

        {/* The 'M' Shape constructed like a circuit chain */}
        <MotionPath
          d="M20 85 V30 L50 60 L80 30 V85"
          stroke="url(#gradient)"
          strokeWidth="6"
          strokeLinecap="round"
          strokeLinejoin="round"
          initial={animated ? "hidden" : "visible"}
          animate="visible"
          variants={pathVariants}
        />

        {/* Circuit Nodes/Chain links */}
        <MotionCircle
          cx="20" cy="30" r="4"
          fill="#fff"
          custom={0}
          initial={animated ? "hidden" : "visible"}
          animate="visible"
          variants={dotVariants}
        />
        <MotionCircle
          cx="50" cy="60" r="4"
          fill="#fff"
          custom={1}
          initial={animated ? "hidden" : "visible"}
          animate="visible"
          variants={dotVariants}
        />
        <MotionCircle
          cx="80" cy="30" r="4"
          fill="#fff"
          custom={2}
          initial={animated ? "hidden" : "visible"}
          animate="visible"
          variants={dotVariants}
        />
        
        {/* Decorative Circuit Lines */}
        <MotionPath
          d="M20 30 L20 15 M80 30 L80 15 M50 60 L50 75"
          stroke="rgba(255,255,255,0.3)"
          strokeWidth="2"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.5, duration: 0.5 }}
        />
      </svg>
    </div>
  );
};