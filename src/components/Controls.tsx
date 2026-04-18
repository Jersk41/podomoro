import { Play, Pause, RotateCcw, Coffee, Zap, Moon } from 'lucide-react';
import { usePomodoroStore } from '../store/usePomodoroStore';
import type { PomodoroMode } from '../store/usePomodoroStore';

export const Controls = () => {
  const { 
    isRunning, 
    timeLeft,
    focusDuration,
    breakDuration,
    longBreakDuration,
    toggleTimer, 
    resetTimer, 
    mode, 
    setMode 
  } = usePomodoroStore();

  const handleModeChange = (newMode: PomodoroMode) => {
    setMode(newMode);
  };

  const currentDuration = mode === 'focus' ? focusDuration : mode === 'break' ? breakDuration : longBreakDuration;
  const hasProgress = timeLeft !== currentDuration;
  const isSwitchingDisabled = isRunning || hasProgress;

  return (
    <div className="flex flex-col items-center gap-8">
      {/* Mode Selectors */}
      <div className="flex gap-2 p-1 frosted-glass rounded-full relative">
        {isSwitchingDisabled && (
          <div className="absolute inset-0 z-10 cursor-not-allowed" title={isRunning ? "Pause the timer to change modes" : "Reset the timer to change modes"} />
        )}
        <button
          onClick={() => handleModeChange('focus')}
          disabled={isSwitchingDisabled}
          className={`flex items-center gap-2 px-4 py-2 rounded-full transition-all text-sm font-medium ${
            mode === 'focus' ? 'bg-focus text-bg' : 'text-text hover:bg-white/5'
          } ${isSwitchingDisabled ? 'opacity-30 cursor-not-allowed' : ''}`}
        >
          <Zap size={16} /> Focus
        </button>
        <button
          onClick={() => handleModeChange('break')}
          disabled={isSwitchingDisabled}
          className={`flex items-center gap-2 px-4 py-2 rounded-full transition-all text-sm font-medium ${
            mode === 'break' ? 'bg-break text-bg' : 'text-text hover:bg-white/5'
          } ${isSwitchingDisabled ? 'opacity-30 cursor-not-allowed' : ''}`}
        >
          <Coffee size={16} /> Break
        </button>
        <button
          onClick={() => handleModeChange('long-break')}
          disabled={isSwitchingDisabled}
          className={`flex items-center gap-2 px-4 py-2 rounded-full transition-all text-sm font-medium ${
            mode === 'long-break' ? 'bg-long-break text-bg' : 'text-text hover:bg-white/5'
          } ${isSwitchingDisabled ? 'opacity-30 cursor-not-allowed' : ''}`}
        >
          <Moon size={16} /> Long Break
        </button>
      </div>

      {/* Main Controls */}
      <div className="flex items-center gap-6">
        <button
          onClick={resetTimer}
          className="p-3 text-text-muted hover:text-text hover:bg-white/5 rounded-full transition-all"
          title="Reset Timer"
        >
          <RotateCcw size={24} />
        </button>
        
        <button
          onClick={toggleTimer}
          className={`p-6 rounded-full transition-all transform hover:scale-105 ${
            mode === 'focus' ? 'bg-focus' : mode === 'break' ? 'bg-break' : 'bg-long-break'
          } text-bg shadow-xl`}
        >
          {isRunning ? <Pause size={32} fill="currentColor" /> : <Play size={32} fill="currentColor" className="ml-1" />}
        </button>
        
        <div className="w-12" /> {/* Spacer for balance if needed */}
      </div>
    </div>
  );
};
