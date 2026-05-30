export type ShuguangIntent =
  | "recharge"
  | "spendDiagnosis"
  | "auditFailure"
  | "dailyReport"
  | "materialPrecheck"
  | "humanTicket"
  | "default";

const patterns: { intent: ShuguangIntent; keywords: RegExp }[] = [
  { intent: "recharge", keywords: /充值|余额|钱怎么充|账户怎么充值/ },
  { intent: "spendDiagnosis", keywords: /没消耗|消耗下降|跑不动|为什么今天|掉量|不起量/ },
  { intent: "auditFailure", keywords: /审核|拒审|没过|不通过/ },
  { intent: "dailyReport", keywords: /昨天|昨日|简报|效果|投放效果|周报/ },
  { intent: "materialPrecheck", keywords: /笔记|素材|能不能投|预检|合规/ },
  { intent: "humanTicket", keywords: /人工|客服|工单|资质/ },
];

export function matchIntent(input: string): ShuguangIntent {
  const text = input.trim();
  return patterns.find((pattern) => pattern.keywords.test(text))?.intent ?? "default";
}
