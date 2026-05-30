import { useState } from "react";
import type { WatchRule, WatchRuleId } from "../types";
import { ReminderMethodSelector } from "./ReminderMethodSelector";
import { ThresholdSelector } from "./ThresholdSelector";

function titleFor(id: WatchRuleId) {
  if (id === "balance") return "设置余额不足提醒";
  if (id === "auditReject") return "设置审核提醒";
  if (id === "spendDrop") return "设置消耗突降提醒";
  if (id === "costSpike") return "设置成本突增提醒";
  if (id === "leadSlow") return "设置线索响应慢提醒";
  return "设置提醒规则";
}

export function WatchRuleEditorSheet({
  rule,
  onClose,
  onSave,
}: {
  rule: WatchRule;
  onClose: () => void;
  onSave: (nextSetting: string) => void;
}) {
  const [threshold, setThreshold] = useState(rule.id === "balance" ? "少于 2 天" : rule.threshold);
  const [customValue, setCustomValue] = useState(rule.id === "balance" ? "1.5" : "");
  const [time, setTime] = useState("实时 + 每日汇总");
  const [method, setMethod] = useState("推送提醒");

  return (
    <div className="absolute inset-0 z-50 flex items-end bg-slate-950/30 p-4 backdrop-blur-[2px]">
      <section className="max-h-[86%] w-full overflow-y-auto rounded-3xl bg-white p-5 shadow-soft">
        <div className="flex items-start justify-between gap-3">
          <div>
            <h2 className="text-lg font-black">{titleFor(rule.id)}</h2>
            <p className="mt-1 text-xs leading-5 text-slate-500">按你的投放节奏设置提醒阈值和处理动作。</p>
          </div>
          <button onClick={onClose} className="rounded-full bg-slate-100 px-3 py-1 text-xs font-bold text-slate-600">
            关闭
          </button>
        </div>
        <div className="mt-4 space-y-4">
          {rule.id === "balance" ? (
            <>
              <ThresholdSelector label="预计可支撑时长" value={threshold} onChange={setThreshold} options={["少于 6 小时", "少于 12 小时", "少于 1 天", "少于 2 天", "自定义"]} />
              <div>
                <p className="text-xs font-black text-slate-600">自定义阈值</p>
                <input value={customValue} onChange={(event) => setCustomValue(event.target.value)} className="mt-2 h-11 w-full rounded-2xl bg-slate-100 px-3 text-sm outline-none" placeholder="例如：1.5 天" />
              </div>
              <ThresholdSelector label="提醒时间" value={time} onChange={setTime} options={["实时提醒", "每天 9:00 汇总提醒", "每天 18:00 汇总提醒", "实时 + 每日汇总"]} />
              <ReminderMethodSelector value={method} onChange={setMethod} />
              <p className="rounded-2xl bg-red-50 p-3 text-xs leading-5 text-slate-700">当余额不足时，薯光会优先建议你进入资金页充值，或降低低优先级计划预算。</p>
            </>
          ) : rule.id === "auditReject" ? (
            <>
              <ThresholdSelector label="提醒范围" value={threshold} onChange={setThreshold} options={["所有审核不通过都提醒", "仅主力计划创意被拒时提醒", "仅高消耗创意被拒时提醒", "仅影响消耗超过 20% 时提醒"]} />
              <ThresholdSelector label="提醒时机" value={time} onChange={setTime} options={["审核不通过立即提醒", "每 30 分钟汇总提醒", "每天 10:00 汇总提醒"]} />
              <ThresholdSelector label="自动动作" value={method} onChange={setMethod} options={["自动生成驳回原因解读", "自动生成修改建议", "自动整理工单摘要", "自动建议是否转人工"]} />
              <ThresholdSelector label="人工工单规则" value="主力创意驳回时建议创建工单" onChange={() => undefined} options={["连续 2 次驳回后建议创建工单", "主力创意驳回时建议创建工单", "低置信度原因时建议创建工单"]} />
            </>
          ) : rule.id === "spendDrop" ? (
            <>
              <ThresholdSelector label="对比口径" value="较昨日同时段" onChange={() => undefined} options={["较昨日同时段", "较近 7 日均值", "较上周同日"]} />
              <ThresholdSelector label="下降幅度" value={threshold} onChange={setThreshold} options={["20%", "30%", "50%", "自定义"]} />
              <ThresholdSelector label="触发频率" value={time} onChange={setTime} options={["每次异常都提醒", "每 2 小时最多提醒 1 次", "每天最多提醒 2 次"]} />
            </>
          ) : rule.id === "costSpike" ? (
            <>
              <ThresholdSelector label="指标选择" value="线索成本" onChange={() => undefined} options={["点击成本", "线索成本", "转化成本", "私信成本"]} />
              <ThresholdSelector label="对比口径" value="近 7 日均值" onChange={() => undefined} options={["近 3 日均值", "近 7 日均值", "自定义目标成本"]} />
              <ThresholdSelector label="上涨幅度" value={threshold} onChange={setThreshold} options={["20%", "30%", "50%", "自定义"]} />
            </>
          ) : (
            <>
              <ThresholdSelector label="触发阈值" value={threshold} onChange={setThreshold} options={rule.id === "leadSlow" ? ["5 分钟", "10 分钟", "15 分钟", "30 分钟"] : ["1 小时", "2 小时", "3 小时", "自定义"]} />
              <ReminderMethodSelector value={method} onChange={setMethod} />
            </>
          )}
        </div>
        <button
          onClick={() => onSave(rule.id === "balance" ? `预计可支撑${threshold}时提醒` : `${rule.title}规则已更新`)}
          className="mt-5 h-12 w-full rounded-full bg-shuguang-red text-sm font-black text-white"
        >
          保存设置
        </button>
      </section>
    </div>
  );
}
