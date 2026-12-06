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
  FlaskConical,
  Droplets,
  ShieldCheck,
  Radio,
  Atom,
  Scan,
  Cpu,
  Zap,
  Wrench,
  Layers,
  Smile,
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
  // Lotus Applied Health Sciences courses
  'lum-y1-anatomy': Bone,
  'lum-y1-physiology': HeartPulse,
  'lum-y1-biochem': Dna,
  'lum-y1-micro-immuno': Microscope,
  'lum-y1-med-physics': Atom,
  'lum-y1-terminology-safety': ShieldCheck,
  'lum-lab-y2-clinical-chem-1': FlaskConical,
  'lum-lab-y2-hematology-1': Droplets,
  'lum-lab-y2-bacteriology': Biohazard,
  'lum-lab-y2-parasitology': Bug,
  'lum-lab-y3-clinical-chem-2': FlaskConical,
  'lum-lab-y3-immuno-serology': ShieldCheck,
  'lum-lab-y3-blood-bank': Droplets,
  'lum-lab-y3-virology-mycology': Microscope,
  'lum-lab-y4-molecular-diag': Dna,
  'lum-lab-y4-histopathology': Layers,
  'lum-lab-y4-lab-qc': Scale,
  'lum-lab-y4-clinical-path': Activity,
  'lum-rad-y2-rad-physics': Atom,
  'lum-rad-y2-rad-anatomy': Bone,
  'lum-rad-y2-conventional-xray': Scan,
  'lum-rad-y2-digital-imaging': Cpu,
  'lum-rad-y3-ct-tech': Scan,
  'lum-rad-y3-mri-tech': Radio,
  'lum-rad-y3-ultrasound': Activity,
  'lum-rad-y3-contrast-procedures': Droplets,
  'lum-rad-y4-nuclear-med': Atom,
  'lum-rad-y4-radiotherapy': Radio,
  'lum-rad-y4-interventional-rad': Stethoscope,
  'lum-rad-y4-rad-qa': ShieldCheck,
  'lum-den-y2-dental-anatomy': Smile,
  'lum-den-y2-dental-materials-1': FlaskConical,
  'lum-den-y2-complete-denture-1': Layers,
  'lum-den-y2-fixed-prostho-1': Wrench,
  'lum-den-y3-partial-denture': Layers,
  'lum-den-y3-dental-ceramics': Smile,
  'lum-den-y3-fixed-prostho-2': Wrench,
  'lum-den-y3-ortho-appliances': Scale,
  'lum-den-y4-cad-cam': Cpu,
  'lum-den-y4-implant-prostho': Wrench,
  'lum-den-y4-maxillofacial': ShieldCheck,
  'lum-den-y4-dental-lab-qa': Microscope,
  'lum-bio-y2-electronics': Zap,
  'lum-bio-y2-sensors-transducers': Radio,
  'lum-bio-y2-anatomy-phys-eng': HeartPulse,
  'lum-bio-y2-diag-devices-1': Activity,
  'lum-bio-y3-icu-life-support': HeartPulse,
  'lum-bio-y3-imaging-equip': Scan,
  'lum-bio-y3-lab-dialysis-equip': FlaskConical,
  'lum-bio-y3-microcontrollers': Cpu,
  'lum-bio-y4-or-surgical-equip': Scissors,
  'lum-bio-y4-maintenance-calib': Wrench,
  'lum-bio-y4-electrical-safety': ShieldCheck,
  'lum-bio-y4-biomed-mgmt': Users,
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
