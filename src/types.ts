import type { LucideIcon } from "lucide-react";

export type TabKey = "home" | "chat" | "watch" | "audit" | "report";
export type PageKey = TabKey;

export type AuditTabKey = "precheck" | "progress" | "tickets";
export type AuditStatus = "reviewing" | "rejected" | "approved" | "manual";
export type AuditTicketStatus = "processing" | "need_user" | "resolved";
export type WatchRuleId = "balance" | "spendDrop" | "costSpike" | "auditReject" | "auditTimeout" | "noSpend" | "leadSlow";
export type WatchSheetKey = WatchRuleId | "recharge" | null;

export interface Metric {
  label: string;
  value: string;
  hint?: string;
}

export interface Risk {
  id: string;
  title: string;
  detail: string;
  level: "高" | "中" | "低";
  action: string;
}

export interface QuickAction {
  id: string;
  label: string;
  icon: LucideIcon;
  target: PageKey;
  prompt?: string;
}

export interface EngineAction {
  label: string;
  feedback: string;
  type?: "normal" | "danger" | "ticket";
}

export interface DiagnosisCheck {
  label: string;
  checked: boolean;
  status: "正常" | "风险" | "观察";
  finding: string;
}

export interface DiagnosisReason {
  title: string;
  detail: string;
  impact: string;
}

export interface EngineResponse {
  intent: string;
  title: string;
  conclusion: string;
  evidence: string[];
  suggestions: string[];
  actions: EngineAction[];
  source: string;
  confidence: "高" | "中" | "低";
  checklist?: DiagnosisCheck[];
  diagnosisSummary?: string;
  diagnosisReasons?: DiagnosisReason[];
  highRisk?: boolean;
}

export interface ChatEntry {
  id: string;
  role: "user" | "assistant";
  text?: string;
  response?: EngineResponse;
}

export interface AuditItem {
  id: string;
  creativeName: string;
  planName: string;
  submittedAt: string;
  status: AuditStatus;
  statusText: string;
  eta: string;
  lastUpdatedAt: string;
  riskTags: string[];
  rejectionReasons: string[];
  contributionText: string;
  originalText: string;
  suggestedText: string;
  prechecked?: boolean;
}

export interface AuditTicket {
  id: string;
  ticketNo: string;
  issueType: string;
  relatedCreativeId: string;
  relatedCreativeName: string;
  status: AuditTicketStatus;
  statusText: string;
  lastUpdatedAt: string;
  eta: string;
  summary: string;
  timeline: string[];
  needUserAction: boolean;
}

export interface WatchRule {
  id: WatchRuleId;
  title: string;
  enabled: boolean;
  currentSetting: string;
  threshold: string;
  triggerText: string;
  impactText: string;
  recommendation: string;
  recentTrigger?: string;
  statusText?: string;
  primaryAction?: string;
  secondaryAction?: string;
}

export interface AlertRecord {
  id: string;
  time: string;
  type: string;
  summary: string;
  status: "待处理" | "已处理" | "已忽略";
  actionLabel: string;
  actionType: "recharge" | "ticket" | "diagnosis" | "audit";
}
