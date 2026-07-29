import React from 'react';
import { Shield, Minus, X, Smartphone, Monitor, Image as ImageIcon } from 'lucide-react';
import { ScreenTab } from '../types';

interface HeaderProps {
  currentTab: ScreenTab;
  onNavigate: (tab: ScreenTab) => void;
  isCompactMode: boolean;
  onToggleCompactMode: () => void;
  onOpenImageLinksModal: () => void;
}

export const Header: React.FC<HeaderProps> = ({
  currentTab,
  onNavigate,
  isCompactMode,
  onToggleCompactMode,
  onOpenImageLinksModal
}) => {
  return (
    <header className="bg-[#0e0e11] border-b border-[#1f242d] px-4 py-2.5 flex items-center justify-between select-none font-rajdhani relative z-20">
      <div className="flex items-center space-x-2.5">
        <div className="w-6 h-6 rounded bg-[#00f2ff]/10 border border-[#00f2ff]/40 flex items-center justify-center glow-cyan-sm">
          <Shield className="w-3.5 h-3.5 text-[#00f2ff]" />
        </div>
        <span 
          onClick={() => onNavigate('gate')}
          className="font-bold text-lg tracking-wider text-white hover:text-[#00f2ff] transition-colors cursor-pointer italic"
        >
          MANYFEST HOT
        </span>
        {currentTab === 'gate' && (
          <span className="hidden sm:inline-flex items-center text-[11px] font-mono-tech uppercase tracking-widest text-[#00dbe7] bg-[#00dbe7]/10 px-2 py-0.5 rounded border border-[#00dbe7]/30">
            PRIVACY PROTECTION
          </span>
        )}
      </div>

      <div className="flex items-center space-x-1 sm:space-x-2 text-gray-400">
        <button
          onClick={onOpenImageLinksModal}
          className="p-1.5 hover:bg-gray-800 rounded text-gray-300 hover:text-[#00f2ff] transition-colors flex items-center gap-1 text-xs font-mono-tech"
          title="Direct HTML Image Links"
        >
          <ImageIcon className="w-4 h-4 text-[#00f2ff]" />
          <span className="hidden md:inline">Links Imagem</span>
        </button>

        <button
          onClick={onToggleCompactMode}
          className="p-1.5 hover:bg-gray-800 rounded text-gray-400 hover:text-white transition-colors"
          title={isCompactMode ? "Expandir para Tela Cheia" : "Modo Celular Extensão"}
        >
          {isCompactMode ? <Monitor className="w-4 h-4" /> : <Smartphone className="w-4 h-4 text-[#00f2ff]" />}
        </button>

        <button
          onClick={() => onNavigate('gate')}
          className="p-1.5 hover:bg-gray-800 rounded text-gray-400 hover:text-white transition-colors"
          title="Minimizar / Tela de Login"
        >
          <Minus className="w-4 h-4" />
        </button>

        <button
          onClick={() => onNavigate('gate')}
          className="p-1.5 hover:bg-red-500/20 hover:text-red-400 rounded transition-colors"
          title="Fechar"
        >
          <X className="w-4 h-4" />
        </button>
      </div>
    </header>
  );
};
