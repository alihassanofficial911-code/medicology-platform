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
  maxTilt = 4,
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
  const rafId = useRef<number | null>(null);
  const mouseCoords = useRef<{ x: number; y: number } | null>(null);
  const [isReducedMotion, setIsReducedMotion] = useState(false);
  const [isHoverDevice, setIsHoverDevice] = useState(true);
  const [hasEntered, setHasEntered] = useState(false);

  useEffect(() => {
    if (typeof window !== 'undefined') {
      const motionMedia = window.matchMedia('(prefers-reduced-motion: reduce)');
      setIsReducedMotion(motionMedia.matches);
      const motionListener = (e: MediaQueryListEvent) => setIsReducedMotion(e.matches);
      motionMedia.addEventListener('change', motionListener);

      // Distinguish fine pointer/desktop from touch devices
      const hoverMedia = window.matchMedia('(hover: hover) and (pointer: fine)');
      setIsHoverDevice(hoverMedia.matches);
      const hoverListener = (e: MediaQueryListEvent) => setIsHoverDevice(e.matches);
      hoverMedia.addEventListener('change', hoverListener);

      return () => {
        motionMedia.removeEventListener('change', motionListener);
        hoverMedia.removeEventListener('change', hoverListener);
        if (rafId.current) cancelAnimationFrame(rafId.current);
      };
    }
  }, []);

  // IntersectionObserver for lightweight one-time GPU scroll entrance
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
      { threshold: 0.12 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [scrollEnter, isReducedMotion]);

  const updateTiltRAF = useCallback(() => {
    if (isReducedMotion || !cardRef.current || !isHoverDevice || !mouseCoords.current) {
      rafId.current = null;
      return;
    }

    const rect = cardRef.current.getBoundingClientRect();
    const x = mouseCoords.current.x - rect.left;
    const y = mouseCoords.current.y - rect.top;
    const centerX = rect.width / 2;
    const centerY = rect.height / 2;

    // Calculate tilt angles bounded by maxTilt (±4 deg)
    const rotX = Math.max(-maxTilt, Math.min(maxTilt, -((y - centerY) / centerY) * maxTilt));
    const rotY = Math.max(-maxTilt, Math.min(maxTilt, ((x - centerX) / centerX) * maxTilt));

    cardRef.current.style.transition = 'transform 70ms cubic-bezier(0.16, 1, 0.3, 1)';
    cardRef.current.style.transform = `perspective(${perspective}px) rotateX(${rotX.toFixed(2)}deg) rotateY(${rotY.toFixed(2)}deg) translateZ(4px) scale3d(${scale}, ${scale}, 1)`;

    if (spotlight && spotlightRef.current) {
      spotlightRef.current.style.opacity = '1';
      spotlightRef.current.style.background = `radial-gradient(320px circle at ${x}px ${y}px, ${
        spotlightColor || 'rgba(13, 148, 136, 0.16)'
      }, transparent 70%)`;
    }

    rafId.current = null;
  }, [isReducedMotion, isHoverDevice, maxTilt, perspective, scale, spotlight, spotlightColor]);

  const handleMouseMove = useCallback(
    (e: React.MouseEvent<HTMLDivElement>) => {
      if (!isHoverDevice || isReducedMotion) return;
      mouseCoords.current = { x: e.clientX, y: e.clientY };

      if (!rafId.current) {
        rafId.current = requestAnimationFrame(updateTiltRAF);
      }
    },
    [isHoverDevice, isReducedMotion, updateTiltRAF]
  );

  const resetTilt = useCallback(() => {
    if (rafId.current) {
      cancelAnimationFrame(rafId.current);
      rafId.current = null;
    }
    mouseCoords.current = null;

    if (isReducedMotion || !cardRef.current || !isHoverDevice) return;

    cardRef.current.style.transition = 'transform 350ms cubic-bezier(0.22, 1, 0.36, 1)';
    cardRef.current.style.transform = `perspective(${perspective}px) rotateX(0deg) rotateY(0deg) translateZ(0) scale3d(1, 1, 1)`;

    if (spotlight && spotlightRef.current) {
      spotlightRef.current.style.transition = 'opacity 300ms ease-out';
      spotlightRef.current.style.opacity = '0';
    }
  }, [isReducedMotion, isHoverDevice, perspective, spotlight]);

  const handleMouseLeave = useCallback(() => {
    if (!isHoverDevice) return;
    resetTilt();
  }, [isHoverDevice, resetTilt]);

  const handleMouseEnter = useCallback(() => {
    if (isReducedMotion || !cardRef.current || !isHoverDevice) return;
    if (spotlight && spotlightRef.current) {
      spotlightRef.current.style.transition = 'none';
    }
  }, [isReducedMotion, isHoverDevice, spotlight]);

  return (
    <div
      ref={cardRef}
      onMouseMove={isHoverDevice ? handleMouseMove : undefined}
      onMouseLeave={isHoverDevice ? handleMouseLeave : undefined}
      onMouseEnter={isHoverDevice ? handleMouseEnter : undefined}
      style={{
        transformStyle: isHoverDevice ? 'preserve-3d' : undefined,
        willChange: isHoverDevice ? 'transform' : undefined,
        ...style,
      }}
      className={cn(
        'relative transition-all duration-200',
        !isHoverDevice && 'active:scale-[0.98] transition-transform duration-200 ease-out',
        hasEntered ? 'mobile-3d-scroll-enter' : '',
        className
      )}
      {...props}
    >
      {/* 3D Spotlight cursor follower for desktop fine pointer */}
      {spotlight && isHoverDevice && (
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
