import React, { useState } from 'react';
import { Sidebar } from './Sidebar';
import { DashboardView, Language } from '../types';
import { LanguageToggle } from './LanguageToggle';
import { Menu, X } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

// Workaround for framer-motion type issues
const MotionDiv = motion.div as any;

interface DashboardLayoutProps {
  currentView: DashboardView;
  onChangeView: (view: DashboardView) => void;
  language: Language;
  onToggleLanguage: () => void;
  children: React.ReactNode;
  isChatOpen?: boolean;
  onCloseChat?: () => void;
}

export const DashboardLayout: React.FC<DashboardLayoutProps> = ({
  currentView,
  onChangeView,
  language,
  onToggleLanguage,
  children,
  isChatOpen,
  onCloseChat
}) => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  return (
    <div className="flex h-screen w-full bg-[#020610] text-white overflow-hidden">
      {/* Desktop Sidebar */}
      <div className="hidden md:block h-full">
        <Sidebar currentView={currentView} onChangeView={onChangeView} language={language} />
      </div>

      {/* Mobile Menu Overlay */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <MotionDiv 
            className="fixed inset-0 z-50 md:hidden bg-slate-950/90 backdrop-blur-sm"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
             <div className="flex justify-end p-4">
                <button onClick={() => setIsMobileMenuOpen(false)} className="p-2 text-white">
                   <X size={24} />
                </button>
             </div>
             <div className="h-full pb-20">
                <Sidebar 
                  currentView={currentView} 
                  onChangeView={(view) => {
                    onChangeView(view);
                    setIsMobileMenuOpen(false);
                  }} 
                  language={language} 
                />
             </div>
          </MotionDiv>
        )}
      </AnimatePresence>

      {/* Main Content Area */}
      <div className="flex-1 flex flex-col h-full min-w-0">
        
        {/* Top Bar */}
        <header className="h-16 border-b border-slate-800 bg-[#050b14]/50 backdrop-blur-md flex items-center justify-between px-4 md:px-8">
           <div className="flex items-center gap-4">
              <button 
                className="md:hidden p-2 text-slate-400 hover:text-white"
                onClick={() => setIsMobileMenuOpen(true)}
              >
                <Menu size={24} />
              </button>
              <h2 className="font-medium text-slate-200 hidden md:block">
                 {/* Breadcrumb or Title could go here */}
                 MeeChain Dashboard
              </h2>
           </div>

           <div className="flex items-center gap-4">
              <LanguageToggle language={language} onToggle={onToggleLanguage} />
              <div className="w-8 h-8 rounded-full bg-gradient-to-r from-cyan-500 to-blue-600 flex items-center justify-center text-xs font-bold ring-2 ring-slate-800">
                 MB
              </div>
           </div>
        </header>

        {/* View Content */}
        <main className="flex-1 overflow-hidden relative">
           {children}
        </main>
      </div>
    </div>
  );
};