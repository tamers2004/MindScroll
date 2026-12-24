interface ProgressRingProps {
  value: number;
  max: number;
  size?: number;
  stroke?: number;
  className?: string;
  color?: string;
  trackColor?: string;
}

export function ProgressRing({
  value,
  max,
  size = 44,
  stroke = 4,
  className,
  color,
  trackColor,
}: ProgressRingProps) {
  const safeMax = Math.max(1, max);
  const clamped = Math.max(0, Math.min(value, safeMax));
  const radius = (size - stroke) / 2;
  const circumference = 2 * Math.PI * radius;
  const dash = (clamped / safeMax) * circumference;

  return (
    <svg
      width={size}
      height={size}
      viewBox={`0 0 ${size} ${size}`}
      className={className}
      aria-hidden="true"
      focusable="false"
    >
      <circle
        cx={size / 2}
        cy={size / 2}
        r={radius}
        fill="none"
        stroke={trackColor ?? 'rgb(var(--c-line))'}
        strokeWidth={stroke}
      />
      <circle
        cx={size / 2}
        cy={size / 2}
        r={radius}
        fill="none"
        stroke={color ?? 'rgb(var(--c-accent))'}
        strokeWidth={stroke}
        strokeLinecap="round"
        strokeDasharray={`${dash} ${circumference}`}
        transform={`rotate(-90 ${size / 2} ${size / 2})`}
        style={{ transition: 'stroke-dasharray 400ms cubic-bezier(0.22, 1, 0.36, 1)' }}
      />
    </svg>
  );
}
