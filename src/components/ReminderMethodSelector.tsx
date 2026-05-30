import { ThresholdSelector } from "./ThresholdSelector";

export function ReminderMethodSelector({
  value,
  onChange,
}: {
  value: string;
  onChange: (value: string) => void;
}) {
  return (
    <ThresholdSelector
      label="提醒方式"
      value={value}
      onChange={onChange}
      options={["App 内提醒", "推送提醒", "短信提醒", "微信服务通知"]}
    />
  );
}
