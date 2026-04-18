import { BarChart3, Clock, Zap } from 'lucide-react';
import { usePomodoroStore } from '../store/usePomodoroStore';

export const Stats = () => {
  const { sessionsCompleted, totalFocusMinutes } = usePomodoroStore();

  return (
    <div className="flex gap-12 mt-12 p-6 frosted-glass rounded-3xl border-white/5">
      <div className="flex flex-col items-center">
        <div className="flex items-center gap-2 text-text-muted text-xs uppercase tracking-tighter mb-1">
          <Zap size={14} className="text-focus" /> Sessions
        </div>
        <div className="text-2xl font-mono text-text">{sessionsCompleted}</div>
      </div>
      
      <div className="w-[1px] bg-white/10" />

      <div className="flex flex-col items-center">
        <div className="flex items-center gap-2 text-text-muted text-xs uppercase tracking-tighter mb-1">
          <Clock size={14} className="text-long-break" /> Focus Time
        </div>
        <div className="text-2xl font-mono text-text">
          {totalFocusMinutes} <span className="text-sm font-sans text-text-muted">min</span>
        </div>
      </div>
      
      <div className="w-[1px] bg-white/10" />

      <div className="flex flex-col items-center">
        <div className="flex items-center gap-2 text-text-muted text-xs uppercase tracking-tighter mb-1">
          <BarChart3 size={14} className="text-break" /> Vibe Level
        </div>
        <div className="text-2xl font-mono text-text italic">
          {sessionsCompleted > 10 ? 'Elite' : sessionsCompleted > 5 ? 'Vibing' : 'Chilling'}
        </div>
      </div>
    </div>
  );
};
