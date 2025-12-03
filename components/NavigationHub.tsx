import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Hexagon, MapPin, CheckSquare, Briefcase, ChevronRight, Loader2 } from 'lucide-react';
import { MeeBotAvatar } from './MeeBotAvatar';
import { LanguageToggle } from './LanguageToggle';
import { Logo } from './Logo';
import { Language, NavAction } from '../types';
import { getTranslation } from '../utils/translations';

// Workaround for framer-motion type issues
const MotionDiv = motion.div as any;
const MotionButton = motion.button as any;

interface NavigationHubProps {
  onSelectAction: (action: NavAction) => void;
  language: Language;
  onToggleLanguage: () => void;
}

export const NavigationHub: React.FC<NavigationHubProps> = ({ onSelectAction, language, onToggleLanguage }) => {
  const t = getTranslation(language);
  const [loadingAction, setLoadingAction] = useState<NavAction | null>(null);
  const [currentTipIndex, setCurrentTipIndex] = useState(0);
  const [voices, setVoices] = useState<SpeechSynthesisVoice[]>([]);

  // Initialize voices (handle async loading in some browsers)
  useEffect(() => {
    const updateVoices = () => {
      const availableVoices = window.speechSynthesis.getVoices();
      setVoices(availableVoices);
    };

    updateVoices();
    if (window.speechSynthesis.onvoiceschanged !== undefined) {
      window.speechSynthesis.onvoiceschanged = updateVoices;
    }
  }, []);

  // Rotate tips logic
  useEffect(() => {
    const interval = setInterval(() => {
      if (t.nav.tips && t.nav.tips.length > 0) {
        setCurrentTipIndex((prev) => (prev + 1) % t.nav.tips.length);
      }
    }, 6000); 

    return () => clearInterval(interval);
  }, [t.nav.tips]);

  const speak = (text: string) => {
    if ('speechSynthesis' in window) {
      window.speechSynthesis.cancel();
      const utterance = new SpeechSynthesisUtterance(text);
      utterance.lang = language === 'th' ? 'th-TH' : 'en-US';
      utterance.rate = 1.0;
      utterance.pitch = 1.1;
      
      const currentVoices = voices.length > 0 ? voices : window.speechSynthesis.getVoices();
      const preferredVoice = currentVoices.find(v => 
        v.lang === utterance.lang && (v.name.includes('Google') || v.name.includes('Premium') || v.name.includes('Enhanced'))
      );
      
      if (preferredVoice) {
        utterance.voice = preferredVoice;
      }
      window.speechSynthesis.speak(utterance);
    }
  };

  const handleActionClick = (action: NavAction) => {
    if (loadingAction) return;

    const message = t.nav.actionAudio?.[action];
    if (message) {
      speak(message);
    }

    setLoadingAction(action);
    // 1.5 second delay before transitioning to chat context
    setTimeout(() => {
        onSelectAction(action);
    }, 1500); 
  };

  const handleChatShortcut = () => {
      // In a real app, this would route to chat with the input focused
      onSelectAction('wallet'); // defaulting to wallet/general chat context
  };

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.1 }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0 }
  };

  const currentTip = t.nav.tips && t.nav.tips.length > 0 ? t.nav.tips[currentTipIndex] : t.nav.bubble;

  const buttons = [
    { id: 'mint' as const, label: t.nav.mint, icon: Hexagon, color: 'bg-blue-600', shadow: 'shadow-blue-500/30' },
    { id: 'journey' as const, label: t.nav.journey, icon: MapPin, color: 'bg-rose-600', shadow: 'shadow-rose-500/30' },
    { id: 'vote' as const, label: t.nav.vote, icon: CheckSquare, color: 'bg-violet-600', shadow: 'shadow-violet-500/30' },
    { id: 'wallet' as const, label: t.nav.wallet, icon: Briefcase, color: 'bg-sky-600', shadow: 'shadow-sky-500/30' },
  ];

  return (
    <div className="fixed inset-0 z-40 flex flex-col items-center bg-[#050b14] p-6 overflow-hidden font-sans text-white">
      {/* Background Ambience */}
      <div className="absolute inset-0 pointer-events-none z-0 overflow-hidden">
         {/* Top Left - Blue/Cyan */}
         <MotionDiv 
           className="absolute top-[-20%] left-[-20%] w-[600px] h-[600px] bg-blue-600/10 rounded-full blur-[120px]" 
           animate={{ 
             scale: [1, 1.2, 1],
             opacity: [0.1, 0.2, 0.1],
             x: [0, 30, 0],
             y: [0, 40, 0]
           }}
           transition={{ 
             duration: 15, 
             repeat: Infinity,
             ease: "easeInOut" 
           }}
         />
         
         {/* Bottom Right - Violet/Purple */}
         <MotionDiv 
           className="absolute bottom-[-20%] right-[-20%] w-[500px] h-[500px] bg-violet-600/10 rounded-full blur-[100px]" 
           animate={{ 
             scale: [1, 1.3, 1],
             opacity: [0.1, 0.15, 0.1],
             x: [0, -40, 0],
             y: [0, -30, 0]
           }}
           transition={{ 
             duration: 18, 
             repeat: Infinity, 
             ease: "easeInOut",
             delay: 1 
           }}
         />

         {/* Center Moving Accent */}
         <MotionDiv 
           className="absolute top-[30%] left-[20%] w-[400px] h-[400px] bg-cyan-500/5 rounded-full blur-[80px]" 
           animate={{ 
             scale: [1, 1.1, 0.9, 1],
             opacity: [0.05, 0.1, 0.05],
             x: [0, 50, -20, 0],
           }}
           transition={{ 
             duration: 25, 
             repeat: Infinity, 
             ease: "linear",
           }}
         />
      </div>

      {/* Language Toggle */}
      <div className="absolute top-6 right-6 z-50">
        <LanguageToggle language={language} onToggle={onToggleLanguage} />
      </div>

      <div className="relative z-10 w-full max-w-sm flex flex-col h-full pt-10 pb-6">
        
        {/* TOP SECTION: Avatar & Tip */}
        <div className="flex flex-col items-center w-full mb-8">
            <MeeBotAvatar className="w-28 h-28 mb-4" />
            
            <MotionDiv 
              key={currentTipIndex}
              className="relative bg-white text-slate-900 px-5 py-2.5 rounded-2xl rounded-t-none shadow-lg text-center min-w-[200px]"
              initial={{ opacity: 0, y: -5, scale: 0.95 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              transition={{ type: 'spring', stiffness: 300, damping: 20 }}
            >
              <div className="absolute -top-3 left-1/2 -translate-x-1/2 w-0 h-0 border-l-[10px] border-l-transparent border-r-[10px] border-r-transparent border-b-[12px] border-b-white"></div>
              <p className="font-bold text-sm md:text-base leading-tight">
                {currentTip}
              </p>
            </MotionDiv>
        </div>

        {/* MIDDLE SECTION: Navigation Grid */}
        <MotionDiv 
          className="w-full grid grid-cols-4 gap-3 mb-6"
          variants={containerVariants}
          initial="hidden"
          animate="visible"
        >
            {buttons.map((btn) => (
                <MotionButton
                    key={btn.id}
                    variants={itemVariants}
                    onClick={() => handleActionClick(btn.id)}
                    className="flex flex-col items-center gap-2 group"
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                >
                    <div className={`w-14 h-14 md:w-16 md:h-16 rounded-2xl flex items-center justify-center ${btn.color} ${btn.shadow} shadow-lg text-white relative overflow-hidden transition-all duration-300 group-hover:brightness-110`}>
                        {loadingAction === btn.id ? (
                            <Loader2 size={24} className="animate-spin" />
                        ) : (
                            <btn.icon size={24} strokeWidth={2.5} />
                        )}
                        {/* Shine effect */}
                        <div className="absolute inset-0 bg-gradient-to-tr from-white/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
                    </div>
                    <span className="text-[10px] md:text-xs font-medium text-slate-300 text-center leading-tight h-8 flex items-start justify-center">
                        {btn.label}
                    </span>
                </MotionButton>
            ))}
        </MotionDiv>

        {/* INFO CARD - Flex grow to fill available space until input */}
        <MotionDiv 
            className="w-full bg-[#0a1120] border border-blue-900/30 rounded-3xl p-5 relative overflow-hidden mb-auto shadow-xl"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
        >
            <div className="absolute top-0 right-0 p-4 opacity-10">
                <Logo className="w-32 h-32" />
            </div>
            <div className="flex items-center gap-3 mb-3 relative z-10">
                <div className="w-10 h-10 bg-blue-900/50 rounded-lg flex items-center justify-center text-blue-400 border border-blue-700/30">
                    <Logo className="w-6 h-6" />
                </div>
                <div>
                    <h3 className="text-white font-bold text-lg leading-none">{t.nav.cardTitle}</h3>
                    <p className="text-slate-400 text-[10px] uppercase tracking-wider mt-1">{t.nav.cardSubtitle}</p>
                </div>
            </div>
            <p className="text-slate-300 text-sm leading-relaxed relative z-10 opacity-90">
                {t.nav.cardDesc}
            </p>
        </MotionDiv>

        {/* BOTTOM SECTION: Chat Input */}
        <MotionDiv 
            className="w-full mt-4"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6 }}
        >
            <div className="relative group cursor-pointer" onClick={handleChatShortcut}>
                <input 
                    type="text" 
                    readOnly 
                    placeholder={t.nav.miniChatPlaceholder}
                    className="w-full bg-slate-800/80 border border-slate-700 text-slate-200 placeholder-slate-500 pl-5 pr-12 py-3.5 rounded-full font-medium focus:outline-none cursor-pointer hover:bg-slate-800 transition-colors"
                />
                <div className="absolute right-2 top-1/2 -translate-y-1/2 w-9 h-9 bg-gradient-to-r from-blue-600 to-violet-600 rounded-full flex items-center justify-center text-white shadow-lg shadow-blue-500/20 group-hover:scale-105 transition-transform">
                    <ChevronRight size={18} />
                </div>
            </div>
        </MotionDiv>

      </div>
    </div>
  );
};