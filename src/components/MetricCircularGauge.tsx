import React from 'react';

interface MetricCircularGaugeProps {
  value: number; // 0 - 100
  label: string;
  sublabel?: string;
  size?: number;
  strokeWidth?: number;
  unit?: string;
  color?: string;
}

export const MetricCircularGauge: React.FC<MetricCircularGaugeProps> = ({
  value,
  label,
  sublabel,
  size = 110,
  strokeWidth = 9,
  unit = '%',
  color,
}) => {
  const clampedValue = Math.min(100, Math.max(0, value));
  const radius = (size - strokeWidth) / 2;
  const circumference = 2 * Math.PI * radius;
  const offset = circumference - (clampedValue / 100) * circumference;
  const activeColor = color ?? 'var(--di-primary)';

  return (
    <div className="flex flex-col items-center justify-center">
      <div className="relative flex items-center justify-center" style={{ width: size, height: size }}>
        <svg className="transform -rotate-90" width={size} height={size}>
          <circle
            cx={size / 2}
            cy={size / 2}
            r={radius}
            stroke={activeColor}
            strokeOpacity={0.16}
            strokeWidth={strokeWidth}
            fill="transparent"
          />
          <circle
            cx={size / 2}
            cy={size / 2}
            r={radius}
            stroke={activeColor}
            strokeWidth={strokeWidth}
            strokeDasharray={circumference}
            strokeDashoffset={offset}
            strokeLinecap="round"
            fill="transparent"
            className="transition-all duration-700 ease-out"
          />
        </svg>

        <div className="absolute inset-0 flex flex-col items-center justify-center text-center">
          <span className="text-lg font-bold tracking-tight text-white font-mono tabular-nums">
            {Math.round(clampedValue)}
            <span className="text-xs font-sans ml-0.5" style={{ color: activeColor }}>
              {unit}
            </span>
          </span>
          <span className="text-[10px] text-slate-400 font-medium tracking-wide uppercase">
            {label}
          </span>
        </div>
      </div>
      {sublabel && (
        <span className="text-xs text-slate-400 mt-2 text-center truncate max-w-[120px]">
          {sublabel}
        </span>
      )}
    </div>
  );
};
