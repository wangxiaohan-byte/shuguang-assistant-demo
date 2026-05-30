export function AlertActionButton({ label, onClick }: { label: string; onClick: () => void }) {
  return (
    <button onClick={onClick} className="h-10 rounded-full bg-shuguang-red px-4 text-xs font-black text-white">
      {label}
    </button>
  );
}
