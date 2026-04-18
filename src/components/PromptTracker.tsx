import { Target } from 'lucide-react';
import { usePomodoroStore } from '../store/usePomodoroStore';

export const PromptTracker = () => {
  const { currentGoal, setGoal } = usePomodoroStore();

  return (
    <div className="w-full max-w-xl mx-auto mb-12">
      <div className="flex items-center gap-3 px-6 py-4 frosted-glass rounded-2xl">
        <Target size={20} className="text-focus opacity-70" />
        <input
          type="text"
          value={currentGoal}
          onChange={(e) => setGoal(e.target.value)}
          placeholder="What are we vibe-coding right now?"
          className="bg-transparent border-none outline-none text-lg text-text placeholder:text-text-muted/50 w-full"
        />
      </div>
      <div className="mt-2 text-center text-xs text-text-muted/60 uppercase tracking-widest font-mono">
        Current AI Objective
      </div>
    </div>
  );
};
