import type { RefObject } from "react";
import { Camera, Mic, Paperclip, Send } from "lucide-react";
import { ChatMessage } from "../components/ChatMessage";
import { presetQuestions } from "../data/mockData";
import type { ChatEntry } from "../types";

export function ChatPage({
  input,
  setInput,
  messages,
  loading,
  onSend,
  onPreset,
  onAction,
  chatEndRef,
}: {
  input: string;
  setInput: (value: string) => void;
  messages: ChatEntry[];
  loading: boolean;
  onSend: () => void;
  onPreset: (prompt: string) => void;
  onAction: (label: string, feedback: string, type?: string) => void;
  chatEndRef: RefObject<HTMLDivElement | null>;
}) {
  return (
    <div className="flex min-h-full flex-col">
      <header className="mb-4">
        <h1 className="text-xl font-black tracking-normal">问薯光</h1>
        <p className="mt-1 text-xs font-medium text-slate-500">账户诊断、规则解释、投放建议</p>
      </header>
      <div className="mb-3 flex gap-2 overflow-x-auto pb-1">
        {presetQuestions.map((question) => (
          <button key={question} onClick={() => onPreset(question)} className="shrink-0 rounded-full bg-white px-3 py-2 text-xs font-bold text-slate-700 shadow-sm">
            {question}
          </button>
        ))}
      </div>
      <div className="flex-1 space-y-4">
        {messages.map((entry) => (
          <ChatMessage key={entry.id} entry={entry} onAction={onAction} />
        ))}
        {loading ? (
          <div className="flex gap-2">
            <div className="mt-1 flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-shuguang-red text-white">AI</div>
            <div className="rounded-2xl bg-white px-4 py-3 text-sm font-semibold text-slate-600 shadow-sm">
              薯光正在分析账户数据、审核状态和近 7 日投放表现…
            </div>
          </div>
        ) : null}
        <div ref={chatEndRef} />
      </div>
      <div className="sticky bottom-0 -mx-4 mt-4 border-t border-slate-200 bg-shuguang-mist px-4 pb-2 pt-3">
        <div className="mb-2 flex gap-2">
          <button className="flex h-9 flex-1 items-center justify-center gap-1 rounded-full bg-white text-xs font-bold text-slate-600 shadow-sm">
            <Mic size={15} />
            语音
          </button>
          <button className="flex h-9 flex-1 items-center justify-center gap-1 rounded-full bg-white text-xs font-bold text-slate-600 shadow-sm">
            <Camera size={15} />
            截图
          </button>
          <button className="flex h-9 flex-1 items-center justify-center gap-1 rounded-full bg-white text-xs font-bold text-slate-600 shadow-sm">
            <Paperclip size={15} />
            素材
          </button>
        </div>
        <div className="flex items-center gap-2 rounded-2xl bg-white p-2 shadow-sm">
          <input
            value={input}
            onChange={(event) => setInput(event.target.value)}
            onKeyDown={(event) => {
              if (event.key === "Enter") onSend();
            }}
            placeholder="输入投放问题，例如：为什么今天没消耗？"
            className="min-w-0 flex-1 bg-transparent px-2 text-sm outline-none placeholder:text-slate-400"
          />
          <button disabled={loading} onClick={onSend} className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-shuguang-red text-white disabled:opacity-60">
            <Send size={18} />
          </button>
        </div>
      </div>
    </div>
  );
}
