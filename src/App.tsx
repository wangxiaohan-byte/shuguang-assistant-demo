import { useEffect, useMemo, useRef, useState } from "react";
import { AppShell } from "./components/AppShell";
import { PhoneFrame } from "./components/PhoneFrame";
import { Toast } from "./components/Toast";
import { auditItems as defaultAuditItems, auditTickets as defaultAuditTickets, defaultAlertRecords, defaultWatchRules } from "./data/mockData";
import { askShuguang } from "./lib/shuguangEngine";
import { AuditCenterPage } from "./pages/AuditCenterPage";
import { ChatPage } from "./pages/ChatPage";
import { HomePage } from "./pages/HomePage";
import { ReportPage } from "./pages/ReportPage";
import { WatchPage } from "./pages/WatchPage";
import type { AlertRecord, AuditTabKey, AuditTicket, ChatEntry, PageKey, QuickAction, TabKey, WatchRule, WatchSheetKey } from "./types";

const compliantCopy =
  "最近换季皮肤状态不太稳定，我连续使用这款精华一段时间后，感觉肤色看起来更透亮，妆前状态也更服帖。适合想要改善暗沉感、追求日常稳定护理的人群参考。";

function uid(prefix: string) {
  return `${prefix}-${Date.now()}-${Math.random().toString(16).slice(2)}`;
}

export default function App() {
  const [page, setPage] = useState<PageKey>("home");
  const [input, setInput] = useState("");
  const [toast, setToast] = useState("");
  const [aiLoading, setAiLoading] = useState(false);
  const [prechecked, setPrechecked] = useState(false);
  const [rewritten, setRewritten] = useState("");
  const [watchEnabled, setWatchEnabled] = useState(true);
  const [watchRules, setWatchRules] = useState<WatchRule[]>(defaultWatchRules);
  const [alertRecords, setAlertRecords] = useState<AlertRecord[]>(defaultAlertRecords);
  const [watchSheet, setWatchSheet] = useState<WatchSheetKey>(null);
  const [balance, setBalance] = useState(1288);
  const [supportDays, setSupportDays] = useState(1.8);
  const [demoStep, setDemoStep] = useState("");
  const [confirmText, setConfirmText] = useState("");
  const [auditTab, setAuditTab] = useState<AuditTabKey>("precheck");
  const [auditItems, setAuditItems] = useState(defaultAuditItems);
  const [auditTickets, setAuditTickets] = useState(defaultAuditTickets);
  const [highlightedAuditIds, setHighlightedAuditIds] = useState<string[]>([]);
  const [selectedReasonId, setSelectedReasonId] = useState("");
  const [selectedSuggestionId, setSelectedSuggestionId] = useState("");
  const [auditFeedbackHint, setAuditFeedbackHint] = useState("");
  const chatEndRef = useRef<HTMLDivElement>(null);

  const [messages, setMessages] = useState<ChatEntry[]>([
    {
      id: "hello",
      role: "assistant",
      response: {
        intent: "值班开场",
        title: "薯光已接入账户值班",
        conclusion: "我会结合账户余额、计划状态、审核状态和素材规则，帮你快速定位投放问题。",
        evidence: ["今天账户有 3 个风险需要关注", "账户健康分 72/100", "A 计划和 B 计划存在跑量风险"],
        suggestions: ["先诊断今日消耗下降", "开启 24h 值班提醒", "对新素材做合规预检"],
        actions: [
          { label: "诊断消耗下降", feedback: "已进入消耗下降诊断" },
          { label: "素材预检", feedback: "已打开素材预检入口" },
          { label: "转人工", feedback: "已为你整理工单摘要", type: "ticket" },
        ],
        source: "账户健康概览 + 本地规则引擎",
        confidence: "高",
      },
    },
  ]);

  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, page]);

  useEffect(() => {
    if (!toast) return;
    const timer = window.setTimeout(() => setToast(""), 2400);
    return () => window.clearTimeout(timer);
  }, [toast]);

  const activeTab = useMemo<TabKey>(() => page, [page]);

  function openAuditCenter(tab: AuditTabKey, options?: { highlight?: string[]; reasonId?: string; suggestionId?: string }) {
    setAuditTab(tab);
    setHighlightedAuditIds(options?.highlight ?? []);
    setSelectedReasonId(options?.reasonId ?? "");
    setSelectedSuggestionId(options?.suggestionId ?? "");
    setPage("audit");
  }

  function createManualTicket() {
    if (auditTickets.some((ticket) => ticket.ticketNo === "#A1024" && ticket.status === "processing")) {
      setAuditTab("tickets");
      setPage("audit");
      setToast("已创建人工复核工单，薯光已整理问题摘要");
      return;
    }
    const id = `${Math.floor(4000 + Math.random() * 5000)}`;
    const next: AuditTicket = {
      id: `ticket-${id}`,
      ticketNo: `#A${id}`,
      issueType: "人工复核申请",
      relatedCreativeId: "1024",
      relatedCreativeName: "创意 1024",
      status: "processing",
      statusText: "客服处理中",
      lastUpdatedAt: "刚刚",
      eta: "预计 15 分钟内响应",
      summary: "已根据问薯光会话整理驳回原因和人工复核申请。",
      timeline: ["已提交", "薯光助手已整理问题摘要", "客服处理中"],
      needUserAction: false,
    };
    setAuditTickets((tickets) => [next, ...tickets]);
  }

  function openWatchSheet(sheet: WatchSheetKey) {
    setWatchSheet(sheet);
    setPage("watch");
  }

  function openRecharge() {
    setWatchSheet("recharge");
    setPage("watch");
  }

  function recharge(amount: number) {
    setBalance((value) => value + amount);
    setSupportDays(4.6);
    setToast(`已模拟充值 ¥${amount.toLocaleString()}`);
  }

  function sendPrompt(prompt?: string) {
    const question = (prompt ?? input).trim();
    if (!question || aiLoading) return;
    setMessages((current) => [
      ...current,
      { id: uid("user"), role: "user", text: question },
    ]);
    setInput("");
    setPage("chat");
    setAiLoading(true);
    window.setTimeout(() => {
      const response = askShuguang(question);
      setMessages((current) => [...current, { id: uid("assistant"), role: "assistant", response }]);
      setAiLoading(false);
    }, 620);
  }

  function handleAction(label: string, feedback: string, type?: string) {
    if (label.includes("查看拒审原因") || label.includes("查看审核进度")) {
      openAuditCenter("progress", { highlight: ["1024", "1025"], reasonId: "1024" });
      setToast(feedback);
      return;
    }
    if (label.includes("生成修改建议") || label.includes("生成合规文案")) {
      openAuditCenter("progress", { highlight: ["1024"], reasonId: "1024", suggestionId: "1024" });
      setToast(feedback);
      return;
    }
    if (label.includes("创建人工复核工单") || label.includes("创建工单") || label.includes("提交工单") || label.includes("转人工确认") || label === "转人工") {
      createManualTicket();
      openAuditCenter("tickets");
      setToast("工单已提交，预计 15 分钟内响应");
      return;
    }
    if (label.includes("去充值")) {
      openRecharge();
      return;
    }
    if (label.includes("设置余额提醒")) {
      openWatchSheet("balance");
      return;
    }
    if (label.includes("设置审核提醒")) {
      openWatchSheet("auditReject");
      return;
    }
    if (label.includes("降低低优先级预算")) {
      setToast("已生成预算调整建议");
      return;
    }
    if (label.includes("素材预检") || label.includes("重新预检") || label.includes("一键生成合规版")) {
      setAuditTab("precheck");
      setPage("audit");
      setToast(feedback);
      return;
    }
    if (type === "ticket" || type === "danger" || /提交|审核|调整预算/.test(label)) {
      setConfirmText(`${label}属于高风险或需人工确认动作，是否继续？`);
      setToast(feedback);
      return;
    }
    if (label.includes("简报")) setPage("report");
    setToast(feedback);
  }

  function handleQuickAction(action: QuickAction) {
    if (action.prompt) sendPrompt(action.prompt);
    else {
      if (action.id === "precheck") setAuditTab("precheck");
      if (action.id === "ticket") setAuditTab("tickets");
      setPage(action.target);
    }
  }

  function startDemo() {
    const steps: { step: string; page: PageKey; run?: () => void }[] = [
      { step: "risk", page: "home" },
      { step: "diagnosis", page: "chat", run: () => sendPrompt("为什么今天没消耗？") },
      { step: "compliance", page: "audit", run: () => { setAuditTab("precheck"); setPrechecked(true); } },
      { step: "watch", page: "watch" },
      { step: "ticket", page: "audit", run: () => setAuditTab("tickets") },
    ];
    steps.forEach((item, index) => {
      window.setTimeout(() => {
        setDemoStep(item.step);
        setPage(item.page);
        item.run?.();
      }, index * 1200);
    });
    window.setTimeout(() => setDemoStep(""), steps.length * 1200 + 1800);
  }

  return (
    <PhoneFrame>
      <AppShell activePage={activeTab} onTabChange={setPage}>
        {page === "home" ? (
          <HomePage
            onQuickAction={handleQuickAction}
            onRiskAction={(riskId) => {
              if (riskId === "creative-rejected") openAuditCenter("progress", { highlight: ["1024", "1025"], reasonId: "1024" });
              else if (riskId === "low-balance") openRecharge();
              else sendPrompt("为什么今天没消耗？");
            }}
            onRiskSecondaryAction={(riskId) => {
              if (riskId === "creative-rejected") {
                createManualTicket();
                openAuditCenter("tickets");
                setToast("已创建人工复核工单，薯光已整理问题摘要");
              }
              if (riskId === "low-balance") openWatchSheet("balance");
            }}
            onAuditTodo={() => openAuditCenter("progress", { highlight: ["1024", "1025"], reasonId: "1024" })}
            onDemo={startDemo}
            demoStep={demoStep}
          />
        ) : null}
        {page === "chat" ? (
          <ChatPage input={input} setInput={setInput} messages={messages} loading={aiLoading} onSend={() => sendPrompt()} onPreset={sendPrompt} onAction={handleAction} chatEndRef={chatEndRef} />
        ) : null}
        {page === "watch" ? (
          <WatchPage
            enabled={watchEnabled}
            setEnabled={setWatchEnabled}
            rules={watchRules}
            setRules={setWatchRules}
            records={alertRecords}
            setRecords={setAlertRecords}
            balance={balance}
            supportDays={supportDays}
            openSheet={watchSheet}
            setOpenSheet={setWatchSheet}
            onRecharge={recharge}
            onToast={setToast}
            onAuditProgress={() => openAuditCenter("progress", { highlight: ["1024", "1025"], reasonId: "1024" })}
            onCreateAuditTicket={() => {
              createManualTicket();
              openAuditCenter("tickets");
              setToast("已创建人工复核工单，薯光已整理问题摘要");
            }}
            onDiagnosis={sendPrompt}
            demoStep={demoStep}
          />
        ) : null}
        {page === "audit" ? (
          <AuditCenterPage
            activeTab={auditTab}
            onTabChange={setAuditTab}
            auditItems={auditItems}
            setAuditItems={setAuditItems}
            auditTickets={auditTickets}
            setAuditTickets={setAuditTickets}
            highlightedIds={highlightedAuditIds}
            selectedReasonId={selectedReasonId}
            selectedSuggestionId={selectedSuggestionId}
            prechecked={prechecked}
            setPrechecked={setPrechecked}
            rewritten={rewritten}
            onRewrite={() => {
              setRewritten(compliantCopy);
              setToast("已生成合规版文案");
            }}
            onToast={setToast}
            onNavigate={setPage}
            feedbackHint={auditFeedbackHint}
            setFeedbackHint={setAuditFeedbackHint}
            demoStep={demoStep}
          />
        ) : null}
        {page === "report" ? <ReportPage onFeedback={setToast} /> : null}
      </AppShell>

      <Toast message={toast} />
      {confirmText ? (
        <div className="absolute inset-0 z-50 flex items-end bg-slate-950/30 p-4 backdrop-blur-[2px]">
          <div className="w-full rounded-3xl bg-white p-5 shadow-soft">
            <p className="text-base font-black">二次确认</p>
            <p className="mt-2 text-sm leading-6 text-slate-600">{confirmText}</p>
            <div className="mt-4 grid grid-cols-2 gap-3">
              <button onClick={() => setConfirmText("")} className="h-11 rounded-full bg-slate-100 text-sm font-bold text-slate-700">
                暂不操作
              </button>
              <button
                onClick={() => {
                  setConfirmText("");
                  setToast("已确认，薯光会保留操作记录");
                }}
                className="h-11 rounded-full bg-shuguang-red text-sm font-bold text-white"
              >
                确认继续
              </button>
            </div>
          </div>
        </div>
      ) : null}
    </PhoneFrame>
  );
}
