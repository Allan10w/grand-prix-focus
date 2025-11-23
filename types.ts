
export type TimerMode = 'clock' | 'pomodoro';

export type PomodoroState = 'idle' | 'running' | 'paused' | 'completed';

export type SessionType = 'focus' | 'shortBreak' | 'longBreak';

export interface F1Content {
  type: 'fact' | 'quote' | 'strategy' | 'rant' | 'trivia';
  text: string;
  source?: string;
}

export interface TimerSettings {
  focusDuration: number; // in minutes
  shortBreakDuration: number;
  longBreakDuration: number;
}

export interface Track {
  id: string;
  name: string;
  country: string;
  timezone: string;
}

export interface ScheduleItem {
  round: number;
  date: string;
  gpName: string;
  circuit: string;
}
