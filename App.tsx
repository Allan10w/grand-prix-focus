
import React, { useState, useEffect, useCallback, useRef } from 'react';
import { TimerMode, PomodoroState, SessionType, F1Content, Track } from './types';
import { fetchPitWallMessage } from './services/geminiService';
import { TRACKS, SCHEDULE } from './services/trackData';
import RpmBar from './components/RpmBar';
import TelemetryData from './components/TelemetryData';
import PitWall from './components/PitWall';

// Constants
const WORK_TIME = 25 * 60;
const SHORT_BREAK = 5 * 60;
const LONG_BREAK = 15 * 60;

const App: React.FC = () => {
  // State
  const [mode, setMode] = useState<TimerMode>('clock');
  const [currentTime, setCurrentTime] = useState(new Date());
  
  // Track State
  const [selectedTrack, setSelectedTrack] = useState<Track | null>(null);
  const [showSchedule, setShowSchedule] = useState(false);
  
  // Pomodoro State
  const [timerState, setTimerState] = useState<PomodoroState>('idle');
  const [sessionType, setSessionType] = useState<SessionType>('focus');
  const [timeLeft, setTimeLeft] = useState(WORK_TIME);
  const [totalDuration, setTotalDuration] = useState(WORK_TIME);
  
  // Radio Data
  const [radioMessage, setRadioMessage] = useState<F1Content | null>(null);
  const [loadingRadio, setLoadingRadio] = useState(false);

  // Audio refs
  const audioCtxRef = useRef<AudioContext | null>(null);

  // Clock Ticker
  useEffect(() => {
    const timer = setInterval(() => setCurrentTime(new Date()), 1000);
    return () => clearInterval(timer);
  }, []);

  // Timer Logic
  useEffect(() => {
    let interval: number | undefined;

    if (timerState === 'running' && timeLeft > 0) {
      interval = window.setInterval(() => {
        setTimeLeft((prev) => prev - 1);
      }, 1000);
    } else if (timeLeft === 0 && timerState === 'running') {
      handleTimerComplete();
    }

    return () => clearInterval(interval);
  }, [timerState, timeLeft]);

  const handleTimerComplete = useCallback(() => {
    setTimerState('completed');
    playBeep(); // Simple beep on finish

    // Auto-fetch break content if finishing a focus session
    if (sessionType === 'focus') {
      getRadioMessage('break_start'); // Default to short break msg, user will switch mode manually usually
    }
  }, [sessionType]);

  const getRadioMessage = async (context: 'focus_start' | 'break_start' | 'long_break_start') => {
    setLoadingRadio(true);
    const content = await fetchPitWallMessage(context);
    setRadioMessage(content);
    setLoadingRadio(false);
  };

  const playBeep = () => {
    if (!audioCtxRef.current) {
      audioCtxRef.current = new (window.AudioContext || (window as any).webkitAudioContext)();
    }
    const ctx = audioCtxRef.current;
    if (ctx.state === 'suspended') ctx.resume();

    const osc = ctx.createOscillator();
    const gain = ctx.createGain();

    osc.connect(gain);
    gain.connect(ctx.destination);

    osc.type = 'square';
    osc.frequency.setValueAtTime(440, ctx.currentTime);
    osc.frequency.exponentialRampToValueAtTime(880, ctx.currentTime + 0.1);
    
    gain.gain.setValueAtTime(0.1, ctx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.01, ctx.currentTime + 0.5);

    osc.start();
    osc.stop(ctx.currentTime + 0.5);
  };

  const startTimer = () => {
    if (timerState === 'idle' || timerState === 'completed') {
      if (sessionType === 'focus') getRadioMessage('focus_start');
      else if (sessionType === 'shortBreak') getRadioMessage('break_start');
      else if (sessionType === 'longBreak') getRadioMessage('long_break_start');
      
      // If restarting from completed, reset time
      if (timeLeft === 0) resetTimer();
    }
    setTimerState('running');
  };

  const pauseTimer = () => setTimerState('paused');
  
  const resetTimer = () => {
    setTimerState('idle');
    const newTime = sessionType === 'focus' ? WORK_TIME : (sessionType === 'shortBreak' ? SHORT_BREAK : LONG_BREAK);
    setTimeLeft(newTime);
    setTotalDuration(newTime);
  };

  const switchSession = (type: SessionType) => {
    setSessionType(type);
    setTimerState('idle');
    const newTime = type === 'focus' ? WORK_TIME : (type === 'shortBreak' ? SHORT_BREAK : LONG_BREAK);
    setTimeLeft(newTime);
    setTotalDuration(newTime);
    setRadioMessage(null);
  };

  // Helpers for display
  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  const formatClock = (date: Date) => {
    const options: Intl.DateTimeFormatOptions = { 
        hour12: false, 
        hour: '2-digit', 
        minute: '2-digit', 
        second: '2-digit' 
    };
    
    if (selectedTrack) {
        options.timeZone = selectedTrack.timezone;
    }

    return date.toLocaleTimeString('en-US', options);
  };

  // RPM Logic
  const progress = totalDuration > 0 ? (totalDuration - timeLeft) / totalDuration : 0;

  return (
    <div className="min-h-screen w-full flex items-center justify-center p-4 bg-gradient-to-br from-slate-950 via-slate-900 to-black relative overflow-hidden">
      
      {/* Background Ambience */}
      <div className="fixed top-0 left-0 w-full h-full pointer-events-none -z-10 bg-radial-gradient"></div>

      {/* Main Container */}
      <div className="w-full max-w-3xl bg-[#1a1a1a] rounded-3xl shadow-2xl border-[6px] border-[#2a2a2a] overflow-hidden relative flex flex-col max-h-[90vh]">
        
        {/* Carbon Fiber Texture Overlay */}
        <div className="absolute inset-0 opacity-10 pointer-events-none z-0" style={{
            backgroundImage: `radial-gradient(circle, #000 1px, transparent 1px)`,
            backgroundSize: '4px 4px'
        }}></div>

        {/* Top Header */}
        <div className="relative z-10 bg-[#111] p-4 flex justify-between items-center border-b border-slate-700 shrink-0">
          <div className="flex items-center gap-3">
             <div className="w-12 h-12 rounded-lg bg-red-600 flex items-center justify-center shadow-[0_0_15px_rgba(220,38,38,0.5)]">
                <span className="text-white font-bold text-2xl font-digital italic tracking-tighter">F1</span>
             </div>
             <div className="flex flex-col">
                <h1 className="text-xl font-bold tracking-widest text-white uppercase hidden sm:block leading-none">Grand Prix</h1>
                <span className="text-xs text-slate-400 tracking-wider">OFFICIAL TIMING</span>
             </div>
          </div>

          <div className="flex gap-2">
            <button 
              onClick={() => setShowSchedule(true)}
              className="px-3 py-1 rounded bg-slate-800 text-slate-400 hover:text-white hover:bg-slate-700 transition-colors border border-slate-700 text-xs md:text-sm font-bold uppercase"
            >
              <span className="hidden md:inline">Calendar</span> 📅
            </button>
            <div className="flex bg-slate-800 rounded-lg p-1">
                <button 
                onClick={() => setMode('clock')}
                className={`px-3 py-1 rounded md:text-sm text-xs font-bold uppercase transition-colors ${mode === 'clock' ? 'bg-slate-600 text-white' : 'text-slate-400 hover:text-white'}`}
                >
                Clock
                </button>
                <button 
                onClick={() => setMode('pomodoro')}
                className={`px-3 py-1 rounded md:text-sm text-xs font-bold uppercase transition-colors ${mode === 'pomodoro' ? 'bg-red-600 text-white' : 'text-slate-400 hover:text-white'}`}
                >
                Timer
                </button>
            </div>
          </div>
        </div>

        {/* Main Display Area */}
        <div className="relative z-10 p-6 md:p-8 flex flex-col items-center gap-6 overflow-y-auto custom-scrollbar">
          
          {/* Mode: Clock */}
          {mode === 'clock' && (
            <div className="flex flex-col items-center justify-center w-full animate-in fade-in zoom-in duration-300">
              <span className="text-slate-400 tracking-[0.3em] text-xs md:text-sm mb-2 uppercase text-center">
                {selectedTrack ? `${selectedTrack.name.toUpperCase()}` : 'LOCAL TIME'}
              </span>
              
              <div className="text-6xl md:text-8xl lg:text-9xl font-digital text-white drop-shadow-[0_0_10px_rgba(255,255,255,0.3)] tracking-wider tabular-nums mb-8 text-center">
                {formatClock(currentTime)}
              </div>

              {/* Track Selector & Telemetry */}
              <div className="w-full max-w-md flex flex-col gap-6 items-center">
                  <div className="w-full flex flex-col gap-2">
                      <label className="text-xs text-slate-500 uppercase tracking-widest text-center">Select Circuit Timezone</label>
                      <select 
                        className="bg-slate-800 text-white border border-slate-600 rounded p-3 text-sm focus:outline-none focus:border-red-500 w-full"
                        onChange={(e) => {
                            if (e.target.value === 'local') setSelectedTrack(null);
                            else setSelectedTrack(TRACKS.find(t => t.id === e.target.value) || null);
                        }}
                        value={selectedTrack?.id || 'local'}
                      >
                          <option value="local">Local Time (My Location)</option>
                          {TRACKS.map(track => (
                              <option key={track.id} value={track.id}>{track.country} - {track.name}</option>
                          ))}
                      </select>
                  </div>

                  <div className="w-full pt-4 border-t border-slate-700/50">
                    <TelemetryData />
                  </div>
              </div>
            </div>
          )}

          {/* Mode: Pomodoro */}
          {mode === 'pomodoro' && (
            <div className="w-full flex flex-col items-center gap-6 animate-in fade-in zoom-in duration-300">
              
              <RpmBar progress={progress} isActive={timerState === 'running'} />

              {/* Session Types */}
              <div className="flex gap-2 md:gap-4 flex-wrap justify-center">
                <button
                    onClick={() => switchSession('focus')}
                    disabled={timerState === 'running'}
                    className={`px-4 py-2 text-xs md:text-sm font-bold uppercase tracking-wider border rounded transition-all
                      ${sessionType === 'focus' 
                        ? 'border-green-500 bg-green-500/10 text-green-500 shadow-[0_0_10px_rgba(34,197,94,0.3)]' 
                        : 'border-slate-700 text-slate-500 hover:border-slate-500'
                      }
                    `}
                  >
                    Grand Prix
                  </button>
                  <button
                    onClick={() => switchSession('shortBreak')}
                    disabled={timerState === 'running'}
                    className={`px-4 py-2 text-xs md:text-sm font-bold uppercase tracking-wider border rounded transition-all
                      ${sessionType === 'shortBreak' 
                        ? 'border-yellow-500 bg-yellow-500/10 text-yellow-500 shadow-[0_0_10px_rgba(234,179,8,0.3)]' 
                        : 'border-slate-700 text-slate-500 hover:border-slate-500'
                      }
                    `}
                  >
                    Pit Stop
                  </button>
                  <button
                    onClick={() => switchSession('longBreak')}
                    disabled={timerState === 'running'}
                    className={`px-4 py-2 text-xs md:text-sm font-bold uppercase tracking-wider border rounded transition-all
                      ${sessionType === 'longBreak' 
                        ? 'border-red-500 bg-red-500/10 text-red-500 shadow-[0_0_10px_rgba(239,68,68,0.3)]' 
                        : 'border-slate-700 text-slate-500 hover:border-slate-500'
                      }
                    `}
                  >
                    Red Flag
                  </button>
              </div>

              {/* Digital Timer */}
              <div className={`
                text-7xl md:text-9xl font-digital tracking-widest transition-colors duration-300 tabular-nums
                ${timerState === 'paused' ? 'text-yellow-400 animate-pulse' : 'text-white'}
                ${timerState === 'completed' ? 'text-green-400' : ''}
              `}>
                {formatTime(timeLeft)}
              </div>

              {/* Controls */}
              <div className="grid grid-cols-3 gap-4 w-full max-w-sm">
                 <button 
                  onClick={timerState === 'running' ? pauseTimer : startTimer}
                  className={`
                    col-span-2 py-4 rounded-xl font-bold text-xl uppercase tracking-wider border-b-4 active:border-b-0 active:translate-y-1 transition-all
                    ${timerState === 'running' 
                      ? 'bg-yellow-500 border-yellow-700 text-black hover:bg-yellow-400' 
                      : 'bg-green-600 border-green-800 text-white hover:bg-green-500 shadow-[0_0_20px_rgba(22,163,74,0.4)]'
                    }
                  `}
                 >
                   {timerState === 'running' ? 'Box Box' : timerState === 'paused' ? 'Push' : 'Lights Out'}
                 </button>
                 
                 <button 
                  onClick={resetTimer}
                  className="bg-slate-700 border-b-4 border-slate-900 text-white rounded-xl font-bold uppercase hover:bg-slate-600 active:border-b-0 active:translate-y-1 transition-all"
                 >
                   Abort
                 </button>
              </div>

            </div>
          )}
        </div>

        {/* Footer / Radio Area */}
        <div className="relative z-20 shrink-0">
             <PitWall content={radioMessage} loading={loadingRadio} />
        </div>

        {/* Schedule Modal/Overlay */}
        {showSchedule && (
          <div className="absolute inset-0 z-50 bg-slate-900/95 backdrop-blur-sm flex flex-col p-6 animate-in fade-in slide-in-from-bottom-10 duration-200">
            <div className="flex justify-between items-center mb-6 border-b border-slate-700 pb-4">
               <h2 className="text-2xl font-bold text-white uppercase tracking-wider flex items-center gap-2">
                 <span className="text-red-600">▌</span> Race Calendar
               </h2>
               <button onClick={() => setShowSchedule(false)} className="text-slate-400 hover:text-white p-2">✕ CLOSE</button>
            </div>
            
            <div className="overflow-y-auto custom-scrollbar flex-grow pr-2">
               <div className="space-y-3">
                 {SCHEDULE.map((item) => (
                   <div key={item.round} className="flex items-center bg-slate-800 rounded-lg p-3 border border-slate-700 hover:border-red-500/50 transition-colors">
                      <div className="w-12 h-12 bg-slate-900 rounded flex flex-col items-center justify-center border border-slate-700 mr-4 shrink-0">
                         <span className="text-[10px] text-slate-500 uppercase">RND</span>
                         <span className="text-xl font-bold text-white font-digital">{item.round}</span>
                      </div>
                      <div className="flex-grow">
                         <div className="text-red-500 text-xs font-bold uppercase mb-1">{item.date}</div>
                         <div className="text-white font-bold">{item.gpName}</div>
                         <div className="text-slate-500 text-xs">{item.circuit}</div>
                      </div>
                   </div>
                 ))}
               </div>
            </div>
          </div>
        )}

      </div>
    </div>
  );
};

export default App;
