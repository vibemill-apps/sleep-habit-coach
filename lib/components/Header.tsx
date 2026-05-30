import { BOT_AVATAR } from "@/lib/data";

interface HeaderProps {
  onClear: () => void;
}

export default function Header({ onClear }: HeaderProps) {
  return (
    <div className="flex items-center justify-between px-4 py-4 border-b border-slate-600 bg-slate-800/60 backdrop-blur">
      <div className="flex items-center gap-3">
        <span className="text-3xl">{BOT_AVATAR}</span>
        <div>
          <h1 className="text-lg font-bold">Sleep Coach</h1>
          <p className="text-sm text-slate-400">
            Personalized sleep advice based on your life
          </p>
        </div>
      </div>
      <button
        onClick={onClear}
        className="px-3 py-1.5 text-sm bg-slate-700 hover:bg-slate-600 rounded-lg transition"
        title="Clear chat"
      >
        Clear
      </button>
    </div>
  );
}
