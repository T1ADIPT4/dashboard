import React from 'react';
import { motion } from 'framer-motion';
import { Lock, ChevronRight, ShieldCheck, Sparkles } from 'lucide-react';
import { MeeBotAvatar } from './MeeBotAvatar';
import { LanguageToggle } from './LanguageToggle';
import { Language } from '../types';
import { getTranslation } from '../utils/translations';

// Workaround for framer-motion type issues
const MotionDiv = motion.div as any;
const MotionButton = motion.button as any;

interface OnboardingProps {
  onComplete: () => void;
  language: Language;
  onToggleLanguage: () => void;
}

export const Onboarding: React.FC<OnboardingProps> = ({ onComplete, language, onToggleLanguage }) => {
  const t = getTranslation(language);

  return (
    <div className="fixed inset-0 z-40 flex flex-col items-center justify-center bg-slate-950 p-6 overflow-hidden">
      {/* Background Ambience */}
      <div className="absolute top-0 left-0 w-full h-full overflow-hidden pointer-events-none">
        <div className="absolute top-[10%] left-[10%] w-64 h-64 bg-cyan-500/10 rounded-full blur-[80px]" />
        <div className="absolute bottom-[10%] right-[10%] w-64 h-64 bg-violet-500/10 rounded-full blur-[80px]" />
      </div>

      {/* Language Toggle */}
      <div className="absolute top-6 right-6 z-50">
        <LanguageToggle language={language} onToggle={onToggleLanguage} />
      </div>

      <div className="relative z-10 w-full max-w-md flex flex-col items-center">
        
        {/* MeeBot & Dialogue */}
        <div className="flex flex-col items-center mb-8">
            <MeeBotAvatar className="w-40 h-40 mb-2" />
            
            <MotionDiv 
              className="relative bg-white text-slate-800 p-4 rounded-2xl rounded-t-none shadow-xl border border-slate-200 max-w-xs text-center"
              initial={{ opacity: 0, y: -20, scale: 0.9 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              transition={{ delay: 0.5, type: 'spring' }}
            >
              <div className="absolute -top-3 left-1/2 -translate-x-1/2 w-0 h-0 border-l-[10px] border-l-transparent border-r-[10px] border-r-transparent border-b-[12px] border-b-white"></div>
              <p className="font-medium text-sm">
                {t.onboarding.bubble}
              </p>
            </MotionDiv>
        </div>

        {/* Onboarding Card */}
        <MotionDiv 
          className="w-full bg-slate-900/80 backdrop-blur-xl border border-cyan-500/30 rounded-3xl p-6 shadow-2xl shadow-cyan-900/20"
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.8, duration: 0.6 }}
        >
            <div className="flex items-center gap-2 mb-6">
                <div className="p-2 bg-cyan-500/20 rounded-lg text-cyan-400">
                    <Sparkles size={20} />
                </div>
                <h3 className="text-slate-200 font-display font-semibold tracking-wide">{t.onboarding.title}</h3>
            </div>

            <div className="bg-gradient-to-b from-cyan-500/10 to-transparent border border-cyan-500/20 rounded-2xl p-6 flex flex-col items-center text-center mb-6">
                <div className="w-16 h-16 bg-cyan-500 rounded-2xl flex items-center justify-center mb-4 shadow-lg shadow-cyan-500/40">
                    <Lock className="text-white" size={32} />
                </div>
                <h2 className="text-xl font-bold text-white mb-2">{t.onboarding.cardTitle}</h2>
                <p className="text-slate-400 text-sm leading-relaxed">
                    {t.onboarding.cardDesc}
                </p>
            </div>

            <div className="flex flex-col gap-3">
                <MotionButton 
                    onClick={onComplete}
                    className="w-full bg-gradient-to-r from-green-500 to-emerald-600 hover:from-green-400 hover:to-emerald-500 text-white font-bold py-4 rounded-xl shadow-lg shadow-green-500/20 flex items-center justify-center gap-2 group transition-all"
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                >
                    {t.onboarding.button}
                    <ChevronRight size={20} className="group-hover:translate-x-1 transition-transform" />
                </MotionButton>
                
                <div className="flex items-center justify-center gap-2 text-xs text-slate-500 mt-2">
                    <ShieldCheck size={12} />
                    <span>{t.onboarding.footer}</span>
                </div>
            </div>
        </MotionDiv>

      </div>
    </div>
  );
};