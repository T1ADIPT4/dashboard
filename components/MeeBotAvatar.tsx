import React from 'react';
import { motion } from 'framer-motion';

// Workaround for framer-motion type issues
const MotionPath = motion.path as any;
const MotionCircle = motion.circle as any;
const MotionRect = motion.rect as any;
const MotionEllipse = motion.ellipse as any;

export const MeeBotAvatar: React.FC<{ className?: string }> = ({ className = "w-32 h-32" }) => {
  return (
    <div className={`relative ${className} flex items-center justify-center`}>
      <svg viewBox="0 0 200 200" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full h-full drop-shadow-2xl">
        {/* Antenna */}
        <MotionPath 
          d="M100 50 V30" 
          stroke="#cbd5e1" 
          strokeWidth="4" 
          strokeLinecap="round"
          initial={{ pathLength: 0 }}
          animate={{ pathLength: 1 }}
          transition={{ duration: 0.5 }}
        />
        <MotionCircle 
          cx="100" cy="25" r="5" 
          fill="#ef4444"
          animate={{ opacity: [1, 0.5, 1] }}
          transition={{ duration: 1.5, repeat: Infinity }}
        />

        {/* Head */}
        <MotionRect
          x="40" y="50" width="120" height="90" rx="30"
          fill="url(#headGradient)"
          stroke="#3b82f6"
          strokeWidth="3"
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ type: "spring", stiffness: 200, damping: 15 }}
        />

        {/* Screen/Face Area */}
        <MotionRect
          x="55" y="65" width="90" height="60" rx="20"
          fill="#0f172a"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.3 }}
        />

        {/* Eyes */}
        <g transform="translate(0, 0)">
            <MotionEllipse 
              cx="80" cy="90" rx="12" ry="15" 
              fill="#06b6d4" 
              animate={{ scaleY: [1, 0.1, 1] }}
              transition={{ delay: 2, duration: 0.4, repeat: Infinity, repeatDelay: 3 }}
            />
            <MotionEllipse 
              cx="80" cy="85" rx="4" ry="5" 
              fill="white" 
              opacity="0.8"
            />
            
            <MotionEllipse 
              cx="120" cy="90" rx="12" ry="15" 
              fill="#06b6d4"
              animate={{ scaleY: [1, 0.1, 1] }}
              transition={{ delay: 2, duration: 0.4, repeat: Infinity, repeatDelay: 3 }}
            />
            <MotionEllipse 
              cx="120" cy="85" rx="4" ry="5" 
              fill="white" 
              opacity="0.8"
            />
        </g>

        {/* Mouth/Smile - A digital line */}
        <MotionPath
          d="M90 105 Q100 110 110 105"
          stroke="#06b6d4"
          strokeWidth="3"
          strokeLinecap="round"
          initial={{ pathLength: 0 }}
          animate={{ pathLength: 1 }}
          transition={{ delay: 0.8, duration: 0.5 }}
        />

        {/* Ears/Headphones */}
        <MotionPath
          d="M35 80 C25 80 25 110 35 110"
          stroke="#3b82f6"
          strokeWidth="6"
          strokeLinecap="round"
          fill="#1e293b"
        />
        <MotionPath
          d="M165 80 C175 80 175 110 165 110"
          stroke="#3b82f6"
          strokeWidth="6"
          strokeLinecap="round"
          fill="#1e293b"
        />

        <defs>
          <linearGradient id="headGradient" x1="40" y1="50" x2="160" y2="140" gradientUnits="userSpaceOnUse">
            <stop stopColor="#e2e8f0" />
            <stop offset="1" stopColor="#94a3b8" />
          </linearGradient>
        </defs>
      </svg>
    </div>
  );
};