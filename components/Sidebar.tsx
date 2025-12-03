import React from 'react';
import { motion } from 'framer-motion';
import { 
  Pickaxe, 
  LayoutGrid, 
  Sparkles, 
  Crown, 
  Activity, 
  MessageSquare, 
  Landmark, 
  Gift, 
  ArrowRightLeft,
  Settings
} from 'lucide-react';
import { Logo } from './Logo';
import { DashboardView, Language } from '../types';
import { getTranslation } from '../utils/translations';

// Workaround for framer-motion type issues
const MotionDiv = motion.div as any;

interface SidebarProps {
  currentView: DashboardView;
  onChangeView: (view: DashboardView) => void;
  language: Language;
}

export const Sidebar: React.FC<SidebarProps> = ({ currentView, onChangeView, language }) => {
  const t = getTranslation(language);

  const menuItems = [
    { id: DashboardView.MINING, label: t.sidebar.mining, icon: Pickaxe },
    { id: DashboardView.PORTFOLIO, label: t.sidebar.portfolio, icon: LayoutGrid },
    { id: DashboardView.GENESIS, label: t.sidebar.genesis, icon: Sparkles },
    { id: DashboardView.PRIVILEGE, label: t.sidebar.privilege, icon: Crown },
    { id: DashboardView.DEFI, label: t.sidebar.defi, icon: Activity },
    { id: DashboardView.CHAT, label: t.sidebar.chat, icon: MessageSquare },
    { id: DashboardView.GOVERNANCE, label: t.sidebar.governance, icon: Landmark },
    { id: DashboardView.GIFT, label: t.sidebar.gift, icon: Gift },
    { id: DashboardView.BRIDGE, label: t.sidebar.bridge, icon: ArrowRightLeft },
  ];

  return (
    <div className="h-full w-64 bg-[#050b14] border-r border-slate-800 flex flex-col">
      {/* Header */}
      <div className="p-6 flex items-center gap-3">
        <Logo className="w-8 h-8" />
        <span className="font-display font-bold text-xl text-white tracking-tight">MeeChain</span>
      </div>

      {/* Menu */}
      <div className="flex-1 overflow-y-auto py-4 px-3 space-y-1 custom-scrollbar">
        {menuItems.map((item) => {
          const isActive = currentView === item.id;
          return (
            <button
              key={item.id}
              onClick={() => onChangeView(item.id)}
              className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-200 group relative overflow-hidden ${
                isActive 
                  ? 'bg-cyan-950/30 text-cyan-400' 
                  : 'text-slate-400 hover:bg-slate-900 hover:text-slate-200'
              }`}
            >
              {isActive && (
                <MotionDiv
                  layoutId="activeTab"
                  className="absolute inset-0 bg-gradient-to-r from-cyan-500/10 to-transparent border-l-2 border-cyan-500"
                  initial={false}
                  transition={{ type: "spring", stiffness: 300, damping: 30 }}
                />
              )}
              <item.icon size={20} className={isActive ? 'text-cyan-400' : 'text-slate-500 group-hover:text-slate-300'} />
              <span className="font-medium text-sm relative z-10">{item.label}</span>
            </button>
          );
        })}
      </div>

      {/* Footer */}
      <div className="p-4 border-t border-slate-800">
        <button className="w-full flex items-center gap-3 px-4 py-3 text-slate-500 hover:text-slate-300 transition-colors">
          <Settings size={20} />
          <span className="font-medium text-sm">Settings</span>
        </button>
      </div>
    </div>
  );
};