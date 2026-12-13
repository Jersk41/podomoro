import { useState, useEffect } from 'react';
import { Settings as SettingsIcon, X, Check } from 'lucide-react';
import { usePomodoroStore } from '../store/usePomodoroStore';

export const Settings = () => {
  const [isOpen, setIsOpen] = useState(false);
  const { 
    timeLeft,
    mode,
    focusDuration, 
    breakDuration, 
    longBreakDuration, 
    updateDuration,
    isRunning
  } = usePomodoroStore();

  const currentDuration = mode === 'focus' ? focusDuration : mode === 'break' ? breakDuration : longBreakDuration;
  const hasProgress = timeLeft !== currentDuration;
  const isSettingsDisabled = isRunning || hasProgress;

  const [durations, setDurations] = useState({
    focus: focusDuration / 60,
    break: breakDuration / 60,
    'long-break': longBreakDuration / 60,
  });

  // Sync internal state when store changes (e.g. from localstorage load)
  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect -- menyelaraskan state form dengan store
    setDurations({
      focus: focusDuration / 60,
      break: breakDuration / 60,
      'long-break': longBreakDuration / 60,
    });
  }, [focusDuration, breakDuration, longBreakDuration]);

  const handleChange = (mode: keyof typeof durations, value: string) => {
    const numValue = parseInt(value) || 0;
    setDurations(prev => ({ ...prev, [mode]: numValue }));
  };

  const handleSave = () => {
    updateDuration('focus', durations.focus * 60);
    updateDuration('break', durations.break * 60);
    updateDuration('long-break', durations['long-break'] * 60);
    setIsOpen(false);
  };

  return (
    <>
      <button
        onClick={() => !isSettingsDisabled && setIsOpen(true)}
        disabled={isSettingsDisabled}
        className={`fixed top-6 right-6 p-3 transition-all frosted-glass rounded-full z-20 ${
          isSettingsDisabled 
            ? 'opacity-20 cursor-not-allowed text-text-muted' 
            : 'text-text-muted hover:text-focus hover:bg-white/5'
        }`}
        title={isSettingsDisabled ? "Reset the timer to change settings" : "Settings"}
      >
        <SettingsIcon size={20} />
      </button>

      {isOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-bg/80 backdrop-blur-sm p-6">
          <div className="w-full max-w-sm frosted-glass rounded-3xl p-8 shadow-2xl animate-in zoom-in-95 duration-200">
            <div className="flex items-center justify-between mb-8">
              <h2 className="text-xl font-medium text-text">Timer Settings</h2>
              <button 
                onClick={() => setIsOpen(false)}
                className="p-2 text-text-muted hover:text-text"
              >
                <X size={20} />
              </button>
            </div>

            <div className="space-y-6">
              <div className="space-y-2">
                <label className="text-xs uppercase tracking-widest text-text-muted font-mono">Focus (min)</label>
                <input
                  type="number"
                  value={durations.focus}
                  onChange={(e) => handleChange('focus', e.target.value)}
                  className="w-full bg-white/5 border border-white/5 rounded-xl px-4 py-3 focus:outline-none focus:border-focus/50 transition-all font-mono"
                />
              </div>

              <div className="space-y-2">
                <label className="text-xs uppercase tracking-widest text-text-muted font-mono">Short Break (min)</label>
                <input
                  type="number"
                  value={durations.break}
                  onChange={(e) => handleChange('break', e.target.value)}
                  className="w-full bg-white/5 border border-white/5 rounded-xl px-4 py-3 focus:outline-none focus:border-break/50 transition-all font-mono"
                />
              </div>

              <div className="space-y-2">
                <label className="text-xs uppercase tracking-widest text-text-muted font-mono">Long Break (min)</label>
                <input
                  type="number"
                  value={durations['long-break']}
                  onChange={(e) => handleChange('long-break', e.target.value)}
                  className="w-full bg-white/5 border border-white/5 rounded-xl px-4 py-3 focus:outline-none focus:border-long-break/50 transition-all font-mono"
                />
              </div>
            </div>

            <button
              onClick={handleSave}
              className="w-full mt-10 bg-focus text-bg font-medium py-4 rounded-2xl flex items-center justify-center gap-2 hover:scale-[1.02] active:scale-[0.98] transition-all"
            >
              <Check size={20} /> Save Changes
            </button>
          </div>
        </div>
      )}
    </>
  );
};
