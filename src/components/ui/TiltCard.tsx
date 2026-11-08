'use client';

import React, { useRef, useCallback, useEffect, useState } from 'react';
import { cn } from '@/lib/utils';

interface TiltCardProps extends React.HTMLAttributes<HTMLDivElement> {
  children: React.ReactNode;
  className?: string;
  maxTilt?: number;
  perspective?: number;
  scale?: number;
  spotlight?: boolean;
  spotlightColor?: string;
}

export default function TiltCard({
  children,
  className,
  maxTilt = 5,
  perspective = 1000,
  scale = 1.02,
  spotlight = true,
  spotlightColor,
  style,
  ...props
}: TiltCardProps) {
  const cardRef = useRef<HTMLDivElement>(null);
  const spotlightRef = useRef<HTMLDivElement>(null);
  const [isReducedMotion, setIsReducedMotion] = useState(false);

  useEffect(() => {
    if (typeof window !== 'undefined') {
      const media = window.matchMedia('(prefers-reduced-motion: reduce)');
      setIsReducedMotion(media.matches);
      const listener = () => setIsReducedMotion(media.matches);
      media.addEventListener('change', listener);
      return () => media.removeEventListener('change', listener);
    }
  }, []);

  const handleMouseMove = useCallback(
    (e: React.MouseEvent<HTMLDivElement>) => {
      if (isReducedMotion || !cardRef.current) return;

      const rect = cardRef.current.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      const centerX = rect.width / 2;
      const centerY = rect.height / 2;

      // Calculate tilt angles bounded by maxTilt (±5 deg)
      const rotX = Math.max(-maxTilt, Math.min(maxTilt, -((y - centerY) / centerY) * maxTilt));
      const rotY = Math.max(-maxTilt, Math.min(maxTilt, ((x - centerX) / centerX) * maxTilt));

      // Direct GPU transform manipulation for guaranteed 60fps performance
      cardRef.current.style.transition = 'transform 80ms cubic-bezier(0.16, 1, 0.3, 1)';
      cardRef.current.style.transform = `perspective(${perspective}px) rotateX(${rotX.toFixed(2)}deg) rotateY(${rotY.toFixed(2)}deg) scale3d(${scale}, ${scale}, 1) translateZ(0)`;

      if (spotlight && spotlightRef.current) {
        spotlightRef.current.style.opacity = '1';
        spotlightRef.current.style.background = `radial-gradient(360px circle at ${x}px ${y}px, ${
          spotlightColor || 'rgba(13, 148, 136, 0.14)'
        }, transparent 70%)`;
      }
    },
    [isReducedMotion, maxTilt, perspective, scale, spotlight, spotlightColor]
  );

  const handleMouseLeave = useCallback(() => {
    if (isReducedMotion || !cardRef.current) return;

    // Smooth return to flat position
    cardRef.current.style.transition = 'transform 400ms ease-out';
    cardRef.current.style.transform = `perspective(${perspective}px) rotateX(0deg) rotateY(0deg) scale3d(1, 1, 1) translateZ(0)`;

    if (spotlight && spotlightRef.current) {
      spotlightRef.current.style.transition = 'opacity 350ms ease-out';
      spotlightRef.current.style.opacity = '0';
    }
  }, [isReducedMotion, perspective, spotlight]);

  const handleMouseEnter = useCallback(() => {
    if (isReducedMotion || !cardRef.current) return;
    if (spotlight && spotlightRef.current) {
      spotlightRef.current.style.transition = 'none';
    }
  }, [isReducedMotion, spotlight]);

  return (
    <div
      ref={cardRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      onMouseEnter={handleMouseEnter}
      style={{
        transformStyle: 'preserve-3d',
        willChange: 'transform',
        ...style,
      }}
      className={cn('relative transition-shadow duration-300', className)}
      {...props}
    >
      {/* 3D Spotlight cursor follower */}
      {spotlight && (
        <div
          ref={spotlightRef}
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 rounded-[inherit] opacity-0 transition-opacity duration-300 z-10"
        />
      )}
      {children}
    </div>
  );
}
