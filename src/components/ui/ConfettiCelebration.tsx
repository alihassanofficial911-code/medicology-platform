'use client';

import React, { useEffect, useRef } from 'react';

interface ConfettiCelebrationProps {
  durationMs?: number;
  particleCount?: number;
  onComplete?: () => void;
  className?: string;
}

export default function ConfettiCelebration({
  durationMs = 3200,
  particleCount = 75,
  onComplete,
  className = '',
}: ConfettiCelebrationProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);

    const handleResize = () => {
      if (!canvas) return;
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
    };
    window.addEventListener('resize', handleResize);

    const colors = ['#0d9488', '#10b981', '#14b8a6', '#f59e0b', '#6366f1', '#ec4899', '#3b82f6'];

    interface Particle {
      x: number;
      y: number;
      size: number;
      color: string;
      speedX: number;
      speedY: number;
      rotation: number;
      rotationSpeed: number;
      shape: 'rect' | 'circle';
    }

    const particles: Particle[] = [];
    for (let i = 0; i < particleCount; i++) {
      particles.push({
        x: Math.random() * width,
        y: -20 - Math.random() * 50,
        size: Math.random() * 8 + 5,
        color: colors[Math.floor(Math.random() * colors.length)],
        speedX: (Math.random() - 0.5) * 4,
        speedY: Math.random() * 3 + 2.5,
        rotation: Math.random() * 360,
        rotationSpeed: (Math.random() - 0.5) * 8,
        shape: Math.random() > 0.4 ? 'rect' : 'circle',
      });
    }

    let animationFrameId: number;
    const startTime = performance.now();

    const render = (currentTime: number) => {
      const elapsed = currentTime - startTime;
      if (elapsed > durationMs) {
        ctx.clearRect(0, 0, width, height);
        if (onComplete) onComplete();
        return;
      }

      ctx.clearRect(0, 0, width, height);

      // Fade out in the last 600ms
      const fadeFactor = elapsed > durationMs - 600 ? (durationMs - elapsed) / 600 : 1;
      ctx.globalAlpha = Math.max(0, Math.min(1, fadeFactor));

      for (const p of particles) {
        p.x += p.speedX;
        p.y += p.speedY;
        p.rotation += p.rotationSpeed;

        ctx.save();
        ctx.translate(p.x, p.y);
        ctx.rotate((p.rotation * Math.PI) / 180);
        ctx.fillStyle = p.color;

        if (p.shape === 'rect') {
          ctx.fillRect(-p.size / 2, -p.size / 4, p.size, p.size / 2);
        } else {
          ctx.beginPath();
          ctx.arc(0, 0, p.size / 2.5, 0, Math.PI * 2);
          ctx.fill();
        }
        ctx.restore();
      }

      animationFrameId = requestAnimationFrame(render);
    };

    animationFrameId = requestAnimationFrame(render);

    return () => {
      cancelAnimationFrame(animationFrameId);
      window.removeEventListener('resize', handleResize);
    };
  }, [durationMs, particleCount, onComplete]);

  return (
    <canvas
      ref={canvasRef}
      className={`fixed inset-0 pointer-events-none z-50 ${className}`}
      style={{ willChange: 'opacity' }}
    />
  );
}

/**
 * Mini Confetti / Sparkle Burst for Quiz Options
 */
export function OptionSparkleBurst() {
  return (
    <div className="absolute -top-3 -right-2 pointer-events-none z-20 flex items-center gap-1 animate-bounce">
      <span className="text-base animate-pulse">✨</span>
      <span className="text-xs px-1.5 py-0.5 rounded-full bg-emerald-500 text-white font-black shadow-sm text-[10px]">
        +1 إجابة صحيحة
      </span>
      <span className="text-base animate-pulse">🎉</span>
    </div>
  );
}
