import { Bot, UserRound } from "lucide-react";
import type { ChatEntry } from "../types";
import { DiagnosisCard } from "./DiagnosisCard";

export function ChatMessage({
  entry,
  onAction,
}: {
  entry: ChatEntry;
  onAction: (label: string, feedback: string, type?: string) => void;
}) {
  const isUser = entry.role === "user";
  return (
    <div className={`flex gap-2 ${isUser ? "justify-end" : "justify-start"}`}>
      {!isUser ? (
        <div className="mt-1 flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-shuguang-red text-white">
          <Bot size={17} />
        </div>
      ) : null}
      <div className={isUser ? "max-w-[78%]" : "max-w-[86%]"}>
        {isUser ? (
          <div className="rounded-2xl rounded-tr-md bg-shuguang-red px-4 py-3 text-sm font-medium leading-5 text-white shadow-lift">
            {entry.text}
          </div>
        ) : entry.response ? (
          <DiagnosisCard response={entry.response} onAction={onAction} />
        ) : null}
      </div>
      {isUser ? (
        <div className="mt-1 flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-white text-slate-500 shadow-sm">
          <UserRound size={17} />
        </div>
      ) : null}
    </div>
  );
}
