import React from 'react';
import { Heart, Users, Briefcase } from 'lucide-react';
import { ChatMode } from '../types';

interface ModeSelectorProps {
  currentMode: ChatMode;
  onModeSelect: (mode: ChatMode) => void;
  disabled?: boolean;
}

export const ModeSelector: React.FC<ModeSelectorProps> = ({ currentMode, onModeSelect, disabled }) => {
  const modes: { id: ChatMode; label: string; icon: React.FC<any>; color: string; desc: string }[] = [
    { 
      id: 'dating', 
      label: '恋爱/撩人', 
      icon: Heart, 
      color: 'bg-pink-500', 
      desc: '高情商推拉' 
    },
    { 
      id: 'friend', 
      label: '朋友/闲聊', 
      icon: Users, 
      color: 'bg-green-500', 
      desc: '幽默玩梗' 
    },
    { 
      id: 'work', 
      label: '职场/工作', 
      icon: Briefcase, 
      color: 'bg-blue-600', 
      desc: '得体专业' 
    },
  ];

  return (
    <div className="max-w-xl mx-auto mb-8">
      <div className="grid grid-cols-3 gap-3">
        {modes.map((mode) => {
          const isSelected = currentMode === mode.id;
          const Icon = mode.icon;
          
          return (
            <button
              key={mode.id}
              onClick={() => onModeSelect(mode.id)}
              disabled={disabled}
              className={`
                relative flex flex-col items-center justify-center p-4 rounded-2xl transition-all duration-300 border
                ${isSelected 
                  ? 'bg-gray-800 border-gray-600 shadow-xl scale-105 z-10' 
                  : 'bg-gray-900/50 border-transparent hover:bg-gray-800/80 hover:border-gray-700 text-gray-500'
                }
                ${disabled ? 'opacity-50 cursor-not-allowed' : 'cursor-pointer'}
              `}
            >
              <div className={`
                w-10 h-10 rounded-full flex items-center justify-center mb-2 transition-transform duration-500
                ${isSelected ? `${mode.color} text-white` : 'bg-gray-800 text-gray-600 group-hover:bg-gray-700'}
              `}>
                <Icon className="w-5 h-5" />
              </div>
              
              <span className={`text-sm font-bold ${isSelected ? 'text-white' : 'text-gray-400'}`}>
                {mode.label}
              </span>
              <span className="text-[10px] text-gray-500 mt-1">{mode.desc}</span>

              {/* Selection Ring Indicator */}
              {isSelected && (
                <div className="absolute inset-0 border-2 border-gray-600 rounded-2xl animate-pulse" />
              )}
            </button>
          );
        })}
      </div>
    </div>
  );
};