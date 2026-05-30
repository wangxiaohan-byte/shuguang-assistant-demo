import { diagnosisReasons, pitcherChecklist } from "../data/mockData";
import type { EngineResponse } from "../types";
import { matchIntent } from "./intentMatcher";

const checklist = pitcherChecklist.map((item) => ({ ...item }));

export function askShuguang(input: string): EngineResponse {
  const intent = matchIntent(input);

  if (intent === "recharge") {
    return {
      intent: "充值咨询",
      title: "充值路径与余额提醒",
      conclusion: "当前余额 ¥1,288，预计可支撑 1.8 天，建议今天补足 3 天预算。",
      evidence: ["近 3 日平均日消耗约 ¥715", "B 计划明早有放量窗口，低余额可能影响起量", "值班提醒已监测到账户余额风险"],
      suggestions: ["进入聚光后台完成充值", "把余额不足阈值设为 1 天", "充值后观察 1 小时内计划恢复速度"],
      actions: [
        { label: "去充值", feedback: "已打开资金余额中心" },
        { label: "设置余额提醒", feedback: "已打开余额不足提醒设置" },
        { label: "降低低优先级预算", feedback: "已生成预算调整建议" },
      ],
      source: "账户余额 + 近 3 日消耗 + 值班阈值",
      confidence: "高",
    };
  }

  if (intent === "spendDiagnosis") {
    return {
      intent: "消耗下降诊断",
      title: "投手 checklist 诊断",
      conclusion: "薯光助手已完成 8 项排查，发现 3 个主要原因：创意审核问题、预算受限、关键词覆盖不足。",
      evidence: [
        "A 计划中 2 条高消耗创意被拒，影响约 45% 历史消耗",
        "B 计划今日预算已消耗 92%，剩余预算不足",
        "搜索推广单元近 3 天可触达词量下降，展现机会同步减少",
      ],
      suggestions: ["修改创意违规表达", "追加 B 计划预算", "添加蓝海词和高点击推荐词"],
      actions: [
        { label: "查看拒审原因", feedback: "已定位 2 条拒审创意，主要风险为绝对化表达和功效承诺" },
        { label: "生成修改建议", feedback: "已生成 3 组可替换标题和正文表达" },
        { label: "添加推荐词", feedback: "已生成 12 个推荐关键词" },
        { label: "调整预算", feedback: "调整预算属于高风险操作，建议确认后继续", type: "danger" },
      ],
      source: "账户数据 + 审核状态 + 预算消耗 + 搜索关键词覆盖",
      confidence: "高",
      checklist,
      diagnosisSummary: "薯光助手已完成 8 项排查，发现 3 个主要原因。",
      diagnosisReasons: diagnosisReasons.map((item) => ({ ...item })),
    };
  }

  if (intent === "auditFailure") {
    return {
      intent: "审核失败解释",
      title: "审核失败原因拆解",
      conclusion: "A 计划两条素材建议先修改后再提交，当前风险集中在标题、功效承诺和图片信息露出。",
      evidence: ["标题出现“彻底改善”等绝对化表达", "正文含明确功效承诺，缺少体验型表述", "图片疑似出现站外联系方式"],
      suggestions: ["把强承诺改成体验描述", "去掉站外联系方式或二维码", "提交前先跑一次素材合规预检"],
      actions: [
        { label: "查看审核进度", feedback: "已打开审核中心的审核进度" },
        { label: "生成修改建议", feedback: "已生成合规版标题、正文和图片处理清单" },
        { label: "创建人工复核工单", feedback: "工单已提交，预计 15 分钟内响应", type: "ticket" },
        { label: "设置审核提醒", feedback: "已打开审核提醒规则设置" },
      ],
      source: "审核状态 + 素材文本 + 聚光规则库",
      confidence: "中",
      highRisk: true,
    };
  }

  if (intent === "dailyReport") {
    return {
      intent: "昨日简报",
      title: "昨日投放效果速览",
      conclusion: "昨日消耗上升，但 A 计划点击率下降，线索成本被拉高。",
      evidence: ["昨日消耗 ¥862，展现 48,200，点击 1,126", "点击率 2.34%，平均点击成本 ¥0.77", "私信线索 38，线索成本 ¥22.68"],
      suggestions: ["优先优化 A 计划素材封面", "保留 B 计划预算", "暂停低转化创意"],
      actions: [
        { label: "打开简报", feedback: "已切换到昨日投放简报" },
        { label: "查看异常计划", feedback: "已标记 A 计划为今日优先排查对象" },
        { label: "生成周报", feedback: "已生成周报大纲" },
      ],
      source: "投放数据 + 线索数据 + 计划趋势",
      confidence: "高",
    };
  }

  if (intent === "materialPrecheck") {
    return {
      intent: "素材预检",
      title: "素材合规预检建议",
      conclusion: "这条笔记建议修改后再提交，当前有 3 个审核风险。",
      evidence: ["标题存在绝对化表达", "正文存在功效承诺", "图片疑似出现站外联系方式"],
      suggestions: ["将“7 天彻底改善暗沉”改成体验型表达", "弱化确定性功效承诺", "移除图片里的站外联系方式"],
      actions: [
        { label: "一键生成合规版", feedback: "已生成一版更稳妥的合规文案" },
        { label: "重新预检", feedback: "已准备重新预检当前素材" },
        { label: "转人工确认", feedback: "这个问题涉及资质或审核规则，建议转人工确认", type: "ticket" },
      ],
      source: "素材内容 + 审核规则库 + 历史拒审样本",
      confidence: "中",
      highRisk: true,
    };
  }

  if (intent === "humanTicket") {
    return {
      intent: "转人工",
      title: "建议转人工确认",
      conclusion: "这个问题涉及资质或审核规则，建议转人工确认。",
      evidence: ["AI 已完成基础排查", "当前问题可能需要平台人工确认", "已整理账户、计划、创意和原始问题"],
      suggestions: ["提交工单并等待人工响应", "保留当前素材和审核截图", "继续向薯光补充背景信息"],
      actions: [
        { label: "提交工单", feedback: "工单已提交，预计 15 分钟内响应", type: "ticket" },
        { label: "复制问题摘要", feedback: "已复制问题摘要" },
      ],
      source: "AI 排查结果 + 工单兜底策略",
      confidence: "高",
      highRisk: true,
    };
  }

  return {
    intent: "默认问答",
    title: "薯光建议",
    conclusion: "我可以先帮你从账户健康、审核状态、预算余额和素材合规四个方向排查。",
    evidence: ["当前账户健康分 72/100", "今日有 3 个风险需要关注", "A 计划与 B 计划均存在影响跑量的信号"],
    suggestions: ["问我“为什么今天没消耗？”", "上传素材做合规预检", "开启 24h 值班提醒"],
    actions: [
      { label: "诊断消耗下降", feedback: "已进入消耗下降诊断" },
      { label: "素材预检", feedback: "已打开素材预检入口" },
      { label: "转人工", feedback: "已为你整理工单摘要", type: "ticket" },
    ],
    source: "账户健康概览 + 本地规则引擎",
    confidence: "中",
  };
}
