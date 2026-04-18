import { Timer } from './components/Timer';
import { Controls } from './components/Controls';
import { PromptTracker } from './components/PromptTracker';
import { HallucinationLog } from './components/HallucinationLog';
import { SanityReminders } from './components/SanityReminders';
import { Stats } from './components/Stats';
import { Settings } from './components/Settings';
import { Coffee } from 'lucide-react';

function App() {
  return (
    <main className="min-h-screen py-12 px-6 flex flex-col items-center">
      <Settings />
      {/* Header */}
      <div className="mb-16 flex items-center gap-2 opacity-50 hover:opacity-100 transition-all cursor-default group">
        <Coffee size={20} className="text-focus group-hover:rotate-12 transition-transform" />
        <h1 className="text-sm font-mono tracking-widest uppercase">Vibe Coding Pomodoro</h1>
      </div>

      {/* Main Container */}
      <div className="w-full flex flex-col items-center">
        {/* Goal Section */}
        <PromptTracker />

        {/* Focus Mode Display */}
        <div className="mb-12">
          <Timer />
          <Controls />
        </div>

        {/* Break Reminders */}
        <SanityReminders />

        {/* Stats Section */}
        <Stats />

        {/* Hallucination Wall */}
        <HallucinationLog />
      </div>

      {/* Footer */}
      <footer className="mt-24 text-[10px] text-text-muted/40 font-mono tracking-tighter uppercase">
        Designed for Sanity in the Age of AI
      </footer>
    </main>
  );
}

export default App;
