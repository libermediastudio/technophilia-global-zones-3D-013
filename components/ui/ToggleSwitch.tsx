
import React from 'react';

interface ToggleSwitchProps {
  isOn: boolean;
  onToggle: () => void;
  icon?: React.ReactNode;
  title?: string;
}

export const ToggleSwitch: React.FC<ToggleSwitchProps> = ({ isOn, onToggle, icon, title }) => {
  return (
    <div className="flex items-center gap-2 pointer-events-auto group" title={title}>
      {icon && (
        <span className={`transition-colors duration-300 ${isOn ? 'text-[#E42737] drop-shadow-[0_0_5px_rgba(228,39,55,0.5)]' : 'text-white/20 group-hover:text-white/40'}`}>
          {icon}
        </span>
      )}
      <button
        onClick={(e) => {
          e.stopPropagation();
          onToggle();
        }}
        className={`
          relative w-8 h-4 transition-all duration-300 overflow-hidden
          ${isOn ? 'bg-[#E42737]' : 'bg-white/5'}
          border border-white/10 shadow-inner
        `}
      >
        {/* Track highlight - pure linear gradient for tactical look */}
        <div className="absolute inset-0 bg-gradient-to-b from-black/20 to-transparent pointer-events-none"></div>
        
        {/* Thumb - strictly rectangular, no rounded edges */}
        <div 
          className={`
            absolute top-0.5 bottom-0.5 w-3 transition-all duration-300 ease-out
            bg-white shadow-[0_1px_2px_rgba(0,0,0,0.5)]
            ${isOn ? 'left-[calc(100%-0.875rem)]' : 'left-0.5'}
          `}
        />
      </button>
    </div>
  );
};
