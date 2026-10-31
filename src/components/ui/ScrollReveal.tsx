'use client';

import React, { useRef, useState, useEffect } from 'react';

interface ScrollRevealProps {
  children: React.ReactNode;
  className?: string;
  delay?: number;
  staggerIndex?: number;
  staggerStep?: number;
  threshold?: number;
  direction?: 'up' | 'down' | 'left' | 'right' | 'none';
  triggerOnce?: boolean;
  as?: React.ElementType;
}

export default function ScrollReveal({
  children,
  className = '',
  delay = 0,
  staggerIndex = 0,
  staggerStep = 80,
  threshold = 0.12,
  direction = 'up',
  triggerOnce = true,
  as: Component = 'div',
}: ScrollRevealProps) {
  const domRef = useRef<HTMLDivElement>(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const node = domRef.current;
    if (!node) return;

    // Check if user prefers reduced motion
    if (typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setIsVisible(true);
      return;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          if (triggerOnce) {
            observer.disconnect();
          }
        } else if (!triggerOnce) {
          setIsVisible(false);
        }
      },
      {
        threshold,
        rootMargin: '0px 0px -30px 0px',
      }
    );

    observer.observe(node);

    return () => {
      observer.disconnect();
    };
  }, [threshold, triggerOnce]);

  const totalDelay = delay + staggerIndex * staggerStep;

  // Initial transform based on direction (Apple-style sleek fluid motion)
  const getHiddenTransform = () => {
    switch (direction) {
      case 'up':
        return 'translateY(22px) scale(0.985)';
      case 'down':
        return 'translateY(-22px) scale(0.985)';
      case 'left':
        return 'translateX(22px) scale(0.985)';
      case 'right':
        return 'translateX(-22px) scale(0.985)';
      case 'none':
        return 'scale(0.985)';
      default:
        return 'translateY(22px) scale(0.985)';
    }
  };

  const style: React.CSSProperties = {
    opacity: isVisible ? 1 : 0,
    transform: isVisible ? 'translate(0px, 0px) scale(1)' : getHiddenTransform(),
    filter: isVisible ? 'blur(0px)' : 'blur(4px)',
    transition: 'opacity 600ms cubic-bezier(0.16, 1, 0.3, 1), transform 600ms cubic-bezier(0.16, 1, 0.3, 1), filter 600ms cubic-bezier(0.16, 1, 0.3, 1)',
    transitionDelay: `${totalDelay}ms`,
    willChange: 'opacity, transform, filter',
  };

  return (
    <Component ref={domRef} style={style} className={className}>
      {children}
    </Component>
  );
}
