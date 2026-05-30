import { BOT_AVATAR } from "@/lib/data";

export default function TypingIndicator() {
  return (
    <div className="flex items-center gap-2">
      <span className="text-2xl">{BOT_AVATAR}</span>
      <div className="flex items-center gap-1 bg-slate-700 px-4 py-3 rounded-2xl rounded-bl-sm">
        <span className="w-2 h-2 bg-slate-400 rounded-full animate-bounce" style={{ animationDelay: "0s" }} />
        <span className="w-2 h-2 bg-slate-400 rounded-full animate-bounce" style={{ animationDelay: "0.2s" }} />
        <span className="w-2 h-2 bg-slate-400 rounded-full animate-bounce" style={{ animationDelay: "0.4s" }} />
      </div>
    </div>
  );
}
