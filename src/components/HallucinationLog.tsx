import { useState } from 'react';
import { Ghost, X, Plus, Clock } from 'lucide-react';
import { usePomodoroStore } from '../store/usePomodoroStore';

export const HallucinationLog = () => {
  const { hallucinationLogs, addHallucination, removeHallucination } = usePomodoroStore();
  const [newLog, setNewLog] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (newLog.trim()) {
      addHallucination(newLog.trim());
      setNewLog('');
    }
  };

  const formatTime = (ts: number) => {
    return new Date(ts).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
  };

  return (
    <div className="w-full max-w-xl mx-auto mt-16 p-8 frosted-glass rounded-3xl">
      <div className="flex items-center gap-3 mb-6">
        <Ghost size={24} className="text-break opacity-70" />
        <h2 className="text-xl font-medium tracking-tight text-text">Hallucination Wall of Shame</h2>
      </div>

      <form onSubmit={handleSubmit} className="relative mb-8 group">
        <input
          type="text"
          value={newLog}
          onChange={(e) => setNewLog(e.target.value)}
          placeholder="Log a fresh AI hallucination..."
          className="w-full bg-surface/50 border border-white/5 rounded-xl px-4 py-3 pr-12 focus:outline-none focus:border-break/30 focus:ring-1 focus:ring-break/20 transition-all text-sm placeholder:text-text-muted/40"
        />
        <button
          type="submit"
          className="absolute right-2 top-1/2 -translate-y-1/2 p-2 rounded-lg hover:bg-break hover:text-bg text-text-muted transition-all"
        >
          <Plus size={18} />
        </button>
      </form>

      <div className="space-y-3 max-h-60 overflow-y-auto pr-2 custom-scrollbar">
        {hallucinationLogs.length === 0 ? (
          <div className="text-center py-8 text-text-muted/30 text-sm italic font-mono">
            No hallucinations yet. The AI is behaving (suspiciously).
          </div>
        ) : (
          hallucinationLogs.map((log) => (
            <div
              key={log.id}
              className="flex items-start gap-4 p-4 rounded-xl bg-white/5 border border-white/5 hover:border-white/10 transition-all group"
            >
              <div className="mt-1 flex-shrink-0">
                <Clock size={14} className="text-text-muted/40" />
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-sm text-text/80 break-words leading-relaxed">{log.text}</p>
                <span className="text-[10px] text-text-muted/40 uppercase font-mono tracking-wider">
                  {formatTime(log.timestamp)}
                </span>
              </div>
              <button
                onClick={() => removeHallucination(log.id)}
                className="opacity-0 group-hover:opacity-100 p-1 hover:text-break text-text-muted/40 transition-all"
              >
                <X size={14} />
              </button>
            </div>
          ))
        )}
      </div>
    </div>
  );
};
