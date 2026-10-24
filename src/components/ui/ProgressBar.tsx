'use client';

import React from 'react';

interface ProgressBarProps {
  value: number;
  label?: string;
  size?: 'sm' | 'md' | 'lg';
  color?: string;
  showPercentage?: boolean;
}

export default function ProgressBar({
  value,
  label,
  size = 'md',
  color,
  showPercentage = false,
}: ProgressBarProps) {
  const clampedValue = Math.min(100, Math.max(0, value));

  const sizeClasses = {
    sm: 'h-1.5',
    md: 'h-2.5',
    lg: 'h-4',
  };

  const barColor = color || 'bg-primary-500';

  return (
    <div className="w-full">
      {(label || showPercentage) && (
        <div className="flex justify-between items-center mb-1">
          {label && (
            <span className="text-sm text-slate-600 dark:text-slate-400">{label}</span>
          )}
          {showPercentage && (
            <span className="text-sm font-semibold text-slate-700 dark:text-slate-300">
              {Math.round(clampedValue)}%
            </span>
          )}
        </div>
      )}
      <div
        className={`w-full ${sizeClasses[size]} bg-slate-200 dark:bg-slate-700 rounded-full overflow-hidden`}
      >
        <div
          className={`${sizeClasses[size]} ${barColor} rounded-full progress-bar-fill`}
          style={{ width: `${clampedValue}%` }}
        />
      </div>
    </div>
  );
}
