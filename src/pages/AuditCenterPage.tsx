import type { Dispatch, SetStateAction } from "react";
import { useMemo, useState } from "react";
import { BadgeCheck, UploadCloud } from "lucide-react";
import { AuditSegmentedTabs } from "../components/AuditSegmentedTabs";
import { AuditStatusCard } from "../components/AuditStatusCard";
import { AuditTicketCard } from "../components/AuditTicketCard";
import { ComplianceResultCard } from "../components/ComplianceResultCard";
import { RejectionReasonCard } from "../components/RejectionReasonCard";
import { ReworkSuggestionCard } from "../components/ReworkSuggestionCard";
import type { AuditItem, AuditTabKey, AuditTicket, PageKey } from "../types";

function nowText() {
  return "刚刚";
}

function createReviewingAudit(): AuditItem {
  const id = `${Math.floor(2000 + Math.random() * 8000)}`;
  return {
    id,
    creativeName: `创意 ${id}｜合规版精华笔记`,
    planName: "新品精华种草",
    submittedAt: nowText(),
    status: "reviewing",
    statusText: "审核中",
    eta: "预计 30 分钟内完成",
    lastUpdatedAt: nowText(),
    riskTags: ["已预检", "低风险"],
    rejectionReasons: [],
    contributionText: "新提交创意，等待审核完成后进入投放。",
    originalText: "7 天彻底改善暗沉",
    suggestedText: "连续使用后，感觉肤色状态更稳定",
    prechecked: true,
  };
}

function createManualTicket(item?: AuditItem): AuditTicket {
  const id = `${Math.floor(3000 + Math.random() * 6000)}`;
  return {
    id: `ticket-${id}`,
    ticketNo: `#A${id}`,
    issueType: item ? "人工复核申请" : "素材规则确认",
    relatedCreativeId: item?.id ?? "1024",
    relatedCreativeName: item ? `创意 ${item.id}` : "创意 1024",
    status: "processing",
    statusText: "客服处理中",
    lastUpdatedAt: nowText(),
    eta: "预计 15 分钟内响应",
    summary: item ? `已为 ${item.creativeName} 整理驳回原因和人工复核说明。` : "已根据预检风险整理素材规则确认工单。",
    timeline: ["已提交", "薯光助手已整理问题摘要", "客服处理中"],
    needUserAction: false,
  };
}

export function AuditCenterPage({
  activeTab,
  onTabChange,
  auditItems,
  setAuditItems,
  auditTickets,
  setAuditTickets,
  highlightedIds,
  selectedReasonId,
  selectedSuggestionId,
  prechecked,
  setPrechecked,
  rewritten,
  onRewrite,
  onToast,
  onNavigate,
  feedbackHint,
  setFeedbackHint,
  demoStep,
}: {
  activeTab: AuditTabKey;
  onTabChange: (tab: AuditTabKey) => void;
  auditItems: AuditItem[];
  setAuditItems: Dispatch<SetStateAction<AuditItem[]>>;
  auditTickets: AuditTicket[];
  setAuditTickets: Dispatch<SetStateAction<AuditTicket[]>>;
  highlightedIds: string[];
  selectedReasonId?: string;
  selectedSuggestionId?: string;
  prechecked: boolean;
  setPrechecked: (value: boolean) => void;
  rewritten: string;
  onRewrite: () => void;
  onToast: (message: string) => void;
  onNavigate: (page: PageKey) => void;
  feedbackHint: string;
  setFeedbackHint: (message: string) => void;
  demoStep: string;
}) {
  const [reasonId, setReasonId] = useState(selectedReasonId ?? "");
  const [suggestionId, setSuggestionId] = useState(selectedSuggestionId ?? "");
  const [appliedIds, setAppliedIds] = useState<string[]>([]);
  const [expandedTicketIds, setExpandedTicketIds] = useState<string[]>(["ticket-1024"]);
  const [resubmitTarget, setResubmitTarget] = useState<AuditItem | null>(null);
  const [precheckLoading, setPrecheckLoading] = useState(false);

  const activeReasonId = selectedReasonId || reasonId;
  const activeSuggestionId = selectedSuggestionId || suggestionId;

  const stats = useMemo(() => {
    const rejected = auditItems.filter((item) => item.status === "rejected").length;
    const reviewing = auditItems.filter((item) => item.status === "reviewing").length;
    const approved = auditItems.filter((item) => item.status === "approved").length;
    const needUser = auditTickets.filter((ticket) => ticket.needUserAction).length;
    return { rejected, reviewing, approved, needUser };
  }, [auditItems, auditTickets]);

  function submitAudit() {
    const next = createReviewingAudit();
    setAuditItems((items) => [next, ...items]);
    onTabChange("progress");
    onToast("已提交审核，可在审核进度中查看状态。");
  }

  function createTicket(item?: AuditItem) {
    const next = createManualTicket(item);
    setAuditTickets((tickets) => [next, ...tickets]);
    onTabChange("tickets");
    onToast("工单已提交，预计 15 分钟内响应");
  }

  function markReviewing(item: AuditItem) {
    setAuditItems((items) =>
      items.map((current) =>
        current.id === item.id
          ? { ...current, status: "reviewing", statusText: "审核中", eta: "预计 30 分钟内完成", lastUpdatedAt: nowText(), prechecked: true }
          : current
      )
    );
    onToast("已重新提交审核，可在审核进度中查看状态。");
  }

  function goPrecheckFromFeedback(message: string, item?: AuditItem) {
    if (item) {
      setAuditItems((items) => items.map((current) => (current.id === item.id ? { ...current, prechecked: true } : current)));
    }
    setPrechecked(true);
    setFeedbackHint(message);
    onTabChange("precheck");
    onToast(message);
  }

  return (
    <div className="space-y-4">
      <header>
        <h1 className="text-xl font-black tracking-normal">审核中心</h1>
        <p className="mt-1 text-xs font-medium leading-5 text-slate-500">预检、驳回修改、工单进度，一站式处理审核问题</p>
      </header>

      <section className="rounded-3xl bg-white p-4 shadow-soft">
        <div className="flex items-center gap-3">
          <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-red-50 text-shuguang-red">
            <BadgeCheck size={22} />
          </div>
          <div className="min-w-0 flex-1">
            <p className="text-sm font-black">审核待办</p>
            <p className="mt-1 text-xs text-slate-500">优先处理驳回创意和待补充材料工单</p>
          </div>
        </div>
        <div className="mt-4 grid grid-cols-4 gap-2">
          {[
            ["待修改", stats.rejected, "text-shuguang-red"],
            ["审核中", stats.reviewing, "text-blue-700"],
            ["已通过", stats.approved, "text-emerald-700"],
            ["待工单", stats.needUser, "text-amber-700"],
          ].map(([label, value, color]) => (
            <div key={label} className="rounded-2xl bg-slate-50 p-2 text-center">
              <p className={`text-lg font-black ${color}`}>{value}</p>
              <p className="text-[10px] font-bold text-slate-500">{label}</p>
            </div>
          ))}
        </div>
      </section>

      <AuditSegmentedTabs active={activeTab} onChange={onTabChange} />

      {activeTab === "precheck" ? (
        <section className="space-y-4">
          <div className={`rounded-3xl bg-white p-5 shadow-soft ${demoStep === "compliance" ? "ring-2 ring-shuguang-red" : ""}`}>
            <div className="flex h-36 flex-col items-center justify-center rounded-2xl border border-dashed border-red-200 bg-red-50/50 px-5 text-center">
              <UploadCloud className="text-shuguang-red" size={30} />
              <p className="mt-3 text-sm font-black">粘贴笔记链接 / 上传截图 / 上传素材</p>
              <p className="mt-1 text-xs leading-5 text-slate-500">提交审核前，薯光会先检查标题、正文、图片和联系方式风险。</p>
            </div>
            {feedbackHint ? <p className="mt-3 rounded-xl bg-emerald-50 px-3 py-2 text-xs font-bold text-emerald-700">{feedbackHint}</p> : null}
            {precheckLoading ? <p className="mt-3 rounded-xl bg-slate-900 px-3 py-2 text-xs font-bold text-white">正在检查标题表达、功效承诺、站外导流风险……</p> : null}
            <button
              onClick={() => {
                setPrecheckLoading(true);
                setFeedbackHint("");
                window.setTimeout(() => {
                  setPrechecked(true);
                  setPrecheckLoading(false);
                  onToast("预检完成，建议修改后再提交");
                }, 720);
              }}
              className="mt-4 h-12 w-full rounded-full bg-shuguang-red text-sm font-black text-white shadow-lift disabled:opacity-60"
              disabled={precheckLoading}
            >
              {precheckLoading ? "预检中" : "开始预检"}
            </button>
          </div>
          {prechecked ? (
            <ComplianceResultCard
              rewritten={rewritten}
              onRewrite={onRewrite}
              onRecheck={() => {
                setPrechecked(true);
                setFeedbackHint("预检通过率提升，建议提交审核");
                onToast("预检通过率提升，建议提交审核");
              }}
              onSubmitReview={submitAudit}
              onTicket={() => createTicket()}
            />
          ) : null}
        </section>
      ) : null}

      {activeTab === "progress" ? (
        <section className="space-y-3">
          <div className="rounded-2xl bg-slate-900 p-4 text-white">
            <p className="text-xs font-bold text-white/70">当前审核概况</p>
            <p className="mt-2 text-sm font-semibold">{stats.rejected} 条驳回待修改，{stats.reviewing} 条审核中。建议优先处理创意 1024 和 1025。</p>
          </div>
          {auditItems.map((item) => (
            <div key={item.id} className="space-y-3">
              <AuditStatusCard
                item={item}
                highlighted={highlightedIds.includes(item.id)}
                onReason={() => setReasonId(item.id)}
                onRework={() => setSuggestionId(item.id)}
                onResubmit={() => {
                  if (!item.prechecked) setResubmitTarget(item);
                  else markReviewing(item);
                }}
                onTicket={() => createTicket(item)}
              />
              {activeReasonId === item.id ? (
                <RejectionReasonCard
                  item={item}
                  onExplain={() => onToast("薯光已解读驳回原因：建议优先处理强承诺和站外信息")}
                  onSuggest={() => setSuggestionId(item.id)}
                  onPrecheck={() => goPrecheckFromFeedback("已带入驳回原因，建议重新预检后提交。", item)}
                  onTicket={() => createTicket(item)}
                />
              ) : null}
              {activeSuggestionId === item.id ? (
                <ReworkSuggestionCard
                  item={item}
                  applied={appliedIds.includes(item.id)}
                  onUse={() => {
                    setAppliedIds((ids) => (ids.includes(item.id) ? ids : [...ids, item.id]));
                    onToast("已应用修改建议");
                  }}
                  onRegenerate={() => onToast("已重新生成一版更克制的合规表达")}
                  onPrecheck={() => goPrecheckFromFeedback("已根据 AI 修改建议生成预检任务，建议重新预检后提交。", item)}
                  onSubmit={() => {
                    if (!item.prechecked) setResubmitTarget(item);
                    else markReviewing(item);
                  }}
                />
              ) : null}
            </div>
          ))}
        </section>
      ) : null}

      {activeTab === "tickets" ? (
        <section className="space-y-3">
          {auditTickets.map((ticket) => (
            <AuditTicketCard
              key={ticket.id}
              ticket={ticket}
              expanded={expandedTicketIds.includes(ticket.id)}
              onToggle={() =>
                setExpandedTicketIds((ids) => (ids.includes(ticket.id) ? ids.filter((id) => id !== ticket.id) : [...ids, ticket.id]))
              }
              onSupplement={() => {
                setAuditTickets((tickets) =>
                  tickets.map((current) =>
                    current.id === ticket.id
                      ? { ...current, status: "processing", statusText: "客服处理中", needUserAction: false, timeline: [...current.timeline, "用户已补充材料"], lastUpdatedAt: nowText() }
                      : current
                  )
                );
                onToast("已补充材料，等待客服继续处理");
              }}
              onCopy={() => onToast("已复制工单摘要")}
              onRework={() => goPrecheckFromFeedback("已根据工单反馈生成修改建议，建议重新预检后提交。")}
              onAsk={() => onNavigate("chat")}
            />
          ))}
        </section>
      ) : null}

      {resubmitTarget ? (
        <div className="absolute inset-0 z-50 flex items-end bg-slate-950/30 p-4 backdrop-blur-[2px]">
          <div className="w-full rounded-3xl bg-white p-5 shadow-soft">
            <p className="text-base font-black">建议先完成重新预检</p>
            <p className="mt-2 text-sm leading-6 text-slate-600">建议先完成重新预检，降低再次驳回概率。</p>
            <div className="mt-4 grid grid-cols-2 gap-3">
              <button
                onClick={() => {
                  goPrecheckFromFeedback("已带入驳回原因，建议重新预检后提交。", resubmitTarget);
                  setResubmitTarget(null);
                }}
                className="h-11 rounded-full bg-shuguang-red text-sm font-bold text-white"
              >
                先预检
              </button>
              <button
                onClick={() => {
                  markReviewing(resubmitTarget);
                  setResubmitTarget(null);
                }}
                className="h-11 rounded-full bg-slate-900 text-sm font-bold text-white"
              >
                仍要提交
              </button>
            </div>
          </div>
        </div>
      ) : null}
    </div>
  );
}
