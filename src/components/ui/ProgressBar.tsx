interface ProgressBarProps {
  value: number;
  max: number;
  color?: string;
  height?: string;
}

export default function ProgressBar({ value, max, color = 'bg-primary', height = 'h-2' }: ProgressBarProps) {
  const pct = Math.min((value / max) * 100, 100);
  return (
    <div className={`${height} w-full bg-surface-container-highest rounded-full overflow-hidden`}>
      <div
        className={`h-full ${color} rounded-full transition-all duration-500`}
        style={{ width: `${pct}%` }}
      />
    </div>
  );
}
