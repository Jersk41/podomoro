import { useEffect } from 'react';
import { usePomodoroStore } from '../store/usePomodoroStore';

export const Timer = () => {
  const { timeLeft, tick, mode } = usePomodoroStore();
  
  useEffect(() => {
    const timer = setInterval(() => {
      tick();
    }, 1000);
    return () => clearInterval(timer);
  }, [tick]);

  const minutes = Math.floor(timeLeft / 60);
  const seconds = timeLeft % 60;
  
  const modeColor = {
    focus: 'text-focus',
    break: 'text-break',
    'long-break': 'text-long-break',
  }[mode];

  return (
    <div className="flex flex-col items-center justify-center p-8">
      <div className={`timer-text text-8xl sm:text-9xl ${modeColor} drop-shadow-lg`}>
        {minutes.toString().padStart(2, '0')}:{seconds.toString().padStart(2, '0')}
      </div>
      <div className="mt-4 text-text-muted uppercase tracking-widest text-sm font-medium">
        {mode.replace('-', ' ')} mode
      </div>
    </div>
  );
};
