'use client';

import React from 'react';

interface ChartWrapperProps {
  children: React.ReactNode;
  height?: number;
}

export default function ChartWrapper({ children, height = 300 }: ChartWrapperProps) {
  return (
    <div style={{ width: '100%', height }} className="text-xs">
      {children}
    </div>
  );
}
