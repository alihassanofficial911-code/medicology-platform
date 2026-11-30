'use client';

import { useEffect, useState, useRef } from 'react';
import { usePathname } from 'next/navigation';

export default function RouteProgressBar() {
  const pathname = usePathname();
  const [isNavigating, setIsNavigating] = useState(false);
  const [isComplete, setIsComplete] = useState(false);
  const timeoutRef = useRef<NodeJS.Timeout | null>(null);

  useEffect(() => {
    // Trigger the progress animation on route change
    setIsNavigating(true);
    setIsComplete(false);

    if (timeoutRef.current) clearTimeout(timeoutRef.current);

    // After the animation "fills", mark it complete and fade out
    timeoutRef.current = setTimeout(() => {
      setIsComplete(true);
      // Then hide entirely
      setTimeout(() => {
        setIsNavigating(false);
        setIsComplete(false);
      }, 350);
    }, 500);

    return () => {
      if (timeoutRef.current) clearTimeout(timeoutRef.current);
    };
  }, [pathname]);

  if (!isNavigating) return null;

  return (
    <div
      className={`fixed top-0 left-0 right-0 z-[100] h-[2.5px] pointer-events-none transition-opacity duration-300 ${
        isComplete ? 'opacity-0' : 'opacity-100'
      }`}
    >
      <div
        className={`h-full bg-gradient-to-r from-teal-500 via-emerald-400 to-teal-600 rounded-r-full shadow-sm shadow-teal-500/30 ${
          isComplete ? 'w-full' : 'animate-progress-bar'
        }`}
      />
    </div>
  );
}
