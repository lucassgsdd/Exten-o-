import React from 'react';
import { MessageSquare, Mic, Settings } from 'lucide-react';
import { ScreenTab } from '../types';

interface BottomNavProps {
  currentTab: ScreenTab;
  onNavigate: (tab: ScreenTab) => void;
}

export const BottomNav: React.FC<BottomNavProps> = ({ currentTab, onNavigate }) => {
  if (currentTab === 'gate') return null;

  const tabs: { id: ScreenTab; label: string; icon: React.ReactNode }[] = [
    {
      id: 'messages',
      label: 'MENSAGENS',
      icon: <MessageSquare className="w-5 h-5" />
    },
    {
      id: 'audios',
      label: 'ÁUDIOS',
      icon: <Mic className="w-5 h-5" />
    },
    {
      id: 'config',
      label: 'CONFIG',
      icon: <Settings className="w-5 h-5" />
    }
  ];

  return (
    <nav className="bg-[#0b0c10] border-t border-[#1a1e28] px-4 py-2 flex items-center justify-around font-rajdhani select-none relative z-20">
      {tabs.map((tab) => {
        const isActive = currentTab === tab.id;
        return (
          <button
            key={tab.id}
            onClick={() => onNavigate(tab.id)}
            className={`flex flex-col items-center justify-center py-1 px-4 rounded-lg transition-all cursor-pointer relative ${
              isActive
                ? 'text-[#00f2ff] font-bold'
                : 'text-gray-400 hover:text-white'
            }`}
          >
            {/* Active Top Glow Line */}
            {isActive && (
              <span className="absolute -top-2 w-8 h-1 bg-[#00f2ff] rounded-full glow-cyan-sm" />
            )}
            
            <div className={`p-1 transition-transform ${isActive ? 'scale-110 drop-shadow-[0_0_8px_rgba(0,242,255,0.6)]' : ''}`}>
              {tab.icon}
            </div>
            
            <span className="text-[10px] font-mono-tech tracking-wider uppercase mt-0.5">
              {tab.label}
            </span>
          </button>
        );
      })}
    </nav>
  );
};
