'use client';

import React from 'react';
import { cn } from '@/lib/utils';

interface TiltCardProps extends React.HTMLAttributes<HTMLDivElement> {
  children: React.ReactNode;
  className?: string;
  maxTilt?: number;
  perspective?: number;
  scale?: number;
  glare?: boolean;
}

export default function TiltCard({
  children,
  className,
  maxTilt,
  perspective,
  scale,
  glare,
  ...props
}: TiltCardProps) {
  return (
    <div className={cn('h-full', className)} {...props}>
      {children}
    </div>
  );
}
