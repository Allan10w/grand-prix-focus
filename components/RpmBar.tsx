import React from 'react';

interface RpmBarProps {
  progress: number; // 0 to 1
  isActive: boolean;
}

const RpmBar: React.FC<RpmBarProps> = ({ progress, isActive }) => {
  // 15 lights total
  // 1-5: Green
  // 6-10: Red
  // 11-15: Blue (Purple)
  const totalLights = 15;
  const litLights = Math.floor(progress * totalLights);

  const getLightColor = (index: number) => {
    if (index < 5) return 'bg-green-500 shadow-[0_0_10px_#22c55e]';
    if (index < 10) return 'bg-red-600 shadow-[0_0_10px_#dc2626]';
    return 'bg-blue-600 shadow-[0_0_10px_#2563eb]';
  };

  const getDimColor = (index: number) => {
    if (index < 5) return 'bg-green-900/30';
    if (index < 10) return 'bg-red-900/30';
    return 'bg-blue-900/30';
  };

  return (
    <div className="w-full flex justify-center items-center gap-1 md:gap-2 px-4 py-4 bg-slate-900 rounded-xl border border-slate-700/50 shadow-inner">
      {Array.from({ length: totalLights }).map((_, i) => {
        const isLit = isActive && i < litLights;
        // Shift effect: If all lights are lit, make them flash
        const isFlashing = isActive && litLights === totalLights;
        
        return (
          <div
            key={i}
            className={`
              h-4 w-4 md:h-6 md:w-8 rounded-sm transition-all duration-200
              ${isLit ? getLightColor(i) : getDimColor(i)}
              ${isFlashing ? 'animate-pulse brightness-150' : ''}
            `}
          />
        );
      })}
    </div>
  );
};

export default RpmBar;
