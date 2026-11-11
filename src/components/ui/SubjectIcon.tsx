'use client';

import React from 'react';
import {
  Bone,
  HeartPulse,
  Dna,
  Microscope,
  Biohazard,
  Pill,
  TestTubes,
  Bug,
  Users,
  Scale,
  Eye,
  Ear,
  Baby,
  Activity,
  Stethoscope,
  Scissors,
  LucideIcon,
} from 'lucide-react';
import { cn } from '@/lib/utils';

const SUBJECT_ICON_MAP: Record<string, LucideIcon> = {
  anatomy: Bone,
  physiology: HeartPulse,
  biochemistry: Dna,
  histology: Microscope,
  pathology: Biohazard,
  pharmacology: Pill,
  microbiology: TestTubes,
  parasitology: Bug,
  'community-medicine': Users,
  community: Users,
  'forensic-toxicology': Scale,
  forensic: Scale,
  ophthalmology: Eye,
  ent: Ear,
  pediatrics: Baby,
  obgyn: Activity,
  'internal-medicine': Stethoscope,
  'general-surgery': Scissors,
};

interface SubjectIconProps {
  subjectId: string;
  size?: 'xs' | 'sm' | 'md' | 'lg' | 'xl';
  className?: string;
  iconClassName?: string;
  plain?: boolean;
}

const SIZE_STYLES = {
  xs: { box: 'w-7 h-7 rounded-lg', icon: 'w-3.5 h-3.5' },
  sm: { box: 'w-8 h-8 rounded-lg', icon: 'w-4 h-4' },
  md: { box: 'w-10 h-10 md:w-11 md:h-11 rounded-xl', icon: 'w-5 h-5 md:w-5.5 md:h-5.5' },
  lg: { box: 'w-12 h-12 md:w-14 md:h-14 rounded-2xl', icon: 'w-6 h-6 md:w-7 md:h-7' },
  xl: { box: 'w-16 h-16 rounded-2xl', icon: 'w-8 h-8' },
};

export default function SubjectIcon({
  subjectId,
  size = 'md',
  className,
  iconClassName,
  plain = false,
}: SubjectIconProps) {
  const normalizedId = (subjectId || '').toLowerCase().trim();
  const IconComponent = SUBJECT_ICON_MAP[normalizedId] || Stethoscope;
  const sizeConfig = SIZE_STYLES[size] || SIZE_STYLES.md;

  if (plain) {
    return <IconComponent className={cn(sizeConfig.icon, 'text-teal-600 dark:text-teal-400', iconClassName)} />;
  }

  return (
    <div
      className={cn(
        'inline-flex items-center justify-center flex-shrink-0 select-none transition-transform duration-300',
        'bg-gradient-to-br from-teal-500/15 via-emerald-500/10 to-teal-600/5',
        'border border-teal-500/25 dark:border-teal-500/30',
        'text-teal-600 dark:text-teal-400 shadow-sm shadow-teal-500/10',
        sizeConfig.box,
        className
      )}
    >
      <IconComponent className={cn(sizeConfig.icon, 'stroke-[2.2]', iconClassName)} />
    </div>
  );
}
