import {
  AlertTriangle,
  BellRing,
  Bot,
  BadgeCheck,
  ClipboardCheck,
  FileText,
  Headphones,
  MessageCircleQuestion,
  SearchCheck,
  ShieldCheck,
  Sparkles,
} from "lucide-react";
import type { AlertRecord, AuditItem, AuditTicket, Metric, QuickAction, Risk, WatchRule } from "../types";

export const account = {
  name: "小红薯美妆旗舰店",
  subtitle: "移动端 24h 投放值班室",
  healthScore: 72,
  todaySpend: "¥326",
  spendChange: "较昨日同时段下降 42%",
  balance: "¥1,288",
  balanceDays: "预计可支撑 1.8 天",
  pendingCreatives: 4,
  abnormalPlans: 2,
  risksCount: 3,
};

export const healthMetrics: Metric[] = [
  { label: "今日消耗", value: "¥326", hint: "较昨日同时段下降 42%" },
  { label: "账户余额", value: "¥1,288", hint: "预计可支撑 1.8 天" },
  { label: "待审核创意", value: "4 条", hint: "2 条来自 A 计划" },
  { label: "异常计划", value: "2 个", hint: "消耗低于安全阈值" },
];

export const risks: Risk[] = [
  {
    id: "spend-drop",
    title: "今日消耗较昨日同时段下降 42%",
    detail: "已关联创意拒审、预算接近耗尽、关键词覆盖收窄三类信号。",
    level: "高",
    action: "一键诊断",
  },
  {
    id: "creative-rejected",
    title: "A 计划 2 条主力创意审核未通过",
    detail: "拒审素材贡献历史 46% 消耗，建议先处理再放量。",
    level: "中",
    action: "查看原因",
  },
  {
    id: "low-balance",
    title: "账户余额预计仅可支撑 1.8 天",
    detail: "若维持近 3 日均消耗，明晚进入低余额风险区。",
    level: "中",
    action: "去充值",
  },
];

export const quickActions: QuickAction[] = [
  { id: "diagnose", label: "诊断消耗下降", icon: SearchCheck, target: "chat", prompt: "为什么今天没消耗？" },
  { id: "precheck", label: "素材合规预检", icon: ShieldCheck, target: "audit" },
  { id: "audit", label: "解释审核失败", icon: ClipboardCheck, target: "chat", prompt: "审核为什么没过？" },
  { id: "report", label: "生成昨日简报", icon: FileText, target: "report" },
  { id: "watch", label: "24h 值班设置", icon: BellRing, target: "watch" },
  { id: "ticket", label: "转人工", icon: Headphones, target: "audit" },
];

export const presetQuestions = [
  "为什么今天没消耗？",
  "账户怎么充值？",
  "昨天投放效果怎么样？",
  "审核为什么没过？",
  "这条笔记能不能投？",
];

export const watchSettings = [
  { title: "余额不足提醒", hint: "余额预计不足 1 天时提醒", enabled: true },
  { title: "消耗突降提醒", hint: "消耗较昨日同时段下降 30% 时提醒", enabled: true },
  { title: "成本突增提醒", hint: "成本高于近 7 日均值 30% 时提醒", enabled: true },
  { title: "创意拒审提醒", hint: "主力创意拒审后立即提醒", enabled: true },
  { title: "审核超时提醒", hint: "审核超过 2 小时未完成时提醒", enabled: false },
  { title: "计划无消耗提醒", hint: "计划连续 2 小时无消耗时提醒", enabled: true },
  { title: "线索响应慢提醒", hint: "私信线索 10 分钟未响应时提醒", enabled: false },
];

export const defaultWatchRules: WatchRule[] = [
  {
    id: "balance",
    title: "余额不足提醒",
    enabled: true,
    currentSetting: "预计可支撑少于 1 天时提醒",
    threshold: "少于 1 天",
    triggerText: "当前余额 ¥1,288，预计可支撑 1.8 天",
    impactText: "余额不足可能影响明早高峰时段跑量。",
    recommendation: "去资金页充值，或降低低优先级计划预算。",
    recentTrigger: "余额预计可支撑 1.8 天",
    primaryAction: "去充值",
    secondaryAction: "编辑设置",
  },
  {
    id: "spendDrop",
    title: "消耗突降提醒",
    enabled: true,
    currentSetting: "较昨日同时段下降 30% 时提醒",
    threshold: "下降 30%",
    triggerText: "今日消耗较昨日同时段下降 42%",
    impactText: "预计今日消耗可能低于目标 38%。",
    recommendation: "进入问薯光进行消耗异常诊断。",
    recentTrigger: "今日消耗较昨日同时段下降 42%",
    primaryAction: "去诊断",
    secondaryAction: "编辑设置",
  },
  {
    id: "costSpike",
    title: "成本突增提醒",
    enabled: true,
    currentSetting: "线索成本高于近 7 日均值 30% 时提醒",
    threshold: "高于 30%",
    triggerText: "最近状态：未触发",
    impactText: "触发后可定位异常计划和高成本创意。",
    recommendation: "提前设置成本指标，避免线索成本失控。",
    statusText: "未触发",
    primaryAction: "查看规则",
    secondaryAction: "编辑设置",
  },
  {
    id: "auditReject",
    title: "创意审核不通过提醒",
    enabled: true,
    currentSetting: "主力创意被拒时立即提醒",
    threshold: "主力创意拒审",
    triggerText: "A 计划 2 条主力创意审核未通过",
    impactText: "相关创意过去 7 天贡献 46% 消耗。",
    recommendation: "查看驳回原因并发起修改，必要时创建人工复核工单。",
    recentTrigger: "A 计划 2 条主力创意审核未通过",
    primaryAction: "查看驳回原因",
    secondaryAction: "创建工单",
  },
  {
    id: "auditTimeout",
    title: "审核超时提醒",
    enabled: false,
    currentSetting: "审核超过 2 小时未完成时提醒",
    threshold: "超过 2 小时",
    triggerText: "最近状态：暂无超时",
    impactText: "审核超时可能影响素材上新节奏。",
    recommendation: "超时后可查看审核进度或转人工确认。",
    primaryAction: "编辑设置",
  },
  {
    id: "noSpend",
    title: "计划无消耗提醒",
    enabled: true,
    currentSetting: "计划连续 2 小时无消耗时提醒",
    threshold: "连续 2 小时",
    triggerText: "最近状态：暂无持续无消耗",
    impactText: "计划无消耗通常与预算、审核、定向或关键词覆盖有关。",
    recommendation: "自动排查计划状态、预算、审核、定向和关键词覆盖。",
    primaryAction: "模拟触发",
    secondaryAction: "编辑设置",
  },
  {
    id: "leadSlow",
    title: "线索响应慢提醒",
    enabled: false,
    currentSetting: "私信线索超过 15 分钟未响应时提醒",
    threshold: "超过 15 分钟",
    triggerText: "最近状态：暂无超时",
    impactText: "响应慢会增加线索流失风险。",
    recommendation: "提醒运营及时跟进，降低线索流失。",
    primaryAction: "编辑设置",
  },
];

export const defaultAlertRecords: AlertRecord[] = [
  { id: "r1", time: "10:23", type: "创意审核未通过", summary: "创意 1024 审核未通过", status: "已处理", actionLabel: "查看工单", actionType: "ticket" },
  { id: "r2", time: "14:05", type: "消耗突降", summary: "今日消耗较昨日同时段下降 42%", status: "已处理", actionLabel: "去诊断", actionType: "diagnosis" },
  { id: "r3", time: "18:20", type: "余额不足", summary: "余额预计可支撑 1.8 天", status: "待处理", actionLabel: "去充值", actionType: "recharge" },
  { id: "r4", time: "21:10", type: "预算风险", summary: "B 计划预算消耗 92%", status: "已处理", actionLabel: "去诊断", actionType: "diagnosis" },
  { id: "r5", time: "23:40", type: "余额风险", summary: "余额可能影响明早跑量", status: "待处理", actionLabel: "去充值", actionType: "recharge" },
];

export const rejectedCreatives = [
  { plan: "A 计划", creative: "精华水换季修护笔记", reason: "标题存在绝对化表达" },
  { plan: "A 计划", creative: "暗沉改善前后对比图", reason: "图片疑似包含功效承诺" },
];

export const pitcherChecklist = [
  { label: "账户余额是否不足？", checked: true, status: "观察", finding: "余额 ¥1,288，预计可支撑 1.8 天，暂未触发不足 1 天红线。" },
  { label: "账户日预算是否受限？", checked: true, status: "正常", finding: "账户总预算未触顶，限制主要来自计划层级。" },
  { label: "计划是否暂停？", checked: true, status: "正常", finding: "A、B 两个主力计划均处于投放中。" },
  { label: "创意是否被拒审？", checked: true, status: "风险", finding: "A 计划 2 条高消耗创意被拒审。" },
  { label: "计划预算是否耗尽？", checked: true, status: "风险", finding: "B 计划今日预算已消耗 92%，剩余预算不足。" },
  { label: "出价是否低于竞争环境？", checked: true, status: "观察", finding: "核心词点击成本较近 7 日均值上升，当前出价略偏保守。" },
  { label: "定向是否过窄？", checked: true, status: "正常", finding: "人群定向覆盖稳定，未发现明显收窄。" },
  { label: "搜索关键词覆盖是否不足？", checked: true, status: "风险", finding: "搜索推广单元近 3 天可触达词量下降。" },
  { label: "素材点击率是否下降？", checked: true, status: "观察", finding: "A 计划封面点击率低于昨日 18%，建议继续观察并换图测试。" },
  { label: "转化链路是否异常？", checked: true, status: "正常", finding: "私信链路与落地页响应正常，未发现转化断点。" },
] as const;

export const diagnosisReasons = [
  {
    title: "原因 1：创意审核问题",
    detail: "A 计划中 2 条高消耗创意被拒，影响约 45% 历史消耗。",
    impact: "主力素材停止参与竞价，导致今日可投素材池变窄。",
  },
  {
    title: "原因 2：预算受限",
    detail: "B 计划今日预算已消耗 92%，剩余预算不足。",
    impact: "系统会降低投放速度，避免预算过早耗尽。",
  },
  {
    title: "原因 3：关键词覆盖不足",
    detail: "搜索推广单元近 3 天可触达词量下降，建议补充蓝海词和高点击词。",
    impact: "搜索场景展现机会变少，消耗自然回落。",
  },
] as const;

export const report = {
  date: "昨日投放简报",
  metrics: [
    { label: "昨日消耗", value: "¥862" },
    { label: "展现", value: "48,200" },
    { label: "点击", value: "1,126" },
    { label: "点击率", value: "2.34%" },
    { label: "平均点击成本", value: "¥0.77" },
    { label: "私信线索", value: "38" },
    { label: "线索成本", value: "¥22.68" },
  ],
  summary: "昨日消耗较前日上升，但 A 计划点击率下降，导致线索成本上升。",
  suggestions: ["优先优化 A 计划素材封面", "保留 B 计划当前预算", "暂停 2 条低转化创意", "观察搜索词“油皮底妆”“夏季防晒”的转化表现"],
};

export const ticketSummary = {
  accountName: "小红薯美妆旗舰店",
  issueType: "审核规则 / 资质确认",
  relatedPlan: "A 计划｜换季精华投放",
  relatedCreative: "精华水换季修护笔记、暗沉改善前后对比图",
  originalQuestion: "这条笔记能不能投？审核为什么没过？",
  checkedItems: "账户余额、计划状态、日预算、创意审核、关键词覆盖、素材点击率",
  humanCheckPoint: "请确认功效表达、图片联系方式、品牌资质是否满足聚光审核要求。",
};

export const auditItems: AuditItem[] = [
  {
    id: "1024",
    creativeName: "创意 1024｜夏季防晒搜索推广",
    planName: "夏季防晒搜索推广",
    submittedAt: "05-31 09:12",
    status: "rejected",
    statusText: "驳回待修改",
    eta: "建议今天 12:00 前处理",
    lastUpdatedAt: "05-31 10:18",
    riskTags: ["绝对化表达", "功效承诺", "联系方式"],
    rejectionReasons: ["标题存在绝对化表达", "正文存在功效承诺", "图片疑似包含站外联系方式"],
    contributionText: "该创意过去 7 天贡献了 23% 点击，建议优先处理。",
    originalText: "7 天彻底改善暗沉",
    suggestedText: "连续使用后，感觉肤色状态更稳定",
    prechecked: false,
  },
  {
    id: "1025",
    creativeName: "创意 1025｜夏季防晒搜索推广",
    planName: "夏季防晒搜索推广",
    submittedAt: "05-31 09:20",
    status: "rejected",
    statusText: "驳回待修改",
    eta: "最近更新 16 分钟前",
    lastUpdatedAt: "05-31 10:22",
    riskTags: ["功效承诺", "联系方式"],
    rejectionReasons: ["正文存在功效承诺", "图片疑似包含站外联系方式"],
    contributionText: "该创意过去 7 天贡献了 18% 点击，建议与创意 1024 一起修改。",
    originalText: "坚持使用明显变白",
    suggestedText: "连续使用后，感觉肤色看起来更透亮",
    prechecked: false,
  },
  {
    id: "1031",
    creativeName: "创意 1031｜新品精华种草",
    planName: "新品精华种草",
    submittedAt: "05-31 10:05",
    status: "reviewing",
    statusText: "审核中",
    eta: "预计 30 分钟内完成",
    lastUpdatedAt: "05-31 10:06",
    riskTags: ["功效描述"],
    rejectionReasons: [],
    contributionText: "新品计划素材，等待审核结果后再放量。",
    originalText: "改善暗沉精华",
    suggestedText: "适合暗沉感护理参考",
    prechecked: true,
  },
  {
    id: "1032",
    creativeName: "创意 1032｜底妆测评笔记",
    planName: "底妆测评笔记",
    submittedAt: "05-30 18:40",
    status: "approved",
    statusText: "已通过",
    eta: "已进入投放",
    lastUpdatedAt: "05-30 19:08",
    riskTags: ["低风险"],
    rejectionReasons: [],
    contributionText: "当前点击率 2.8%，建议继续观察转化质量。",
    originalText: "底妆服帖测评",
    suggestedText: "底妆服帖体验测评",
    prechecked: true,
  },
];

export const auditTickets: AuditTicket[] = [
  {
    id: "ticket-1024",
    ticketNo: "#A1024",
    issueType: "创意审核驳回申诉",
    relatedCreativeId: "1024",
    relatedCreativeName: "创意 1024",
    status: "processing",
    statusText: "客服处理中",
    lastUpdatedAt: "05-31 10:28",
    eta: "预计 15 分钟内响应",
    summary: "针对创意 1024 的绝对化表达、功效承诺和联系方式风险申请人工复核。",
    timeline: ["已提交", "薯光助手已整理问题摘要", "客服处理中"],
    needUserAction: false,
  },
  {
    id: "ticket-1025",
    ticketNo: "#A1025",
    issueType: "素材规则确认",
    relatedCreativeId: "1025",
    relatedCreativeName: "创意 1025",
    status: "need_user",
    statusText: "待用户补充材料",
    lastUpdatedAt: "05-31 10:32",
    eta: "补充后预计 15 分钟内继续处理",
    summary: "客服需要补充原图和品牌授权说明，以确认是否可以修改后重提。",
    timeline: ["已提交", "薯光助手已整理问题摘要", "客服处理中", "待用户补充"],
    needUserAction: true,
  },
  {
    id: "ticket-1030",
    ticketNo: "#A1030",
    issueType: "人工复核申请",
    relatedCreativeId: "1030",
    relatedCreativeName: "创意 1030",
    status: "resolved",
    statusText: "已解决",
    lastUpdatedAt: "05-30 20:12",
    eta: "已完成",
    summary: "人工确认可修改标题后重新提交，建议移除确定性功效表达。",
    timeline: ["已提交", "薯光助手已整理问题摘要", "客服处理中", "已解决"],
    needUserAction: false,
  },
];

export const demoSteps = [
  { key: "risk", label: "首页风险提醒", icon: AlertTriangle },
  { key: "diagnosis", label: "消耗诊断", icon: Bot },
  { key: "compliance", label: "审核中心", icon: BadgeCheck },
  { key: "watch", label: "24h 值班", icon: BellRing },
  { key: "ticket", label: "工单兜底", icon: MessageCircleQuestion },
];
