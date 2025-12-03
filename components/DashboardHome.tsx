import React from 'react';
import { motion } from 'framer-motion';
import { MeeBotAvatar } from './MeeBotAvatar';
import { Language } from '../types';
import { getTranslation } from '../utils/translations';
import { Pickaxe, Zap, Activity } from 'lucide-react';

// Workaround for framer-motion type issues
const MotionDiv = motion.div as any;
const MotionCircle = motion.circle as any;

interface DashboardHomeProps {
  language: Language;
}

export const DashboardHome: React.FC<DashboardHomeProps> = ({ language }) => {
  const t = getTranslation(language);

  return (
    <div className="p-6 md:p-8 h-full overflow-y-auto bg-slate-950/50">
      {/* Header */}
      <header className="mb-8">
        <h1 className="text-3xl font-display font-bold text-white mb-2">{t.dashboard.miningFarm}</h1>
        <div className="flex items-center gap-2">
           <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse"></span>
           <span className="text-sm text-green-400 font-medium tracking-wide">{t.dashboard.active}</span>
        </div>
      </header>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* Main Card: Node Status */}
        <div className="lg:col-span-2">
          <div className="bg-[#0a101f] border border-slate-800 rounded-3xl p-1 relative overflow-hidden group">
             {/* Glowing Border Effect */}
             <div className="absolute inset-0 bg-gradient-to-br from-cyan-500/20 via-transparent to-purple-500/20 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none" />
             
             <div className="bg-[#0b1221] rounded-[22px] p-6 h-full relative z-10">
                <div className="flex items-center gap-3 mb-6 text-rose-500">
                   <Zap size={20} />
                   <h2 className="font-bold text-lg">{t.dashboard.nodeStatus}</h2>
                   <div className="ml-auto w-2 h-2 bg-rose-500 rounded-full"></div>
                </div>

                {/* Controller Card inside Node Status */}
                <div className="bg-[#111a2e] border border-slate-700/50 rounded-2xl p-4 flex items-center justify-between mb-8">
                   <div className="flex items-center gap-4">
                      <div className="w-12 h-12 bg-slate-800 rounded-full flex items-center justify-center overflow-hidden border border-slate-600">
                          <MeeBotAvatar className="w-10 h-10" />
                      </div>
                      <div>
                          <div className="text-xs text-slate-400 mb-1">{t.dashboard.controller}</div>
                          <div className="font-bold text-white">MeeBot #7342</div>
                          <div className="text-xs text-rose-400 font-medium">Creative Soul</div>
                      </div>
                   </div>
                   <div className="px-3 py-1 bg-slate-800 rounded-full border border-slate-700">
                      <span className="text-xs text-slate-400 flex items-center gap-2">
                         <span className="w-1.5 h-1.5 bg-slate-500 rounded-full"></span>
                         {t.dashboard.empty}
                      </span>
                   </div>
                </div>

                {/* Circular Progress (Total Points) */}
                <div className="flex flex-col items-center justify-center py-8">
                   <div className="relative w-48 h-48 flex items-center justify-center">
                      {/* SVG Circle */}
                      <svg className="w-full h-full -rotate-90">
                         <circle cx="96" cy="96" r="88" stroke="#1e293b" strokeWidth="12" fill="none" />
                         <MotionCircle 
                           cx="96" cy="96" r="88" 
                           stroke="#8b5cf6" 
                           strokeWidth="12" 
                           fill="none" 
                           strokeDasharray="553"
                           strokeDashoffset="400" 
                           strokeLinecap="round"
                           initial={{ strokeDashoffset: 553 }}
                           animate={{ strokeDashoffset: 400 }}
                           transition={{ duration: 1.5, ease: "easeOut" }}
                         />
                      </svg>
                      <div className="absolute flex flex-col items-center">
                         <span className="text-5xl font-display font-bold text-white">1</span>
                         <span className="text-xs text-slate-400 tracking-widest mt-1">{t.dashboard.totalPoints}</span>
                      </div>
                   </div>
                </div>
                
                {/* Level Progress */}
                <div className="mt-8">
                   <div className="flex justify-between items-end mb-2">
                      <span className="text-sm text-slate-400">{t.dashboard.currentLevel}</span>
                      <span className="text-xl font-bold text-rose-500">Lvl 0</span>
                   </div>
                   <div className="w-full h-2 bg-slate-800 rounded-full overflow-hidden">
                      <MotionDiv 
                        className="h-full bg-gradient-to-r from-rose-500 to-purple-600"
                        initial={{ width: 0 }}
                        animate={{ width: "15%" }}
                        transition={{ delay: 0.5, duration: 1 }}
                      />
                   </div>
                </div>

             </div>
          </div>
        </div>

        {/* Right Column: Stats / Widgets */}
        <div className="space-y-6">
           {/* Stat Card 1 */}
           <div className="bg-[#0a101f] border border-slate-800 rounded-3xl p-6">
              <div className="flex items-center gap-3 text-cyan-400 mb-4">
                 <Pickaxe size={20} />
                 <h3 className="font-bold">Mining Rate</h3>
              </div>
              <div className="text-3xl font-display font-bold text-white mb-1">0.045 <span className="text-sm text-slate-500 font-sans">MEE/hr</span></div>
              <div className="text-xs text-green-400">+12% from yesterday</div>
           </div>

           {/* Stat Card 2 */}
           <div className="bg-[#0a101f] border border-slate-800 rounded-3xl p-6">
              <div className="flex items-center gap-3 text-purple-400 mb-4">
                 <Activity size={20} />
                 <h3 className="font-bold">Network</h3>
              </div>
              <div className="flex items-center justify-between mb-2">
                 <span className="text-slate-400 text-sm">Block Height</span>
                 <span className="text-white font-mono">#18,242,901</span>
              </div>
              <div className="flex items-center justify-between">
                 <span className="text-slate-400 text-sm">Gas Price</span>
                 <span className="text-white font-mono">1.2 Gwei</span>
              </div>
           </div>
           
           {/* Ad / Promo */}
           <div className="bg-gradient-to-br from-indigo-900/50 to-blue-900/50 border border-indigo-500/30 rounded-3xl p-6 relative overflow-hidden">
              <div className="absolute top-0 right-0 w-24 h-24 bg-blue-500/20 rounded-full blur-2xl -translate-y-1/2 translate-x-1/2"></div>
              <h3 className="text-white font-bold mb-2 relative z-10">Upgrade Node</h3>
              <p className="text-indigo-200 text-sm mb-4 relative z-10">Boost your mining power by upgrading your MeeBot controller.</p>
              <button className="bg-white text-indigo-950 font-bold py-2 px-4 rounded-xl text-sm hover:bg-indigo-50 transition-colors relative z-10">
                 Upgrade Now
              </button>
           </div>
        </div>

      </div>
    </div>
  );
};