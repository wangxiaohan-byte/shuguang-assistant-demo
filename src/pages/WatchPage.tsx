import type { Dispatch, SetStateAction } from "react";
import { useState } from "react";
import { AlertRecordCard } from "../components/AlertRecordCard";
import { RechargeCenterPage } from "../components/RechargeCenterPage";
import { WatchRuleCard } from "../components/WatchRuleCard";
import { WatchRuleEditorSheet } from "../components/WatchRuleEditorSheet";
import { WatchStatusCard } from "../components/WatchStatusCard";
import type { AlertRecord, WatchRule, WatchRuleId, WatchSheetKey } from "../types";

export function WatchPage({
  enabled,
  setEnabled,
  rules,
  setRules,
  records,
  setRecords,
  balance,
  supportDays,
  openSheet,
  setOpenSheet,
  onRecharge,
  onToast,
  onAuditProgress,
  onCreateAuditTicket,
  onDiagnosis,
  demoStep,
}: {
  enabled: boolean;
  setEnabled: (value: boolean) => void;
  rules: WatchRule[];
  setRules: Dispatch<SetStateAction<WatchRule[]>>;
  records: AlertRecord[];
  setRecords: Dispatch<SetStateAction<AlertRecord[]>>;
  balance: number;
  supportDays: number;
  openSheet: WatchSheetKey;
  setOpenSheet: (sheet: WatchSheetKey) => void;
  onRecharge: (amount: number) => void;
  onToast: (message: string) => void;
  onAuditProgress: () => void;
  onCreateAuditTicket: () => void;
  onDiagnosis: (prompt: string) => void;
  demoStep: string;
}) {
  const [simulatedNoSpend, setSimulatedNoSpend] = useState(false);
  const [balanceHandled, setBalanceHandled] = useState(false);
  const activeRule = rules.find((rule) => rule.id === openSheet);
  const handledCount = records.filter((record) => record.status === "已处理").length + (balanceHandled ? 1 : 0);

  function updateRule(id: WatchRuleId, patch: Partial<WatchRule>) {
    setRules((current) => current.map((rule) => (rule.id === id ? { ...rule, ...patch } : rule)));
  }

  function handleRulePrimary(rule: WatchRule) {
    if (rule.id === "balance") {
      setOpenSheet("recharge");
      return;
    }
    if (rule.id === "auditReject") {
      onAuditProgress();
      return;
    }
    if (rule.id === "spendDrop") {
      onDiagnosis("为什么今天没消耗？");
      return;
    }
    if (rule.id === "noSpend") {
      setSimulatedNoSpend(true);
      onToast("已触发计划无消耗提醒");
      return;
    }
    setOpenSheet(rule.id);
  }

  function handleRuleSecondary(rule: WatchRule) {
    if (rule.id === "auditReject") {
      onCreateAuditTicket();
      return;
    }
    setOpenSheet(rule.id);
  }

  function handleRecord(record: AlertRecord) {
    setRecords((items) => items.map((item) => (item.id === record.id ? { ...item, status: "已处理" } : item)));
    if (record.actionType === "recharge") setOpenSheet("recharge");
    if (record.actionType === "ticket") onCreateAuditTicket();
    if (record.actionType === "diagnosis") onDiagnosis("为什么今天没消耗？");
    if (record.actionType === "audit") onAuditProgress();
  }

  return (
    <div className="space-y-4">
      <WatchStatusCard enabled={enabled} onToggle={() => setEnabled(!enabled)} handledCount={handledCount} />

      <section>
        <h2 className="text-base font-black">个性化预警设置</h2>
        <p className="mt-1 text-xs leading-5 text-slate-500">按你的投放节奏设置提醒阈值，避免错过关键处理窗口</p>
        <div className={`mt-3 space-y-3 ${demoStep === "watch" ? "rounded-3xl ring-2 ring-shuguang-red" : ""}`}>
          {rules.map((rule) => (
            <WatchRuleCard
              key={rule.id}
              rule={rule}
              balanceText={`¥${balance.toLocaleString()}`}
              supportDaysText={`${supportDays} 天`}
              onPrimary={() => handleRulePrimary(rule)}
              onSecondary={() => handleRuleSecondary(rule)}
              onToggle={() => updateRule(rule.id, { enabled: !rule.enabled })}
            />
          ))}
        </div>
      </section>

      {simulatedNoSpend ? (
        <section className="rounded-3xl bg-slate-900 p-4 text-white shadow-soft">
          <p className="text-xs font-bold text-white/60">模拟提醒</p>
          <p className="mt-2 text-sm font-bold leading-6">计划「新品精华种草」连续 2 小时无消耗</p>
          <p className="mt-1 text-xs leading-5 text-white/70">建议进入问薯光进行排查。</p>
          <div className="mt-3 flex gap-2">
            <button onClick={() => onDiagnosis("新品精华种草计划为什么连续 2 小时无消耗？")} className="h-10 flex-1 rounded-full bg-shuguang-red text-xs font-black text-white">
              去诊断
            </button>
            <button onClick={() => onToast("将在 2 小时后再次提醒")} className="h-10 flex-1 rounded-full bg-white/10 text-xs font-black text-white">
              稍后提醒
            </button>
          </div>
        </section>
      ) : null}

      <section className="rounded-3xl bg-white p-4 shadow-soft">
        <p className="text-base font-black">最近提醒记录</p>
        <div className="mt-3 space-y-2">
          {records.map((record) => (
            <AlertRecordCard key={record.id} record={record} onAction={() => handleRecord(record)} />
          ))}
        </div>
      </section>

      {activeRule ? (
        <WatchRuleEditorSheet
          rule={activeRule}
          onClose={() => setOpenSheet(null)}
          onSave={(nextSetting) => {
            updateRule(activeRule.id, { currentSetting: nextSetting, threshold: nextSetting });
            setOpenSheet(null);
            onToast(activeRule.id === "balance" ? "余额提醒设置已更新" : activeRule.id === "auditReject" ? "审核提醒规则已更新" : `${activeRule.title}设置已更新`);
          }}
        />
      ) : null}

      {openSheet === "recharge" ? (
        <RechargeCenterPage
          balance={balance}
          supportDays={supportDays}
          onClose={() => setOpenSheet(null)}
          onRecharge={(amount) => {
            onRecharge(amount);
            setBalanceHandled(true);
            setRecords((items) => items.map((item) => (item.actionType === "recharge" ? { ...item, status: "已处理" } : item)));
            setOpenSheet(null);
          }}
          onBudget={() => onToast("已为你生成低优先级计划预算调整建议")}
          onLater={() => {
            onToast("将在 2 小时后再次提醒");
            setOpenSheet(null);
          }}
        />
      ) : null}
    </div>
  );
}
