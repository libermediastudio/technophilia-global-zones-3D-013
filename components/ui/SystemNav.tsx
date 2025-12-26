
import React from 'react';
import { Sun, Orbit, Plus, Minus, Info, Crosshair } from 'lucide-react';
import { CelestialBodyConfig } from '../../types/index.ts';
import { ToggleSwitch } from './ToggleSwitch.tsx';

interface SystemNavProps {
  bodies: CelestialBodyConfig[];
  currentBodyId: string;
  viewMode: 'ORBIT' | 'SYSTEM';
  zoomLevel: number;
  onSelectBody: (id: string) => void;
  onViewModeChange: (mode: 'ORBIT' | 'SYSTEM') => void;
  onZoomChange: (value: number) => void;
  onToggleInfo: () => void;
  onToggleList: () => void;
  infoVisible: boolean;
  listVisible: boolean;
  isMobile: boolean;
}

export const SystemNav: React.FC<SystemNavProps> = ({ 
  bodies, 
  currentBodyId, 
  viewMode,
  zoomLevel,
  onSelectBody, 
  onViewModeChange,
  onZoomChange,
  onToggleInfo,
  onToggleList,
  infoVisible,
  listVisible,
  isMobile
}) => {
  const targetLinkIds = ['earth', 'moon', 'mars', 'belt', 'io', 'europa', 'ganymede', 'callisto'];
  const visibleBodies = bodies.filter(b => targetLinkIds.includes(b.id));

  const adjustZoom = (delta: number) => {
    onZoomChange(Math.max(0, Math.min(100, zoomLevel + delta)));
  };

  return (
    <div className="fixed bottom-0 left-0 w-full z-[100] pointer-events-none flex flex-col items-center pb-6 safe-bottom">
      
      {/* Zoom & Toggles Section - No background (apla), consistent with bottom rail */}
      <div className="mb-4 pointer-events-auto flex items-center gap-6 px-4 w-full justify-center border-t border-white/5 pt-4">
         
         {/* Zoom Controls */}
         <div className="flex items-center gap-2 flex-1 max-w-[160px]">
            <button 
              onClick={() => adjustZoom(-5)}
              className="text-white/20 hover:text-[#E42737] transition-colors p-1"
            >
              <Minus size={14} />
            </button>

            <div className="relative flex items-center flex-1 h-8">
                <input 
                    type="range" min="0" max="100" value={zoomLevel} 
                    onChange={(e) => onZoomChange(parseInt(e.target.value))}
                    className="w-full h-[1px] bg-white/10 appearance-none cursor-pointer focus:outline-none relative z-10
                      [&::-webkit-slider-thumb]:appearance-none [&::-webkit-slider-thumb]:w-1 [&::-webkit-slider-thumb]:h-4 
                      [&::-webkit-slider-thumb]:bg-[#E42737] [&::-webkit-slider-thumb]:shadow-[0_0_8px_#E42737]
                      [&::-moz-range-thumb]:w-1 [&::-moz-range-thumb]:h-4 [&::-moz-range-thumb]:bg-[#E42737] [&::-moz-range-thumb]:border-none
                    "
                />
            </div>

            <button 
              onClick={() => adjustZoom(5)}
              className="text-white/20 hover:text-[#E42737] transition-colors p-1"
            >
              <Plus size={14} />
            </button>
         </div>

         <div className="flex items-center gap-4 border-l border-white/10 pl-6">
            <ToggleSwitch 
              isOn={infoVisible} 
              onToggle={onToggleInfo} 
              icon={<Info size={14} />}
              title="SYSTEM_INFO"
            />
            
            {viewMode === 'ORBIT' && (
              <ToggleSwitch 
                isOn={listVisible} 
                onToggle={onToggleList} 
                icon={<Crosshair size={14} />}
                title="TARGET_LIST"
              />
            )}
         </div>
      </div>

      {/* Navigation Rail */}
      <div className="pointer-events-auto flex items-center border-t border-white/10 pt-4 w-full justify-center">
         <div className="flex items-center gap-3 px-4">
            <button 
                onClick={() => onViewModeChange('ORBIT')}
                className={`flex items-center justify-center w-8 h-8 border transition-all duration-300 
                  ${viewMode === 'ORBIT' 
                    ? 'bg-[#E42737] border-[#E42737] text-black shadow-[0_0_15px_rgba(228,39,55,0.6)]' 
                    : 'border-white/10 text-white/20 hover:text-white/50 hover:border-white/30'}`}
                title="ORBIT VIEW"
            ><Orbit size={16} /></button>
            <button 
                onClick={() => onViewModeChange('SYSTEM')}
                className={`flex items-center justify-center w-8 h-8 border transition-all duration-300 
                  ${viewMode === 'SYSTEM' 
                    ? 'bg-[#E42737] border-[#E42737] text-black shadow-[0_0_15px_rgba(228,39,55,0.6)]' 
                    : 'border-white/10 text-white/20 hover:text-white/50 hover:border-white/30'}`}
                title="SYSTEM MAP"
            ><Sun size={16} /></button>
         </div>

         <div className="w-[1px] h-3 bg-white/10 mx-2"></div>

         <div className="flex items-center px-4 overflow-hidden max-w-[calc(100vw-180px)] md:max-w-4xl">
            <div className="flex items-center gap-2 overflow-x-auto no-scrollbar py-1">
              {visibleBodies.map((body) => {
                const isActive = body.id === currentBodyId;
                const name = body.name === 'earth' ? 'TERRA' : body.name === 'moon' ? 'LUNA' : body.name;
                return (
                  <button
                    key={body.id}
                    onClick={() => onSelectBody(body.id)}
                    className={`
                      text-[10px] font-mono tracking-[0.2em] uppercase font-black whitespace-nowrap px-4 py-1.5 border transition-all
                      ${isActive 
                        ? 'text-white border-[#E42737] bg-[#E42737]/5' 
                        : 'text-white/20 border-transparent hover:text-white/60 hover:border-white/10'}
                    `}
                  >
                    {name}
                  </button>
                );
              })}
            </div>
         </div>
      </div>
    </div>
  );
};
