'use client';

import React, { useRef, useState, useEffect } from 'react';
import { X, Download, Share2, Sparkles, Trophy, Flame, CheckCircle2, Copy } from 'lucide-react';
import { useLanguage } from '@/context/LanguageContext';
import { formatTime, getScoreLabel } from '@/lib/utils';

interface StoryShareModalProps {
  isOpen: boolean;
  onClose: () => void;
  score: number;
  totalQuestions: number;
  correctAnswers: number;
  wrongAnswers: number;
  timeTaken: number;
  subjectName: string;
}

export default function StoryShareModal({
  isOpen,
  onClose,
  score,
  totalQuestions,
  correctAnswers,
  timeTaken,
  subjectName,
}: StoryShareModalProps) {
  const { language } = useLanguage();
  const isAr = language === 'ar';
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const [isGenerating, setIsGenerating] = useState(false);
  const [copied, setCopied] = useState(false);

  // Determine grade & colors
  const isExcellent = score >= 85;
  const isPassed = score >= 60;
  const gradeLabel = isExcellent
    ? (isAr ? 'امتياز • Excellent' : 'Excellent')
    : isPassed
    ? (isAr ? 'ناجح • Passed' : 'Passed')
    : (isAr ? 'يحتاج مراجعة • Needs Review' : 'Needs Review');

  const gradeColor = isExcellent ? '#10b981' : isPassed ? '#14b8a6' : '#f59e0b';

  // Render on HTML5 canvas 1080x1080
  const renderCanvas = () => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const W = 1080;
    const H = 1080;
    canvas.width = W;
    canvas.height = H;

    // 1. Rich dark gradient background
    const bgGrad = ctx.createLinearGradient(0, 0, W, H);
    bgGrad.addColorStop(0, '#041d1a');
    bgGrad.addColorStop(0.5, '#062d28');
    bgGrad.addColorStop(1, '#0a0f1d');
    ctx.fillStyle = bgGrad;
    ctx.fillRect(0, 0, W, H);

    // 2. Subtle radial glow behind the score circle
    const glowGrad = ctx.createRadialGradient(W / 2, 450, 40, W / 2, 450, 360);
    glowGrad.addColorStop(0, isExcellent ? 'rgba(16, 185, 129, 0.28)' : 'rgba(20, 184, 166, 0.22)');
    glowGrad.addColorStop(1, 'rgba(0, 0, 0, 0)');
    ctx.fillStyle = glowGrad;
    ctx.fillRect(0, 0, W, H);

    // 3. Subtle grid lines for high-tech clinical look
    ctx.strokeStyle = 'rgba(255, 255, 255, 0.03)';
    ctx.lineWidth = 1;
    for (let x = 60; x < W; x += 80) {
      ctx.beginPath();
      ctx.moveTo(x, 0);
      ctx.lineTo(x, H);
      ctx.stroke();
    }
    for (let y = 60; y < H; y += 80) {
      ctx.beginPath();
      ctx.moveTo(0, y);
      ctx.lineTo(W, y);
      ctx.stroke();
    }

    // 4. Header: Medicology Brand
    // Logo icon box
    ctx.save();
    ctx.fillStyle = '#0d9488';
    ctx.beginPath();
    ctx.roundRect(80, 80, 64, 64, 16);
    ctx.fill();

    // Stethoscope / Cross mark
    ctx.fillStyle = '#ffffff';
    ctx.font = 'bold 36px sans-serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText('🩺', 112, 114);
    ctx.restore();

    // Platform Name & Subtitle
    ctx.fillStyle = '#ffffff';
    ctx.font = '900 38px sans-serif';
    ctx.textAlign = 'left';
    ctx.textBaseline = 'top';
    ctx.fillText('MEDICOLOGY', 160, 84);

    ctx.fillStyle = '#5eead4';
    ctx.font = '600 20px sans-serif';
    ctx.fillText('SMART MEDICAL QUESTION BANK • بنك الأسئلة الطبي الذكي', 160, 126);

    // 5. Subject Badge Top Right
    ctx.save();
    ctx.fillStyle = 'rgba(13, 148, 136, 0.2)';
    ctx.strokeStyle = '#0d9488';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.roundRect(W - 400, 80, 320, 60, 30);
    ctx.fill();
    ctx.stroke();

    ctx.fillStyle = '#2dd4bf';
    ctx.font = 'bold 22px sans-serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    const subText = subjectName.length > 18 ? subjectName.slice(0, 18) + '...' : subjectName;
    ctx.fillText(subText, W - 240, 110);
    ctx.restore();

    // 6. Central Score Ring (Circular Progress)
    const centerX = W / 2;
    const centerY = 440;
    const radius = 170;

    // Track
    ctx.beginPath();
    ctx.arc(centerX, centerY, radius, 0, Math.PI * 2);
    ctx.strokeStyle = 'rgba(255, 255, 255, 0.08)';
    ctx.lineWidth = 24;
    ctx.stroke();

    // Progress
    const startAngle = -Math.PI / 2;
    const endAngle = startAngle + (Math.PI * 2 * (score / 100));
    const ringGrad = ctx.createLinearGradient(centerX - radius, centerY - radius, centerX + radius, centerY + radius);
    ringGrad.addColorStop(0, '#34d399');
    ringGrad.addColorStop(1, '#0d9488');

    ctx.beginPath();
    ctx.arc(centerX, centerY, radius, startAngle, endAngle);
    ctx.strokeStyle = ringGrad;
    ctx.lineWidth = 24;
    ctx.lineCap = 'round';
    ctx.stroke();

    // Score Text inside ring
    ctx.fillStyle = '#ffffff';
    ctx.font = '900 110px sans-serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(`${score}%`, centerX, centerY - 15);

    // Grade Label below score
    ctx.fillStyle = gradeColor;
    ctx.font = 'bold 30px sans-serif';
    ctx.fillText(gradeLabel, centerX, centerY + 65);

    // 7. Subject Name Banner Below Ring
    ctx.fillStyle = '#f8fafc';
    ctx.font = '800 42px sans-serif';
    ctx.fillText(subjectName, centerX, 680);

    // 8. Stats Cards Row (3 Cards)
    const cardY = 740;
    const cardH = 130;
    const cardW = 280;
    const gap = 30;
    const startCardX = (W - (cardW * 3 + gap * 2)) / 2;

    const stats = [
      { icon: '🎯', label: isAr ? 'الأسئلة الصحيحة' : 'Correct Answers', val: `${correctAnswers} / ${totalQuestions}` },
      { icon: '⏱️', label: isAr ? 'الوقت المستغرق' : 'Time Taken', val: formatTime(timeTaken) },
      { icon: '🔥', label: isAr ? 'السلسلة اليومية' : 'Daily Streak', val: isAr ? 'مستمرة 🚀' : 'Active 🚀' },
    ];

    stats.forEach((st, i) => {
      const cx = startCardX + i * (cardW + gap);
      ctx.save();
      ctx.fillStyle = 'rgba(15, 23, 42, 0.7)';
      ctx.strokeStyle = 'rgba(255, 255, 255, 0.12)';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.roundRect(cx, cardY, cardW, cardH, 20);
      ctx.fill();
      ctx.stroke();

      ctx.fillStyle = '#94a3b8';
      ctx.font = '500 18px sans-serif';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'top';
      ctx.fillText(`${st.icon} ${st.label}`, cx + cardW / 2, cardY + 22);

      ctx.fillStyle = '#ffffff';
      ctx.font = 'bold 32px sans-serif';
      ctx.fillText(st.val, cx + cardW / 2, cardY + 65);
      ctx.restore();
    });

    // 9. Bottom Footer: Website Link & Verification
    ctx.fillStyle = 'rgba(45, 212, 191, 0.15)';
    ctx.strokeStyle = 'rgba(45, 212, 191, 0.4)';
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.roundRect(80, 930, W - 160, 80, 20);
    ctx.fill();
    ctx.stroke();

    ctx.fillStyle = '#5eead4';
    ctx.font = 'bold 26px sans-serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText('🌐 https://medicology-eg.vercel.app • منصة بنك الأسئلة الطبي', centerX, 970);
  };

  useEffect(() => {
    if (isOpen) {
      setTimeout(renderCanvas, 80);
    }
  }, [isOpen, score, subjectName]);

  if (!isOpen) return null;

  const handleDownload = () => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    setIsGenerating(true);
    try {
      const url = canvas.toDataURL('image/png');
      const a = document.createElement('a');
      a.href = url;
      a.download = `medicology-achievement-${score}pct.png`;
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
    } catch (err) {
      console.error(err);
    } finally {
      setIsGenerating(false);
    }
  };

  const handleNativeShare = async () => {
    const canvas = canvasRef.current;
    const shareText = isAr
      ? `🎉 حققتُ ${score}% في مادة ${subjectName} على منصة Medicology للأسئلة الإكلينيكية!\nتحدَّني على المنصة: https://medicology-eg.vercel.app`
      : `🎉 I scored ${score}% in ${subjectName} on Medicology Clinical Question Bank!\nTry it here: https://medicology-eg.vercel.app`;

    if (canvas && navigator.share && navigator.canShare) {
      try {
        canvas.toBlob(async (blob) => {
          if (!blob) return;
          const file = new File([blob], 'medicology-result.png', { type: 'image/png' });
          if (navigator.canShare({ files: [file] })) {
            await navigator.share({
              title: isAr ? 'إنجازي على منصة Medicology' : 'My Medicology Achievement',
              text: shareText,
              files: [file],
            });
            return;
          } else {
            await navigator.share({
              title: isAr ? 'إنجازي على منصة Medicology' : 'My Medicology Achievement',
              text: shareText,
              url: 'https://medicology-eg.vercel.app',
            });
          }
        });
        return;
      } catch (err) {
        // Fallback below
      }
    }

    // Fallback: Copy to clipboard & open WhatsApp
    if (navigator.clipboard) {
      navigator.clipboard.writeText(shareText);
      setCopied(true);
      setTimeout(() => setCopied(false), 3000);
    }
    const waUrl = `https://api.whatsapp.com/send?text=${encodeURIComponent(shareText)}`;
    window.open(waUrl, '_blank');
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 bg-black/75 backdrop-blur-md animate-fade-in select-none">
      <div className="bg-slate-900 border border-teal-500/30 rounded-3xl max-w-md w-full flex flex-col shadow-2xl overflow-hidden animate-scale-up text-white">
        {/* Header */}
        <div className="p-4 border-b border-slate-800 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-xl bg-teal-500/20 text-teal-400 flex items-center justify-center">
              <Sparkles className="w-4 h-4" />
            </div>
            <div>
              <h3 className="font-bold text-sm text-white">
                {isAr ? 'بطاقة مشاركة الإنجاز (Story Card)' : 'Achievement Story Card'}
              </h3>
              <p className="text-[11px] text-slate-400">
                {isAr ? 'مربعة بنسبة 1:1 مخصصة لحالات واتساب وتليجرام' : '1:1 square ratio for WhatsApp & Telegram Stories'}
              </p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="w-8 h-8 rounded-full hover:bg-slate-800 text-slate-400 hover:text-white flex items-center justify-center transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Story Card Live Preview */}
        <div className="p-4 flex flex-col items-center justify-center bg-slate-950/60">
          <div className="relative w-full max-w-[320px] aspect-square rounded-2xl overflow-hidden border-2 border-teal-500/30 shadow-2xl p-4 flex flex-col justify-between bg-gradient-to-br from-[#041d1a] via-[#062d28] to-[#0a0f1d]">
            {/* Top Row */}
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <div className="w-7 h-7 rounded-lg bg-teal-600 text-white flex items-center justify-center text-xs">
                  🩺
                </div>
                <span className="font-black text-xs tracking-wider text-teal-300">MEDICOLOGY</span>
              </div>
              <span className="text-[10px] px-2 py-0.5 rounded-full bg-teal-500/20 text-teal-300 font-bold border border-teal-500/30 truncate max-w-[120px]">
                {subjectName}
              </span>
            </div>

            {/* Score Ring Preview */}
            <div className="flex flex-col items-center justify-center my-2">
              <div className="relative w-28 h-28 flex items-center justify-center">
                <div className="absolute inset-0 rounded-full border-4 border-slate-700/50" />
                <div
                  className="absolute inset-0 rounded-full border-4 border-emerald-400"
                  style={{
                    clipPath: `polygon(50% 50%, 50% 0%, ${score >= 25 ? '100% 0%,' : ''} ${score >= 50 ? '100% 100%,' : ''} ${score >= 75 ? '0% 100%,' : ''} 0% 0%)`,
                  }}
                />
                <div className="flex flex-col items-center justify-center">
                  <span className="text-3xl font-black text-white">{score}%</span>
                  <span className="text-[9px] font-bold text-teal-400 uppercase tracking-widest">{gradeLabel}</span>
                </div>
              </div>
              <h4 className="font-bold text-xs text-slate-200 mt-2 text-center line-clamp-1">{subjectName}</h4>
            </div>

            {/* Mini Stats Pills */}
            <div className="grid grid-cols-3 gap-1.5 text-center text-[10px] py-1 bg-slate-900/60 rounded-xl border border-slate-800">
              <div>
                <span className="text-slate-400 block text-[9px]">{isAr ? 'الصحيح' : 'Correct'}</span>
                <span className="font-bold text-emerald-400">{correctAnswers}/{totalQuestions}</span>
              </div>
              <div>
                <span className="text-slate-400 block text-[9px]">{isAr ? 'الوقت' : 'Time'}</span>
                <span className="font-bold text-teal-300">{formatTime(timeTaken)}</span>
              </div>
              <div>
                <span className="text-slate-400 block text-[9px]">{isAr ? 'السلسلة' : 'Streak'}</span>
                <span className="font-bold text-amber-400">🔥 نشطة</span>
              </div>
            </div>

            {/* Link Watermark */}
            <div className="text-center text-[9px] text-teal-400/80 font-mono tracking-tight pt-1">
              medicology-eg.vercel.app
            </div>
          </div>

          {/* Hidden Canvas for 1080x1080 generation */}
          <canvas ref={canvasRef} className="hidden" width={1080} height={1080} />
        </div>

        {/* Buttons */}
        <div className="p-4 border-t border-slate-800 bg-slate-900/80 space-y-2">
          <div className="grid grid-cols-2 gap-2">
            <button
              onClick={handleDownload}
              disabled={isGenerating}
              className="py-2.5 px-3 rounded-xl bg-teal-600 hover:bg-teal-500 text-white font-bold text-xs flex items-center justify-center gap-1.5 transition-all shadow-md shadow-teal-600/30 active:scale-95 cursor-pointer"
            >
              <Download className="w-4 h-4" />
              <span>{isGenerating ? (isAr ? 'جارٍ التوليد...' : 'Generating...') : (isAr ? 'حفظ كصورة (PNG)' : 'Download PNG')}</span>
            </button>

            <button
              onClick={handleNativeShare}
              className="py-2.5 px-3 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-xs flex items-center justify-center gap-1.5 transition-all shadow-md shadow-emerald-600/30 active:scale-95 cursor-pointer"
            >
              <Share2 className="w-4 h-4" />
              <span>{copied ? (isAr ? 'تم النسخ!' : 'Copied!') : (isAr ? 'مشاركة مباشرة' : 'Share Now')}</span>
            </button>
          </div>

          <p className="text-[10px] text-slate-400 text-center">
            {isAr ? '💡 الصورة بدقة عالية 1080×1080 جاهزة للستوري على واتساب، إنستغرام، وتليجرام' : '💡 1080×1080 HD ready for WhatsApp, Instagram & Telegram stories'}
          </p>
        </div>
      </div>
    </div>
  );
}
