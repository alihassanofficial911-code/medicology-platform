'use client';

import React from 'react';

function PulseBar({ className = '' }: { className?: string }) {
  return (
    <div
      className={`animate-pulse rounded-xl bg-slate-200/80 dark:bg-slate-800/80 ${className}`}
    />
  );
}

/** Matches /subjects grid layout to prevent CLS */
export function SubjectsPageSkeleton() {
  return (
    <div className="max-w-6xl mx-auto px-4 py-4 md:py-8 space-y-6" aria-busy="true" aria-label="Loading subjects">
      {/* Faculty track switcher */}
      <div className="flex justify-center">
        <PulseBar className="h-12 w-80 rounded-2xl" />
      </div>

      {/* Heading */}
      <div className="flex flex-col items-center space-y-2.5">
        <PulseBar className="h-6 w-52 rounded-full" />
        <PulseBar className="h-9 w-72 sm:w-96" />
        <PulseBar className="h-4 w-64 sm:w-[440px]" />
      </div>

      {/* Filter bar */}
      <div className="card p-4 rounded-2xl border border-slate-200 dark:border-slate-800 space-y-3">
        <div className="flex flex-wrap gap-2">
          {Array.from({ length: 6 }).map((_, i) => (
            <PulseBar key={i} className="h-9 w-24 rounded-xl" />
          ))}
        </div>
        <PulseBar className="h-11 w-full rounded-xl" />
      </div>

      {/* 6 Subject cards */}
      <div className="grid grid-cols-2 md:grid-cols-3 gap-3 sm:gap-5">
        {Array.from({ length: 6 }).map((_, i) => (
          <div
            key={i}
            className="card p-4 sm:p-5 rounded-2xl border border-slate-200/80 dark:border-slate-800 space-y-3.5"
          >
            <div className="flex items-start justify-between gap-2">
              <PulseBar className="w-11 h-11 rounded-2xl shrink-0" />
              <PulseBar className="h-5 w-16 rounded-full" />
            </div>
            <div className="space-y-2">
              <PulseBar className="h-5 w-3/4" />
              <PulseBar className="h-3.5 w-1/2" />
            </div>
            <PulseBar className="h-2 w-full rounded-full" />
            <PulseBar className="h-9 w-full rounded-xl" />
          </div>
        ))}
      </div>
    </div>
  );
}

/** Matches /quiz setup page layout to prevent CLS */
export function QuizSetupSkeleton() {
  return (
    <div className="max-w-2xl mx-auto px-4 py-4 md:py-8 space-y-5" aria-busy="true" aria-label="Loading quiz setup">
      <PulseBar className="h-24 w-full rounded-2xl" />
      <PulseBar className="h-20 w-full rounded-2xl" />
      <div className="max-w-lg mx-auto">
        <PulseBar className="h-12 w-full rounded-2xl" />
      </div>
      <div className="card p-5 sm:p-6 rounded-2xl border border-slate-200/80 dark:border-slate-800 space-y-5">
        <div className="space-y-2 pb-3 border-b border-slate-100 dark:border-slate-800">
          <PulseBar className="h-6 w-48" />
          <PulseBar className="h-3.5 w-64" />
        </div>
        <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5">
          {Array.from({ length: 6 }).map((_, i) => (
            <PulseBar key={i} className="h-16 rounded-xl" />
          ))}
        </div>
        <div className="grid grid-cols-2 gap-3">
          <PulseBar className="h-14 rounded-xl" />
          <PulseBar className="h-14 rounded-xl" />
        </div>
        <PulseBar className="h-12 w-full rounded-xl" />
      </div>
    </div>
  );
}

/** Matches /flashcards 3D deck layout to prevent CLS */
export function FlashcardsSkeleton() {
  return (
    <div className="max-w-2xl mx-auto px-4 py-6 sm:py-8 space-y-6" aria-busy="true" aria-label="Loading flashcards">
      <div className="flex flex-col items-center space-y-2">
        <PulseBar className="h-7 w-44 rounded-full" />
        <PulseBar className="h-8 w-64" />
        <PulseBar className="h-4 w-72" />
      </div>
      <div className="flex gap-2 overflow-hidden">
        {Array.from({ length: 5 }).map((_, i) => (
          <PulseBar key={i} className="h-9 w-24 rounded-full shrink-0" />
        ))}
      </div>
      <div className="card p-6 rounded-3xl border border-slate-200/80 dark:border-slate-800 min-h-[340px] flex flex-col justify-between space-y-4">
        <div className="flex items-center justify-between">
          <PulseBar className="h-6 w-32 rounded-full" />
          <PulseBar className="h-5 w-14 rounded-lg" />
        </div>
        <div className="space-y-3 my-auto">
          <PulseBar className="h-6 w-4/5 mx-auto" />
          <PulseBar className="h-4 w-full" />
          <PulseBar className="h-4 w-5/6" />
          <PulseBar className="h-4 w-2/3" />
        </div>
        <PulseBar className="h-4 w-40 mx-auto" />
      </div>
      <div className="grid grid-cols-2 gap-3">
        <PulseBar className="h-12 rounded-2xl" />
        <PulseBar className="h-12 rounded-2xl" />
      </div>
    </div>
  );
}

/** Matches /stats (Analytics) cards & charts layout to prevent CLS */
export function StatsPageSkeleton() {
  return (
    <div className="max-w-5xl mx-auto px-4 py-8 space-y-6" aria-busy="true" aria-label="Loading analytics">
      <div className="flex flex-col items-center space-y-2">
        <PulseBar className="h-9 w-56" />
        <PulseBar className="h-4 w-72" />
      </div>
      <PulseBar className="h-28 w-full rounded-2xl" />
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {Array.from({ length: 4 }).map((_, i) => (
          <div key={i} className="card p-5 rounded-2xl border border-slate-200/80 dark:border-slate-800 space-y-2.5 flex flex-col items-center">
            <PulseBar className="w-9 h-9 rounded-xl" />
            <PulseBar className="h-7 w-16" />
            <PulseBar className="h-3.5 w-24" />
          </div>
        ))}
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="card p-5 rounded-2xl border border-slate-200/80 dark:border-slate-800 space-y-4">
          <PulseBar className="h-5 w-36" />
          <PulseBar className="h-[250px] w-full rounded-xl" />
        </div>
        <div className="card p-5 rounded-2xl border border-slate-200/80 dark:border-slate-800 space-y-4">
          <PulseBar className="h-5 w-40" />
          <PulseBar className="h-[250px] w-full rounded-xl" />
        </div>
      </div>
    </div>
  );
}

/** Matches /account profile + academic + devices layout to prevent CLS */
export function AccountPageSkeleton() {
  return (
    <div className="min-h-screen py-10 px-4 sm:px-6 lg:px-8 max-w-4xl mx-auto space-y-6" aria-busy="true" aria-label="Loading account">
      <div className="card p-6 sm:p-8 rounded-3xl border border-slate-200/80 dark:border-slate-800 flex flex-col sm:flex-row items-center sm:items-start gap-6">
        <PulseBar className="w-20 h-20 rounded-2xl shrink-0" />
        <div className="flex-1 w-full space-y-3">
          <PulseBar className="h-7 w-48" />
          <PulseBar className="h-4 w-56" />
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1">
            <PulseBar className="h-4 w-40" />
            <PulseBar className="h-4 w-36" />
          </div>
        </div>
      </div>
      <div className="card p-6 rounded-3xl border border-slate-200/80 dark:border-slate-800 space-y-4">
        <div className="flex items-center justify-between">
          <PulseBar className="h-6 w-48" />
          <PulseBar className="h-9 w-28 rounded-xl" />
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          <PulseBar className="h-16 rounded-2xl" />
          <PulseBar className="h-16 rounded-2xl" />
        </div>
      </div>
      <div className="card p-6 rounded-3xl border border-slate-200/80 dark:border-slate-800 space-y-3">
        <PulseBar className="h-6 w-44" />
        <DevicesListSkeleton />
      </div>
    </div>
  );
}

export function DevicesListSkeleton() {
  return (
    <div className="space-y-3" aria-busy="true">
      {Array.from({ length: 2 }).map((_, i) => (
        <div
          key={i}
          className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200/70 dark:border-slate-700/70 flex items-center gap-3"
        >
          <PulseBar className="w-10 h-10 rounded-xl shrink-0" />
          <div className="flex-1 space-y-2">
            <PulseBar className="h-4 w-40" />
            <PulseBar className="h-3 w-28" />
          </div>
        </div>
      ))}
    </div>
  );
}

/** Compact card skeleton for weak-areas preview panel */
export function WeakAreasCardSkeleton() {
  return (
    <div className="card p-5 sm:p-6 rounded-2xl border border-slate-200/80 dark:border-slate-800 space-y-4" aria-busy="true">
      <div className="flex items-center justify-between gap-3">
        <div className="space-y-2 flex-1">
          <PulseBar className="h-5 w-52" />
          <PulseBar className="h-3.5 w-72 max-w-full" />
        </div>
        <PulseBar className="w-11 h-11 rounded-2xl shrink-0" />
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
        <PulseBar className="h-16 rounded-xl" />
        <PulseBar className="h-16 rounded-xl" />
        <PulseBar className="h-16 rounded-xl" />
      </div>
      <PulseBar className="h-11 w-full rounded-xl" />
    </div>
  );
}
