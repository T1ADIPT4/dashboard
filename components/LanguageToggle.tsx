import React from 'react';
import { Globe } from 'lucide-react';
import { Language } from '../types';

interface Props {
  language: Language;
  onToggle: () => void;
  className?: string;
}

export const LanguageToggle: React.FC<Props> = ({ language, onToggle, className = "" }) => (
  <button
    onClick={onToggle}
    className={`flex items-center gap-2 px-3 py-1.5 rounded-full bg-slate-800/50 hover:bg-slate-700 border border-slate-600 transition-all text-xs font-medium backdrop-blur-sm ${className}`}
    title="Switch Language"
  >
    <Globe size={14} className="text-cyan-400" />
    <span className={language === 'en' ? 'text-white font-bold' : 'text-slate-400'}>EN</span>
    <span className="text-slate-600">|</span>
    <span className={language === 'th' ? 'text-white font-bold' : 'text-slate-400'}>TH</span>
  </button>
);
