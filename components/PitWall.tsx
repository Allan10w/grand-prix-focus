import React from 'react';
import { F1Content } from '../types';

interface PitWallProps {
  content: F1Content | null;
  loading: boolean;
}

const PitWall: React.FC<PitWallProps> = ({ content, loading }) => {
  if (loading) {
    return (
      <div className="h-24 md:h-32 flex items-center justify-center border-t border-slate-700/50 bg-slate-900/50 rounded-b-2xl p-4">
        <div className="flex items-center gap-2 text-yellow-500 animate-pulse font-mono">
          <span className="w-2 h-2 bg-yellow-500 rounded-full"></span>
          RADIO CHECK...
        </div>
      </div>
    );
  }

  if (!content) {
    return (
      <div className="h-24 md:h-32 flex flex-col items-center justify-center border-t border-slate-700/50 bg-slate-900/50 rounded-b-2xl p-4 text-slate-500 font-mono text-sm">
        <span>WAITING FOR ENGINEER...</span>
      </div>
    );
  }

  return (
    <div className="min-h-[6rem] md:min-h-[8rem] flex flex-col items-start justify-center border-t border-slate-700/50 bg-slate-800/30 rounded-b-2xl p-6 transition-all">
      <div className="flex items-center gap-2 mb-2 w-full border-b border-slate-700 pb-1">
        <div className="w-3 h-3 bg-red-600 rounded-full animate-pulse shadow-[0_0_8px_red]"></div>
        <span className="text-xs font-bold tracking-widest text-slate-300 uppercase">TEAM RADIO // {content.source}</span>
      </div>
      <p className="text-lg md:text-xl text-white font-medium italic">"{content.text}"</p>
    </div>
  );
};

export default PitWall;
