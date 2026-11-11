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

/**
 * Interactive 3D tilt container with radial spotlight glow on desktop hover
 * and lightweight press feedback on touch devices.
 */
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
  const rafId = useRef<number | null>(null);
  const mouseCoords = useRef<{ x: number; y: number } | null>(null);
  const lastTouchTimeRef = useRef<number>(0);

  const [isReducedMotion, setIsReducedMotion] = useState(false);
  const [isHoverDevice, setIsHoverDevice] = useState(true);
  const [isScrollAnimating, setIsScrollAnimating] = useState(false);

  useEffect(() => {
    if (typeof window === 'undefined') return;

    const motionMedia = window.matchMedia('(prefers-reduced-motion: reduce)');
    setIsReducedMotion(motionMedia.matches);
    const motionListener = (e: MediaQueryListEvent) => setIsReducedMotion(e.matches);
    motionMedia.addEventListener('change', motionListener);

    // Use any-hover so desktop laptops with touchscreens retain mouse 3D tilt
    const hoverMedia = window.matchMedia('(any-hover: hover)');
    setIsHoverDevice(hoverMedia.matches);
    const hoverListener = (e: MediaQueryListEvent) => setIsHoverDevice(e.matches);
    hoverMedia.addEventListener('change', hoverListener);

    return () => {
      motionMedia.removeEventListener('change', motionListener);
      hoverMedia.removeEventListener('change', hoverListener);
      if (rafId.current) cancelAnimationFrame(rafId.current);
    };
  }, []);

  // Lightweight one-time scroll entrance that cleans up after completion
  // so animation-fill-mode never overrides runtime inline transform on hover.
  useEffect(() => {
    if (!scrollEnter || isReducedMotion || !cardRef.current) return;
    const el = cardRef.current;
    let clearTimer: ReturnType<typeof setTimeout> | null = null;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsScrollAnimating(true);
          clearTimer = setTimeout(() => setIsScrollAnimating(false), 480);
          observer.disconnect();
        }
      },
      { threshold: 0.12 }
    );
    observer.observe(el);

    return () => {
      observer.disconnect();
      if (clearTimer) clearTimeout(clearTimer);
    };
  }, [scrollEnter, isReducedMotion]);

  const isRecentTouch = () => Date.now() - lastTouchTimeRef.current < 800;

  const updateTiltRAF = useCallback(() => {
    if (isReducedMotion || !cardRef.current || !isHoverDevice || !mouseCoords.current) {
      rafId.current = null;
      return;
    }

    const rect = cardRef.current.getBoundingClientRect();
    if (rect.width === 0 || rect.height === 0) {
      rafId.current = null;
      return;
    }

    const x = mouseCoords.current.x - rect.left;
    const y = mouseCoords.current.y - rect.top;
    const centerX = rect.width / 2;
    const centerY = rect.height / 2;

    const rotX = Math.max(-maxTilt, Math.min(maxTilt, -((y - centerY) / centerY) * maxTilt));
    const rotY = Math.max(-maxTilt, Math.min(maxTilt, ((x - centerX) / centerX) * maxTilt));

    cardRef.current.style.transition = 'transform 80ms ease-out';
    cardRef.current.style.transform = `perspective(${perspective}px) rotateX(${rotX.toFixed(
      2
    )}deg) rotateY(${rotY.toFixed(2)}deg) translateZ(6px) scale3d(${scale}, ${scale}, 1)`;

    if (spotlight && spotlightRef.current) {
      spotlightRef.current.style.opacity = '1';
      spotlightRef.current.style.background = `radial-gradient(320px circle at ${x}px ${y}px, ${
        spotlightColor || 'rgba(13, 148, 136, 0.16)'
      }, transparent 70%)`;
    }

    rafId.current = null;
  }, [isReducedMotion, isHoverDevice, maxTilt, perspective, scale, spotlight, spotlightColor]);

  const handleMouseEnter = useCallback(() => {
    if (isReducedMotion || !cardRef.current || !isHoverDevice || isRecentTouch()) return;
    if (isScrollAnimating) setIsScrollAnimating(false);
    if (spotlight && spotlightRef.current) {
      spotlightRef.current.style.transition = 'opacity 180ms ease-out';
    }
  }, [isReducedMotion, isHoverDevice, isScrollAnimating, spotlight]);

  const handleMouseMove = useCallback(
    (e: React.MouseEvent<HTMLDivElement>) => {
      if (!isHoverDevice || isReducedMotion || isRecentTouch()) return;
      if (isScrollAnimating) setIsScrollAnimating(false);
      mouseCoords.current = { x: e.clientX, y: e.clientY };

      if (!rafId.current) {
        rafId.current = requestAnimationFrame(updateTiltRAF);
      }
    },
    [isHoverDevice, isReducedMotion, isScrollAnimating, updateTiltRAF]
  );

  const resetTilt = useCallback(() => {
    if (rafId.current) {
      cancelAnimationFrame(rafId.current);
      rafId.current = null;
    }
    mouseCoords.current = null;

    if (isReducedMotion || !cardRef.current || !isHoverDevice) return;

    cardRef.current.style.transition = 'transform 350ms ease-out';
    cardRef.current.style.transform = `perspective(${perspective}px) rotateX(0deg) rotateY(0deg) translateZ(0px) scale3d(1, 1, 1)`;

    if (spotlight && spotlightRef.current) {
      spotlightRef.current.style.transition = 'opacity 300ms ease-out';
      spotlightRef.current.style.opacity = '0';
    }
  }, [isReducedMotion, isHoverDevice, perspective, spotlight]);

  const handleMouseLeave = useCallback(() => {
    if (!isHoverDevice) return;
    resetTilt();
  }, [isHoverDevice, resetTilt]);

  const handleTouchStart = useCallback(() => {
    lastTouchTimeRef.current = Date.now();
  }, []);

  return (
    <div
      ref={cardRef}
      onMouseMove={isHoverDevice ? handleMouseMove : undefined}
      onMouseLeave={isHoverDevice ? handleMouseLeave : undefined}
      onMouseEnter={isHoverDevice ? handleMouseEnter : undefined}
      onTouchStart={handleTouchStart}
      onAnimationEnd={() => {
        if (isScrollAnimating) setIsScrollAnimating(false);
      }}
      style={{
        transformStyle: isHoverDevice ? 'preserve-3d' : undefined,
        willChange: isHoverDevice ? 'transform' : undefined,
        ...style,
      }}
      className={cn(
        'relative',
        !isHoverDevice && 'active:scale-[0.98] transition-transform duration-200 ease-out',
        isScrollAnimating ? 'mobile-3d-scroll-enter' : '',
        className
      )}
      {...props}
    >
      {/* Radial Spotlight glow tracking mouse pointer on desktop */}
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
