import { ClipboardList } from "lucide-react";
import type { AuditTicket, AuditTicketStatus } from "../types";
import { TicketProgressTimeline } from "./TicketProgressTimeline";

function statusClass(status: AuditTicketStatus) {
  if (status === "processing") return "bg-blue-50 text-blue-700";
  if (status === "need_user") return "bg-amber-50 text-amber-700";
  return "bg-emerald-50 text-emerald-700";
}

export function AuditTicketCard({
  ticket,
  expanded,
  onToggle,
  onSupplement,
  onCopy,
  onRework,
  onAsk,
}: {
  ticket: AuditTicket;
  expanded: boolean;
  onToggle: () => void;
  onSupplement: () => void;
  onCopy: () => void;
  onRework: () => void;
  onAsk: () => void;
}) {
  return (
    <article className="rounded-2xl bg-white p-4 shadow-sm">
      <div className="flex items-start justify-between gap-3">
        <div>
          <div className="flex items-center gap-2 text-shuguang-ink">
            <ClipboardList size={17} className="text-shuguang-red" />
            <h3 className="text-sm font-black">工单 {ticket.ticketNo}</h3>
          </div>
          <p className="mt-1 text-xs text-slate-500">{ticket.issueType}｜{ticket.relatedCreativeName}</p>
        </div>
        <span className={`shrink-0 rounded-full px-2 py-1 text-[11px] font-black ${statusClass(ticket.status)}`}>{ticket.statusText}</span>
      </div>
      <div className="mt-3 grid grid-cols-2 gap-2 text-[11px] text-slate-500">
        <p>更新：{ticket.lastUpdatedAt}</p>
        <p>{ticket.eta}</p>
      </div>
      <p className="mt-3 rounded-xl bg-slate-50 p-3 text-xs leading-5 text-slate-600">{ticket.summary}</p>
      <button onClick={onToggle} className="mt-3 h-9 w-full rounded-full bg-slate-100 text-xs font-bold text-slate-700">
        {expanded ? "收起详情" : "查看工单详情"}
      </button>
      {expanded ? (
        <div className="mt-3 space-y-3">
          <div className="rounded-xl bg-slate-50 p-3">
            <p className="mb-2 text-xs font-black text-slate-600">处理时间线</p>
            <TicketProgressTimeline timeline={ticket.timeline} />
          </div>
          <div className="rounded-xl bg-red-50 p-3 text-xs leading-5 text-slate-700">
            <p className="font-black text-shuguang-red">薯光助手已整理的信息</p>
            <p className="mt-2">账户名称：小薯美妆旗舰店</p>
            <p>问题类型：创意审核未通过</p>
            <p>相关计划：夏季防晒搜索推广</p>
            <p>相关创意：{ticket.relatedCreativeName}</p>
            <p>用户原始问题：为什么我的笔记审核没过？</p>
            <p className="mt-2 font-bold">AI 已排查项：</p>
            <p>1. 标题存在绝对化表达；</p>
            <p>2. 正文存在功效承诺；</p>
            <p>3. 图片疑似包含联系方式。</p>
            <p className="mt-2 font-bold">建议人工确认点：</p>
            <p>1. 当前创意是否可以修改后重提；</p>
            <p>2. 是否需要人工复核；</p>
            <p>3. 是否建议更换素材方向。</p>
          </div>
          <div className="grid grid-cols-2 gap-2">
            <button onClick={onSupplement} className="h-9 rounded-full bg-amber-50 text-xs font-bold text-amber-700">
              补充材料
            </button>
            <button onClick={onCopy} className="h-9 rounded-full bg-slate-100 text-xs font-bold text-slate-700">
              复制工单摘要
            </button>
            <button onClick={onRework} className="h-9 rounded-full bg-shuguang-red text-xs font-bold text-white">
              根据反馈修改素材
            </button>
            <button onClick={onAsk} className="h-9 rounded-full bg-slate-900 text-xs font-bold text-white">
              继续问薯光
            </button>
          </div>
        </div>
      ) : null}
    </article>
  );
}
