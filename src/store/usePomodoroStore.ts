import { create } from 'zustand';
import { persist } from 'zustand/middleware';

export type PomodoroMode = 'focus' | 'break' | 'long-break';

interface HallucinationLog {
  id: string;
  timestamp: number;
  text: string;
}

interface PomodoroState {
  timeLeft: number;
  isRunning: boolean;
  mode: PomodoroMode;
  sessionsCompleted: number;
  totalFocusMinutes: number;
  currentGoal: string;
  hallucinationLogs: HallucinationLog[];
  
  // Settings
  focusDuration: number;
  breakDuration: number;
  longBreakDuration: number;
  
  // Actions
  tick: () => void;
  toggleTimer: () => void;
  setMode: (mode: PomodoroMode) => void;
  resetTimer: () => void;
  setGoal: (goal: string) => void;
  addHallucination: (text: string) => void;
  removeHallucination: (id: string) => void;
  completeSession: () => void;
  updateDuration: (mode: PomodoroMode, seconds: number) => void;
}

const MODES: Record<PomodoroMode, number> = {
  focus: 25 * 60,
  break: 5 * 60,
  'long-break': 15 * 60,
};

export const usePomodoroStore = create<PomodoroState>()(
  persist(
    (set, get) => ({
      timeLeft: MODES.focus,
      isRunning: false,
      mode: 'focus',
      sessionsCompleted: 0,
      totalFocusMinutes: 0,
      currentGoal: '',
      hallucinationLogs: [],
      
      focusDuration: 25 * 60,
      breakDuration: 5 * 60,
      longBreakDuration: 15 * 60,

      tick: () => {
        const { timeLeft, isRunning, completeSession } = get();
        if (!isRunning) return;
        
        if (timeLeft <= 0) {
          completeSession();
          return;
        }
        
        set({ timeLeft: timeLeft - 1 });
      },

      toggleTimer: () => set((state) => ({ isRunning: !state.isRunning })),

      setMode: (mode) => {
        const duration = mode === 'focus' ? get().focusDuration : mode === 'break' ? get().breakDuration : get().longBreakDuration;
        set({ mode, timeLeft: duration, isRunning: false });
      },

      resetTimer: () => {
        const { mode, focusDuration, breakDuration, longBreakDuration } = get();
        const duration = mode === 'focus' ? focusDuration : mode === 'break' ? breakDuration : longBreakDuration;
        set({ timeLeft: duration, isRunning: false });
      },

      setGoal: (currentGoal) => set({ currentGoal }),

      addHallucination: (text) => set((state) => ({
        hallucinationLogs: [
          { id: crypto.randomUUID(), timestamp: Date.now(), text },
          ...state.hallucinationLogs
        ]
      })),

      removeHallucination: (id) => set((state) => ({
        hallucinationLogs: state.hallucinationLogs.filter(log => log.id !== id)
      })),

      completeSession: () => {
        const { mode, sessionsCompleted, totalFocusMinutes, focusDuration } = get();
        
        if (mode === 'focus') {
          set({
            sessionsCompleted: sessionsCompleted + 1,
            totalFocusMinutes: totalFocusMinutes + Math.floor(focusDuration / 60),
            mode: 'break',
            timeLeft: get().breakDuration,
            isRunning: false,
          });
        } else {
          set({
            mode: 'focus',
            timeLeft: get().focusDuration,
            isRunning: false,
          });
        }
      },

      updateDuration: (mode, seconds) => {
        const isCurrentMode = get().mode === mode;
        const updates: Partial<PomodoroState> = {};

        if (mode === 'focus') updates.focusDuration = seconds;
        if (mode === 'break') updates.breakDuration = seconds;
        if (mode === 'long-break') updates.longBreakDuration = seconds;

        if (isCurrentMode) {
          updates.timeLeft = seconds;
          updates.isRunning = false;
        }

        set(updates);
      },
    }),
    {
      name: 'vibe-coding-pomodoro-storage',
      partialize: (state) => ({
        sessionsCompleted: state.sessionsCompleted,
        totalFocusMinutes: state.totalFocusMinutes,
        hallucinationLogs: state.hallucinationLogs,
        currentGoal: state.currentGoal,
        focusDuration: state.focusDuration,
        breakDuration: state.breakDuration,
        longBreakDuration: state.longBreakDuration,
      }),
    }
  )
);
