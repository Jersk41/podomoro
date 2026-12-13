import { Sparkles } from 'lucide-react';
import { usePomodoroStore } from '../store/usePomodoroStore';

const REMINDERS = [
  "Did you review the AI's diff line by line? Don't let a sneaky bug slide in.",
  "Context window feeling full? Clear the chat or restart to keep the vibe crisp.",
  "Check the imports. The AI loves to invent packages that don't exist.",
  "Hydrate. Vibe coding requires high fluid intake for maximum focus.",
  "Stand up and stretch. Your spine isn't made of code.",
  "Refactor that logic now before the AI builds a cathedral of tech debt on top of it.",
  "The AI is a tool, you are the architect. Stay in control.",
];

export const SanityReminders = () => {
  const { mode, isRunning } = usePomodoroStore();

  // Show a random reminder every time we enter a break or long break
  // For simplicity in this demo, we'll just cycle them or pick based on current minute
  // eslint-disable-next-line react-hooks/purity -- sengaja bergantung pada waktu saat render
  const reminderIndex = Math.floor(Date.now() / (1000 * 60)) % REMINDERS.length;
  const currentReminder = REMINDERS[reminderIndex];

  if (mode === 'focus' && isRunning) return null;

  return (
    <div className="w-full max-w-xl mx-auto mt-8 px-6 py-4 bg-white/5 border border-white/5 rounded-2xl flex items-center gap-4 text-text/60 animate-in fade-in slide-in-from-top-4">
      <div className="flex-shrink-0">
        <Sparkles size={18} className="text-focus" />
      </div>
      <p className="text-sm italic leading-relaxed">
        {currentReminder}
      </p>
    </div>
  );
};
