'use client';

import React, { useState } from 'react';
import { ZoomIn, ZoomOut, RotateCw, X, Maximize2 } from 'lucide-react';

interface ImageLightboxProps {
  src: string;
  alt: string;
  caption?: string;
  className?: string;
}

export default function ImageLightbox({ src, alt, caption, className = '' }: ImageLightboxProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [zoomLevel, setZoomLevel] = useState(1);
  const [rotation, setRotation] = useState(0);

  const handleOpen = () => {
    setZoomLevel(1);
    setRotation(0);
    setIsOpen(true);
  };

  const handleClose = () => {
    setIsOpen(false);
  };

  const zoomIn = () => setZoomLevel((prev) => Math.min(3, prev + 0.3));
  const zoomOut = () => setZoomLevel((prev) => Math.max(0.7, prev - 0.3));
  const rotate = () => setRotation((prev) => (prev + 90) % 360);

  return (
    <>
      {/* Thumbnail trigger */}
      <div className={`relative group cursor-pointer overflow-hidden rounded-xl bg-slate-100 dark:bg-slate-800 ${className}`}>
        <img
          src={src}
          alt={alt}
          loading="lazy"
          decoding="async"
          onClick={handleOpen}
          className="w-full max-h-72 object-contain transition-transform group-hover:scale-105 duration-200"
        />
        <button
          type="button"
          onClick={handleOpen}
          className="absolute bottom-2 left-2 px-2.5 py-1 rounded-lg bg-black/60 text-white text-xs flex items-center gap-1.5 backdrop-blur-sm opacity-90 group-hover:opacity-100 transition-opacity"
        >
          <Maximize2 className="w-3.5 h-3.5" />
          <span>تكبير الصورة (Zoom)</span>
        </button>
      </div>

      {/* Lightbox Modal */}
      {isOpen && (
        <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-md flex flex-col items-center justify-center p-4 animate-fade-in">
          {/* Top Control Bar */}
          <div className="w-full max-w-4xl flex items-center justify-between text-white pb-3 mb-2 border-b border-white/10">
            <div className="text-sm font-semibold truncate pr-4">
              {caption || alt}
            </div>
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={zoomIn}
                className="p-2 rounded-lg bg-white/10 hover:bg-white/20 text-white transition-colors"
                title="Zoom In"
              >
                <ZoomIn className="w-5 h-5" />
              </button>
              <button
                type="button"
                onClick={zoomOut}
                className="p-2 rounded-lg bg-white/10 hover:bg-white/20 text-white transition-colors"
                title="Zoom Out"
              >
                <ZoomOut className="w-5 h-5" />
              </button>
              <button
                type="button"
                onClick={rotate}
                className="p-2 rounded-lg bg-white/10 hover:bg-white/20 text-white transition-colors"
                title="Rotate 90°"
              >
                <RotateCw className="w-5 h-5" />
              </button>
              <button
                type="button"
                onClick={handleClose}
                className="p-2 rounded-lg bg-red-600/80 hover:bg-red-600 text-white transition-colors mr-2"
                title="Close (إغلاق)"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
          </div>

          {/* Image Display Area */}
          <div className="flex-1 w-full max-w-4xl flex items-center justify-center overflow-auto p-2">
            <img
              src={src}
              alt={alt}
              decoding="async"
              style={{
                transform: `scale(${zoomLevel}) rotate(${rotation}deg)`,
                transition: 'transform 0.2s ease-out',
              }}
              className="max-h-[75vh] max-w-full object-contain rounded-lg shadow-2xl select-none"
            />
          </div>

          {caption && (
            <p className="text-xs text-slate-300 text-center max-w-xl mt-2">
              {caption}
            </p>
          )}
        </div>
      )}
    </>
  );
}
