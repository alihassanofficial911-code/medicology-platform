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
  scrollEnter?: boolean;
}

export default function TiltCard({
  children,
  className,
  maxTilt = 5,
  perspective = 1000,
  scale = 1.02,
  spotlight = true,
  spotlightColor,
  scrollEnter = true,
  style,
  ...props
}: TiltCardProps) {
  const cardRef = useRef<HTMLDivElement>(null);
  const spotlightRef = useRef<HTMLDivElement>(null);
  const [isReducedMotion, setIsReducedMotion] = useState(false);
  const [hasEntered, setHasEntered] = useState(false);

  useEffect(() => {
    if (typeof window !== 'undefined') {
      const media = window.matchMedia('(prefers-reduced-motion: reduce)');
      setIsReducedMotion(media.matches);
      const listener = () => setIsReducedMotion(media.matches);
      media.addEventListener('change', listener);
      return () => media.removeEventListener('change', listener);
    }
  }, []);

  // IntersectionObserver for mobile 3D scroll entrance
  useEffect(() => {
    if (!scrollEnter || isReducedMotion || !cardRef.current) return;
    const el = cardRef.current;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setHasEntered(true);
          observer.disconnect();
        }
      },
      { threshold: 0.15 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [scrollEnter, isReducedMotion]);

  const applyTilt = useCallback(
    (clientX: number, clientY: number, targetScale: number, speedMs: number = 80) => {
      if (isReducedMotion || !cardRef.current) return;

      const rect = cardRef.current.getBoundingClientRect();
      const x = clientX - rect.left;
      const y = clientY - rect.top;
      const centerX = rect.width / 2;
      const centerY = rect.height / 2;

      // Calculate tilt angles bounded by maxTilt (±5 deg)
      const rotX = Math.max(-maxTilt, Math.min(maxTilt, -((y - centerY) / centerY) * maxTilt));
      const rotY = Math.max(-maxTilt, Math.min(maxTilt, ((x - centerX) / centerX) * maxTilt));

      // Direct GPU transform manipulation for guaranteed 60fps performance
      cardRef.current.style.transition = `transform ${speedMs}ms cubic-bezier(0.16, 1, 0.3, 1)`;
      cardRef.current.style.transform = `perspective(${perspective}px) rotateX(${rotX.toFixed(2)}deg) rotateY(${rotY.toFixed(2)}deg) scale3d(${targetScale}, ${targetScale}, 1) translateZ(0)`;

      if (spotlight && spotlightRef.current) {
        spotlightRef.current.style.opacity = '1';
        spotlightRef.current.style.background = `radial-gradient(320px circle at ${x}px ${y}px, ${
          spotlightColor || 'rgba(13, 148, 136, 0.16)'
        }, transparent 70%)`;
      }
    },
    [isReducedMotion, maxTilt, perspective, spotlight, spotlightColor]
  );

  const resetTilt = useCallback(() => {
    if (isReducedMotion || !cardRef.current) return;

    // Smooth return to flat position
    cardRef.current.style.transition = 'transform 380ms ease-out';
    cardRef.current.style.transform = `perspective(${perspective}px) rotateX(0deg) rotateY(0deg) scale3d(1, 1, 1) translateZ(0)`;

    if (spotlight && spotlightRef.current) {
      spotlightRef.current.style.transition = 'opacity 300ms ease-out';
      spotlightRef.current.style.opacity = '0';
    }
  }, [isReducedMotion, perspective, spotlight]);

  // Desktop Mouse Handlers
  const handleMouseMove = useCallback(
    (e: React.MouseEvent<HTMLDivElement>) => {
      applyTilt(e.clientX, e.clientY, scale, 80);
    },
    [applyTilt, scale]
  );

  const handleMouseLeave = useCallback(() => {
    resetTilt();
  }, [resetTilt]);

  const handleMouseEnter = useCallback(() => {
    if (isReducedMotion || !cardRef.current) return;
    if (spotlight && spotlightRef.current) {
      spotlightRef.current.style.transition = 'none';
    }
  }, [isReducedMotion, spotlight]);

  // Mobile Touch Handlers
  const handleTouchStart = useCallback(
    (e: React.TouchEvent<HTMLDivElement>) => {
      if (e.touches.length > 0) {
        const touch = e.touches[0];
        applyTilt(touch.clientX, touch.clientY, 0.985, 120);
      }
    },
    [applyTilt]
  );

  const handleTouchMove = useCallback(
    (e: React.TouchEvent<HTMLDivElement>) => {
      if (e.touches.length > 0) {
        const touch = e.touches[0];
        applyTilt(touch.clientX, touch.clientY, 0.985, 60);
      }
    },
    [applyTilt]
  );

  const handleTouchEnd = useCallback(() => {
    resetTilt();
  }, [resetTilt]);

  return (
    <div
      ref={cardRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      onMouseEnter={handleMouseEnter}
      onTouchStart={handleTouchStart}
      onTouchMove={handleTouchMove}
      onTouchEnd={handleTouchEnd}
      onTouchCancel={handleTouchEnd}
      style={{
        transformStyle: 'preserve-3d',
        willChange: 'transform',
        ...style,
      }}
      className={cn(
        'relative transition-shadow duration-300',
        hasEntered ? 'mobile-3d-scroll-enter' : '',
        className
      )}
      {...props}
    >
      {/* 3D Spotlight cursor / finger follower */}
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
