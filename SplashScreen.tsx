import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { Logo } from './Logo';
import { Language } from './types';
import { getTranslation } from './utils/translations';

// Workaround for framer-motion type issues
const MotionDiv = motion.div as any;
const MotionH1 = motion.h1 as any;
const MotionH2 = motion.h2 as any;
const MotionP = motion.p as any;

interface SplashScreenProps {
  onComplete: () => void;
  language: Language;
}

export const SplashScreen: React.FC<SplashScreenProps> = ({ onComplete, language }) => {
  const [progress, setProgress] = useState(0);
  const t = getTranslation(language);

  useEffect(() => {
    // Simulate loading progress
    const timer = setInterval(() => {
      setProgress((prev) => {
        const next = prev + Math.random() * 15;
        if (next >= 100) {
          clearInterval(timer);
          return 100;
        }
        return next;
      });
    }, 200);

    // Hard timeout to ensure transition happens
    const completeTimer = setTimeout(() => {
        onComplete();
    }, 3500);

    return () => {
      clearInterval(timer);
      clearTimeout(completeTimer);
    };
  }, [onComplete]);

  return (
    <MotionDiv
      className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-slate-950 overflow-hidden"
      initial={{ opacity: 1 }}
      exit={{ opacity: 0, y: -50, transition: { duration: 0.8, ease: "easeInOut" } }}
    >
      {/* Background Animated Gradient Orbs */}
      <MotionDiv 
        className="absolute top-[-20%] left-[-20%] w-[50%] h-[50%] bg-cyan-500/20 rounded-full blur-[120px]"
        animate={{ scale: [1, 1.2, 1], opacity: [0.3, 0.5, 0.3] }}
        transition={{ duration: 4, repeat: Infinity }}
      />
      <MotionDiv 
        className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-violet-600/20 rounded-full blur-[100px]"
        animate={{ scale: [1, 1.3, 1], opacity: [0.2, 0.4, 0.2] }}
        transition={{ duration: 5, repeat: Infinity }}
      />

      {/* Main Content */}
      <div className="relative flex flex-col items-center z-10">
        <Logo animated={true} className="w-40 h-40 mb-8" />
        
        {/* App Name Animation */}
        <div className="flex flex-col items-center mb-12">
          <MotionH1 
            className="text-4xl md:text-5xl font-display font-bold text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-violet-400 tracking-tight"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1, duration: 0.8 }}
          >
            MeeChain
          </MotionH1>
          <MotionH2 
            className="text-xl md:text-2xl font-light text-slate-400 tracking-[0.3em] mt-2"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1.5, duration: 0.8 }}
          >
            MEEBOT
          </MotionH2>
        </div>

        {/* Loading Bar */}
        <div className="w-64 h-1 bg-slate-800 rounded-full overflow-hidden relative">
          <MotionDiv 
            className="absolute top-0 left-0 h-full bg-gradient-to-r from-cyan-500 to-violet-500"
            initial={{ width: 0 }}
            animate={{ width: `${progress}%` }}
            transition={{ ease: "linear" }}
          />
        </div>
        
        <MotionP 
          className="mt-4 text-xs text-slate-500 font-mono"
          animate={{ opacity: [0.5, 1, 0.5] }}
          transition={{ duration: 1.5, repeat: Infinity }}
        >
          {t.splash.initializing} {Math.min(100, Math.floor(progress))}%
        </MotionP>
      </div>
    </MotionDiv>
  );
};