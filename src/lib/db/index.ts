import fs from 'fs';
import path from 'path';
import crypto from 'crypto';
import { supabaseAdmin, isSupabaseServerConfigured } from '@/lib/supabase/server';
import {
  Question,
  Subject,
  Chapter,
  UserProfile,
  DeviceSession,
  DeviceSwitchLog,
  DeviceResetAudit,
  UserSubscription,
  ActivationCode,
  StudentTestimonial,
  QuestionReport,
  QuestionNote,
  SpacedRepetitionItem,
  ManualPaymentRequest,
  UnmatchedPaymentRecord,
  RefundRequest,
  SiteSettings,
  Difficulty,
  YearLevel,
  SubscriptionPlanType,
  Video,
  VideoProgress,
  PublicVideoInfo,
  VideoProvider,
  FacultyType,
  LotusDepartmentId,
  VerificationStatus,
} from '@/lib/types';
import {
  allQuestions,
  subjects,
  allSubjectsCatalog,
  doesYearPassCoverSubject,
  getSubjectById as getCatalogSubjectById,
} from '@/lib/sample-data';
import {
  isLotusDepartmentId,
  isLotusSubjectId,
  LOTUS_UNIVERSITY_NAME_AR,
} from '@/lib/data/lotusAppliedHealth';
import { hashPassword, validateAdminPasswordComplexity } from '@/lib/server/auth';
import {
  isValidPlanType,
  parseValidYearLevel,
  SENTINEL_PAYMOB_USER_IDS,
} from '@/lib/server/paymob';

// -------------------------------------------------------------
// Local Server-Side Persistent Store Path
// -------------------------------------------------------------
const DATA_DIR = path.join(process.cwd(), '.data');
const DB_FILE = path.join(DATA_DIR, 'database.json');

// Single Active Device Setting (Configurable via environment, default: 1)
export const MAX_ACTIVE_DEVICES = parseInt(process.env.MAX_ACTIVE_DEVICES || '1', 10);

const promoRedeemLocks = new Map<string, Promise<unknown>>();
async function withPromoRedeemLock<T>(key: string, fn: () => Promise<T>): Promise<T> {
  const prev = promoRedeemLocks.get(key) ?? Promise.resolve();
  let release!: () => void;
  const gate = new Promise<void>((resolve) => {
    release = resolve;
  });
  const next = prev.then(() => gate);
  promoRedeemLocks.set(key, next);
  await prev;
  try {
    return await fn();
  } finally {
    release();
    if (promoRedeemLocks.get(key) === next) {
      promoRedeemLocks.delete(key);
    }
  }
}

/**
 * Validates RFC4122 UUID to prevent PostgreSQL 'invalid input syntax for type uuid' errors
 */
export function isUuid(value?: string | null): boolean {
  if (!value || typeof value !== 'string') return false;
  return /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i.test(value.trim());
}

/**
 * Production Database & Admin Configuration Guard
 * In production mode, halts startup if Supabase or INITIAL_ADMIN_PASSWORD is missing or weak.
 */
export function assertProductionConfig(isExplicitCheck: boolean = false) {
  if (process.env.ALLOW_LOCAL_DB === 'true') {
    return;
  }
  const isBuildPhase = process.env.NEXT_PHASE === 'phase-production-build';
  if (process.env.NODE_ENV === 'production' && (!isBuildPhase || isExplicitCheck)) {
    const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
    const serviceKey = process.env.SUPABASE_SERVICE_ROLE_KEY;
    if (
      !supabaseUrl ||
      !serviceKey ||
      supabaseUrl.includes('your-project') ||
      serviceKey.includes('your-supabase')
    ) {
      const msg =
        'CRITICAL PRODUCTION ERROR: Supabase PostgreSQL is required in production! Set NEXT_PUBLIC_SUPABASE_URL and SUPABASE_SERVICE_ROLE_KEY. Local JSON database is strictly for development.';
      console.error(msg);
      throw new Error(msg);
    }

    const jwtSecret = process.env.JWT_SECRET?.trim();
    if (!jwtSecret || jwtSecret.length < 32) {
      const msg =
        'CRITICAL PRODUCTION ERROR: JWT_SECRET environment variable is required (min 32 chars) in production!';
      console.error(msg);
      throw new Error(msg);
    }

    const adminPass = process.env.INITIAL_ADMIN_PASSWORD;
    const complexity = validateAdminPasswordComplexity(adminPass);
    if (!complexity.isValid) {
      const msg = `CRITICAL PRODUCTION ERROR: INITIAL_ADMIN_PASSWORD is required and must be complex in production! ${complexity.message}`;
      console.error(msg);
      throw new Error(msg);
    }
  }
}

// Run runtime check (will throw in production runtime if unconfigured)
try {
  assertProductionConfig();
} catch (err) {
  if (process.env.NODE_ENV === 'production' && process.env.NEXT_PHASE !== 'phase-production-build' && process.env.ALLOW_LOCAL_DB !== 'true') {
    throw err;
  }
}

interface DatabaseSchema {
  users: Array<UserProfile & { passwordHash: string }>;
  devices: Array<{
    id: string;
    userId: string;
    deviceId: string;
    deviceName: string;
    ipAddress?: string;
    userAgent?: string;
    hardwareFingerprint?: string;
    osFamily?: string;
    lastActiveAt: string;
    createdAt: string;
  }>;
  deviceSwitches: DeviceSwitchLog[];
  deviceResets: DeviceResetAudit[];
  questions: Question[];
  subjects: Subject[];
  attempts: Array<{
    id: string;
    userId: string;
    questionId: string;
    selectedAnswer: number;
    isCorrect: boolean;
    mode: string;
    sessionId?: string;
    timeSpentSeconds?: number;
    createdAt: string;
  }>;
  mistakes: Array<{
    id: string;
    userId: string;
    questionId: string;
    box: number;
    consecutiveCorrect: number;
    lastReviewedAt: string;
    nextReviewAt: string;
  }>;
  notes: Array<{
    id: string;
    userId: string;
    questionId: string;
    note: string;
    updatedAt: string;
  }>;
  reports: QuestionReport[];
  subscriptions: UserSubscription[];
  promoCodes: ActivationCode[];
  redemptions: Array<{
    id: string;
    promoCode: string;
    userId: string;
    redeemedAt: string;
  }>;
  testimonials: Array<StudentTestimonial & { isGenerated?: boolean }>;
  payments: ManualPaymentRequest[];
  unmatchedPayments: UnmatchedPaymentRecord[];
  refunds: RefundRequest[];
  suspensionAlerts: Array<{
    id: string;
    userId: string;
    userEmail: string;
    userName: string;
    reason: string;
    createdAt: string;
    resolvedAt?: string;
  }>;
  siteSettings: SiteSettings;
  videos: Video[];
  videoProgress: VideoProgress[];
}

// Ensure data directory exists
function ensureDataDir() {
  try {
    if (!fs.existsSync(DATA_DIR)) {
      fs.mkdirSync(DATA_DIR, { recursive: true });
    }
  } catch {}
}

function evaluateHeuristicDifficulty(q: Question): Difficulty {
  const text = (q.text || '').toLowerCase();

  // Clinical scenario / Multi-step vignette markers (High Cognitive Complexity)
  const clinicalMarkers = [
    'مريض', 'مريضة', 'شاب', 'طفل', 'سيدة', 'رجل', 'عمر', 'سنة', 'يشكو', 'تشكو',
    'patient', 'male', 'female', 'year-old', 'yo', 'presents', 'complaining',
    'فحص سريري', 'طوارئ', 'العناية المركزة', 'التشخيص الأرجح', 'الخطوة التالية الأنسب',
    'most appropriate next step', 'most likely diagnosis', 'best initial management'
  ];
  let clinicalScore = 0;
  for (const m of clinicalMarkers) {
    if (text.includes(m)) clinicalScore++;
  }

  // Recall / Direct definition markers (Low Cognitive Complexity)
  const recallMarkers = [
    'ما هو', 'ما هي', 'أي من التالية يعتبر', 'أي من الآتي', 'أين يقع', 'المسؤول عن',
    'التعريف', 'الوظيفة الأساسية', 'من فروع', 'يغذي', 'تفرز', 'ينشأ من', 'ينتهي في',
    'which of the following is', 'what is the', 'location of', 'is defined as',
    'origin of', 'insertion of', 'nerve supply of', 'arterial supply of', 'most common cause'
  ];
  let recallScore = 0;
  for (const r of recallMarkers) {
    if (text.includes(r)) recallScore++;
  }

  // 1. Complex Vignettes -> 'hard'
  if (q.type === 'clinical' || clinicalScore >= 2 || (text.length > 250 && clinicalScore >= 1)) {
    return 'hard';
  }

  // 2. Direct Recall / Short Definitions -> 'easy'
  if (q.type === 'true-false' || (recallScore >= 1 && text.length < 130) || (clinicalScore === 0 && text.length < 90)) {
    return 'easy';
  }

  // 3. Extended Clinical Scenarios -> 'hard'
  if (text.length > 220 && clinicalScore >= 1) {
    return 'hard';
  }

  // 4. Default Conceptual / Mechanism -> 'medium'
  return 'medium';
}

// Seed questions with natural unforced heuristic difficulty & approved baseline status
function getSeededQuestions(): Question[] {
  return allQuestions.map((q) => {
    const heuristicDiff = evaluateHeuristicDifficulty(q);

    return {
      ...q,
      difficulty: heuristicDiff,
      difficultySource: 'heuristic',
      source: undefined,
      reviewedBy: undefined,
      reviewedAt: undefined,
      reviewStatus: 'approved',
      totalAttempts: 0,
      correctAttempts: 0,
    };
  });
}

// Initial Real Approved Testimonials (Non-generated, Zero Fake Data Policy)
const initialRealTestimonials: Array<StudentTestimonial & { isGenerated?: boolean }> = [];

// Initial Admin User (Real user with role: 'admin')
// Uses INITIAL_ADMIN_PASSWORD / INITIAL_ADMIN_EMAIL from env; never falls back to a static password.
const adminInitialPass = process.env.INITIAL_ADMIN_PASSWORD || crypto.randomBytes(24).toString('hex');
const initialAdminEmail = (process.env.INITIAL_ADMIN_EMAIL || 'admin@medicology.local').trim().toLowerCase();
const initialAdminUser = {
  id: 'usr_admin_001',
  name: 'مدير المنصة الرئيسي',
  email: initialAdminEmail,
  role: 'admin' as const,
  yearLevel: 6 as YearLevel,
  university: 'طب قصر العيني - جامعة القاهرة',
  createdAt: '2026-01-01T00:00:00Z',
  lastLoginDate: new Date().toISOString(),
  streak: 30,
  mustChangePassword: true,
  passwordHash: hashPassword(adminInitialPass),
};

const initialPromoCodes: ActivationCode[] = [];

import { placeholderVideos } from '@/lib/video/sample-videos';

// Production database seed has strictly ZERO videos by default. Real lectures are managed by admin.
const initialPlaceholderVideos: Video[] = [];

function getInitialDatabase(): DatabaseSchema {
  return {
    users: [initialAdminUser],
    devices: [],
    deviceSwitches: [],
    deviceResets: [],
    questions: getSeededQuestions(),
    subjects: allSubjectsCatalog,
    attempts: [],
    mistakes: [],
    notes: [],
    reports: [],
    subscriptions: [],
    promoCodes: initialPromoCodes,
    redemptions: [],
    testimonials: initialRealTestimonials,
    payments: [],
    unmatchedPayments: [],
    refunds: [],
    suspensionAlerts: [],
    videos: initialPlaceholderVideos,
    videoProgress: [],
    siteSettings: {
      academicClaimsVisible: false,
      sourcesSectionVisible: false,
      freeTrialQuestionsPerSubject: 5,
      dailyAnswerLimitSubscribed: 400, // 400 answers/day for subscribed students
      dailyAnswerLimitTrial: 20, // 20 answers/day for trial guests
      maxDeviceSwitchesPerMonth: 5, // Raised to 5 switches per 30 days
      refundMaxQuestionsThreshold: 100,
      showVideosSection: false, // Max 100 answered questions for refund eligibility
      questionVisibilityMode: 'show_all_with_badge', // 'approved_only' | 'show_all_with_badge'
    },
  };
}

let inMemoryDb: DatabaseSchema | null = null;

function loadDatabase(): DatabaseSchema {
  if (inMemoryDb) return inMemoryDb;

  ensureDataDir();
  try {
    if (fs.existsSync(DB_FILE)) {
      const raw = fs.readFileSync(DB_FILE, 'utf-8');
      inMemoryDb = JSON.parse(raw);
      if (!inMemoryDb!.deviceSwitches) inMemoryDb!.deviceSwitches = [];
      if (!inMemoryDb!.deviceResets) inMemoryDb!.deviceResets = [];
      if (!inMemoryDb!.unmatchedPayments) inMemoryDb!.unmatchedPayments = [];
      if (!inMemoryDb!.refunds) inMemoryDb!.refunds = [];
      if (!inMemoryDb!.suspensionAlerts) inMemoryDb!.suspensionAlerts = [];
      if (!inMemoryDb!.videos) {
        inMemoryDb!.videos = [];
      }
      if (!inMemoryDb!.videoProgress) inMemoryDb!.videoProgress = [];
      if (!inMemoryDb!.siteSettings) {
        inMemoryDb!.siteSettings = getInitialDatabase().siteSettings;
      }
      if (!inMemoryDb!.siteSettings.dailyAnswerLimitSubscribed) {
        inMemoryDb!.siteSettings.dailyAnswerLimitSubscribed = 400;
        inMemoryDb!.siteSettings.dailyAnswerLimitTrial = 20;
        inMemoryDb!.siteSettings.maxDeviceSwitchesPerMonth = 5;
        inMemoryDb!.siteSettings.refundMaxQuestionsThreshold = 100;
      }
      return inMemoryDb!;
    }
  } catch (err) {
    console.error('Failed to load database file, initializing defaults:', err);
  }

  inMemoryDb = getInitialDatabase();
  saveDatabase(inMemoryDb);
  return inMemoryDb;
}

function saveDatabase(data: DatabaseSchema) {
  inMemoryDb = data;
  ensureDataDir();
  try {
    fs.writeFileSync(DB_FILE, JSON.stringify(data, null, 2), 'utf-8');
  } catch (err) {
    // Gracefully ignore write failures in Serverless / Vercel EROFS environment
    // Data is safely persisted in Supabase PostgreSQL
  }
}

// -------------------------------------------------------------
// Database Operations Interface
// -------------------------------------------------------------
function isCanonicalMedicineSubject(subjectId?: string | null): boolean {
  if (!subjectId) return false;
  return subjects.some((s) => s.id === subjectId);
}

function mapSupabaseProfileRow(p: any): UserProfile {
  const facultyType: FacultyType =
    p.faculty_type === 'applied_health_lotus' ? 'applied_health_lotus' : 'medicine';
  return {
    id: p.id,
    name: p.full_name || p.name || 'مستخدم',
    email: p.email,
    role: (p.role as 'student' | 'admin') || 'student',
    facultyType,
    departmentId: isLotusDepartmentId(p.department_id) ? p.department_id : undefined,
    yearLevel: (p.year_level as YearLevel) || 1,
    university:
      p.university ||
      (facultyType === 'applied_health_lotus'
        ? LOTUS_UNIVERSITY_NAME_AR
        : 'كلية الطب البشري'),
    studentIdNumber: p.student_id_number || undefined,
    studentIdCardPath: p.student_id_card_path || undefined,
    verificationStatus: (p.verification_status as VerificationStatus) || 'unverified',
    verificationRejectionReason: p.verification_rejection_reason || undefined,
    verifiedAt: p.verified_at || undefined,
    verifiedBy: p.verified_by || undefined,
    createdAt: p.created_at || new Date().toISOString(),
    lastLoginDate: p.last_active_at || p.created_at || new Date().toISOString(),
    streak: p.streak_count || 0,
    isSuspended: p.status === 'banned' || Boolean(p.is_suspended),
    suspensionReason: p.suspension_reason || undefined,
    phone: p.phone || undefined,
    studyGoal: p.study_goal || undefined,
    targetExamDate: p.target_exam_date || undefined,
    onboardingCompleted: Boolean(p.onboarding_completed),
    dailyAnswerCount: 0,
    dailyAnswerDate: new Date().toISOString().split('T')[0],
    apiRequestsCount: 0,
  };
}

function buildSupabaseProfileUpdates(updates: Partial<UserProfile>): Record<string, any> {
  const sb: Record<string, any> = {};
  if (updates.name !== undefined) {
    sb.name = updates.name;
    sb.full_name = updates.name;
  }
  if (updates.university !== undefined) sb.university = updates.university;
  if (updates.yearLevel !== undefined) {
    sb.year_level = updates.yearLevel;
    sb.academic_year = updates.yearLevel;
  }
  if (updates.facultyType !== undefined) sb.faculty_type = updates.facultyType;
  if (updates.departmentId !== undefined) sb.department_id = updates.departmentId ?? null;
  if (updates.studentIdNumber !== undefined) sb.student_id_number = updates.studentIdNumber ?? null;
  if (updates.studentIdCardPath !== undefined) sb.student_id_card_path = updates.studentIdCardPath ?? null;
  if (updates.verificationStatus !== undefined) sb.verification_status = updates.verificationStatus;
  if (updates.verificationRejectionReason !== undefined) {
    sb.verification_rejection_reason = updates.verificationRejectionReason ?? null;
  }
  if (updates.verifiedAt !== undefined) sb.verified_at = updates.verifiedAt ?? null;
  if (updates.verifiedBy !== undefined) sb.verified_by = updates.verifiedBy ?? null;
  if (updates.onboardingCompleted !== undefined) sb.onboarding_completed = updates.onboardingCompleted;
  if (updates.phone !== undefined) sb.phone = updates.phone ?? null;
  if (updates.studyGoal !== undefined) sb.study_goal = updates.studyGoal ?? null;
  if (updates.targetExamDate !== undefined) {
    sb.target_exam_date = updates.targetExamDate ? updates.targetExamDate.slice(0, 10) : null;
  }
  if (Object.keys(sb).length > 0) {
    sb.updated_at = new Date().toISOString();
  }
  return sb;
}

export const db = {
  // -----------------------------------------------------------
  // Profiles & Users
  // -----------------------------------------------------------
  profiles: {

    async findById(id: string): Promise<UserProfile | null> {
      if (isSupabaseServerConfigured && supabaseAdmin && isUuid(id)) {
        try {
          const { data: p } = await supabaseAdmin
            .from('profiles')
            .select('*')
            .eq('id', id)
            .maybeSingle();

          if (p) {
            return mapSupabaseProfileRow(p);
          }
        } catch (err) {
          console.warn('Supabase findById error:', err);
        }
      }

      const state = loadDatabase();
      const u = state.users.find((user) => user.id === id);
      if (!u) return null;
      const { passwordHash, ...profile } = u;
      return profile;
    },

    async findByEmail(email: string): Promise<(UserProfile & { passwordHash?: string }) | null> {
      if (isSupabaseServerConfigured && supabaseAdmin) {
        try {
          const { data: p } = await supabaseAdmin
            .from('profiles')
            .select('*')
            .ilike('email', email)
            .maybeSingle();

          if (p) {
            return mapSupabaseProfileRow(p);
          }
        } catch (err) {
          console.warn('Supabase findByEmail error:', err);
        }
      }

      const state = loadDatabase();
      const u = state.users.find((user) => user.email.toLowerCase() === email.toLowerCase());
      if (!u) return null;
      return u;
    },

    async create(
      user: Partial<UserProfile> & { name: string; email: string; password?: string }
    ): Promise<UserProfile> {
      const state = loadDatabase();
      const newId = user.id || ((typeof crypto !== 'undefined' && crypto.randomUUID)
        ? crypto.randomUUID()
        : 'a0000000-0000-4000-8000-' + Date.now().toString(16).padStart(12, '0'));
      const passwordHash = user.password
        ? hashPassword(user.password)
        : hashPassword(crypto.randomBytes(24).toString('hex'));

      const facultyType: FacultyType =
        user.facultyType === 'applied_health_lotus' ? 'applied_health_lotus' : 'medicine';
      const newUser: UserProfile & { passwordHash: string } = {
        id: newId,
        name: user.name,
        email: user.email,
        role: user.role || 'student',
        facultyType,
        departmentId: user.departmentId,
        yearLevel: user.yearLevel || 1,
        university:
          user.university ||
          (facultyType === 'applied_health_lotus'
            ? LOTUS_UNIVERSITY_NAME_AR
            : 'كلية الطب البشري'),
        studentIdNumber: user.studentIdNumber,
        studentIdCardPath: user.studentIdCardPath,
        verificationStatus:
          user.verificationStatus ||
          (facultyType === 'applied_health_lotus' ? 'pending' : 'unverified'),
        verificationRejectionReason: user.verificationRejectionReason,
        onboardingCompleted: user.onboardingCompleted ?? false,
        createdAt: user.createdAt || new Date().toISOString(),
        lastLoginDate: user.lastLoginDate || new Date().toISOString(),
        streak: user.streak || 0,
        isSuspended: false,
        dailyAnswerCount: 0,
        dailyAnswerDate: new Date().toISOString().split('T')[0],
        apiRequestsCount: 0,
        passwordHash,
      };

      state.users.push(newUser);
      saveDatabase(state);

      const { passwordHash: _, ...profile } = newUser;
      return profile;
    },

    async update(id: string, updates: Partial<UserProfile>): Promise<UserProfile | null> {
      if (isSupabaseServerConfigured && supabaseAdmin && isUuid(id)) {
        try {
          const sbUpdates = buildSupabaseProfileUpdates(updates);
          if (Object.keys(sbUpdates).length > 0) {
            await supabaseAdmin
              .from('profiles')
              .update(sbUpdates)
              .eq('id', id);
          }
        } catch (err) {
          console.warn('Supabase profile update warning:', err);
        }
      }

      const state = loadDatabase();
      const idx = state.users.findIndex((u) => u.id === id);
      if (idx === -1) {
        if (isSupabaseServerConfigured && supabaseAdmin && isUuid(id)) {
          return await db.profiles.findById(id);
        }
        return null;
      }

      state.users[idx] = {
        ...state.users[idx],
        ...updates,
      };
      if (updates.verificationRejectionReason === null) {
        delete state.users[idx].verificationRejectionReason;
      }
      if (updates.verifiedAt === null) {
        delete state.users[idx].verifiedAt;
      }
      saveDatabase(state);

      const { passwordHash, ...profile } = state.users[idx];
      return profile;
    },

    async verifyPassword(email: string, plainPass: string): Promise<UserProfile | null> {
      if (isSupabaseServerConfigured && supabaseAdmin) {
        try {
          const { data: signInData, error: signInError } = await supabaseAdmin.auth.signInWithPassword({
            email,
            password: plainPass,
          });
          if (!signInError && signInData?.user) {
            return await db.profiles.findById(signInData.user.id);
          }
        } catch (err) {
          console.warn('Supabase auth verifyPassword warning:', err);
        }
      }

      const state = loadDatabase();
      const u = state.users.find((user) => user.email.toLowerCase() === email.toLowerCase());
      if (!u) return null;

      const hash = hashPassword(plainPass);
      const storedBuf = Buffer.from(u.passwordHash || '');
      const candidateBuf = Buffer.from(hash);
      if (storedBuf.length !== candidateBuf.length || !crypto.timingSafeEqual(storedBuf, candidateBuf)) {
        return null;
      }

      const { passwordHash, ...profile } = u;
      return profile;
    },

    async setPassword(userId: string, newPassword: string): Promise<boolean> {
      const state = loadDatabase();
      const idx = state.users.findIndex((u) => u.id === userId);
      if (idx !== -1) {
        state.users[idx].passwordHash = hashPassword(newPassword);
        state.users[idx].mustChangePassword = false;
        saveDatabase(state);
      }

      if (isSupabaseServerConfigured && supabaseAdmin) {
        try {
          await supabaseAdmin.auth.admin.updateUserById(userId, { password: newPassword });
        } catch (err) {
          console.warn('Supabase setPassword sync warning:', err);
        }
      }

      return idx !== -1 || Boolean(isSupabaseServerConfigured && supabaseAdmin);
    },

    async suspendUser(userId: string, reason: string): Promise<boolean> {
      const state = loadDatabase();
      const u = state.users.find((user) => user.id === userId);
      if (u) {
        u.isSuspended = true;
        u.suspensionReason = reason;
        u.suspendedAt = new Date().toISOString();

        state.suspensionAlerts.unshift({
          id: 'susp_' + Date.now().toString(36),
          userId: u.id,
          userEmail: u.email,
          userName: u.name,
          reason,
          createdAt: new Date().toISOString(),
        });
        saveDatabase(state);
      }

      if (isSupabaseServerConfigured && supabaseAdmin && isUuid(userId)) {
        try {
          await supabaseAdmin
            .from('profiles')
            .update({
              is_suspended: true,
              status: 'banned',
              suspension_reason: reason,
              suspended_at: new Date().toISOString(),
            })
            .eq('id', userId);
        } catch (err) {
          console.warn('Supabase suspendUser sync warning:', err);
        }
      }

      return Boolean(u || (isSupabaseServerConfigured && supabaseAdmin));
    },

    async unsuspendUser(userId: string): Promise<boolean> {
      const state = loadDatabase();
      const u = state.users.find((user) => user.id === userId);
      if (u) {
        u.isSuspended = false;
        u.suspensionReason = undefined;
        u.suspendedAt = undefined;

        const alert = state.suspensionAlerts.find((a) => a.userId === userId && !a.resolvedAt);
        if (alert) {
          alert.resolvedAt = new Date().toISOString();
        }
        saveDatabase(state);
      }

      if (isSupabaseServerConfigured && supabaseAdmin && isUuid(userId)) {
        try {
          await supabaseAdmin
            .from('profiles')
            .update({
              is_suspended: false,
              status: 'active',
              suspension_reason: null,
              suspended_at: null,
            })
            .eq('id', userId);
        } catch (err) {
          console.warn('Supabase unsuspendUser sync warning:', err);
        }
      }

      return Boolean(u || (isSupabaseServerConfigured && supabaseAdmin));
    },

    async getSuspendedUsers(): Promise<Array<{ user: UserProfile; alert?: any }>> {
      const state = loadDatabase();
      const suspended = state.users.filter((u) => u.isSuspended);
      return suspended.map(({ passwordHash, ...user }) => ({
        user,
        alert: state.suspensionAlerts.find((a) => a.userId === user.id && !a.resolvedAt),
      }));
    },

    async getTopApiConsumers(limit: number = 20): Promise<Array<UserProfile & { totalAttempts: number }>> {
      const state = loadDatabase();
      return state.users
        .map(({ passwordHash, ...user }) => {
          const attemptsCount = state.attempts.filter((a) => a.userId === user.id).length;
          return {
            ...user,
            totalAttempts: attemptsCount,
            dailyAnswerCount: user.dailyAnswerCount || 0,
            apiRequestsCount: user.apiRequestsCount || attemptsCount,
          };
        })
        .sort((a, b) => (b.dailyAnswerCount || 0) - (a.dailyAnswerCount || 0))
        .slice(0, limit);
    },

    async getAllStudents(): Promise<UserProfile[]> {
      const state = loadDatabase();
      const localStudents = state.users
        .filter((u) => u.role !== 'admin')
        .map(({ passwordHash, ...p }) => p);

      if (isSupabaseServerConfigured && supabaseAdmin) {
        try {
          const { data } = await supabaseAdmin
            .from('profiles')
            .select('*')
            .neq('role', 'admin')
            .order('created_at', { ascending: false });
          if (data) {
            const byId = new Map<string, UserProfile>();
            for (const row of data) {
              const mapped = mapSupabaseProfileRow(row);
              byId.set(mapped.id, mapped);
            }
            for (const localU of localStudents) {
              if (!byId.has(localU.id)) {
                byId.set(localU.id, localU);
              }
            }
            return Array.from(byId.values());
          }
        } catch (err) {
          console.warn('Supabase getAllStudents warning:', err);
        }
      }

      return localStudents;
    },

    async getLotusVerifications(
      statusFilter: VerificationStatus | 'all' = 'all'
    ): Promise<{
      requests: UserProfile[];
      counts: { pending: number; verified: number; rejected: number; unverified: number; total: number };
    }> {
      const state = loadDatabase();
      const byId = new Map<string, UserProfile>();

      if (isSupabaseServerConfigured && supabaseAdmin) {
        try {
          const { data } = await supabaseAdmin
            .from('profiles')
            .select('*')
            .eq('faculty_type', 'applied_health_lotus')
            .neq('role', 'admin')
            .order('created_at', { ascending: false });
          if (data) {
            for (const row of data) {
              const mapped = mapSupabaseProfileRow(row);
              byId.set(mapped.id, mapped);
            }
          }
        } catch (err) {
          console.warn('Supabase getLotusVerifications warning:', err);
        }
      }

      for (const localU of state.users) {
        if (localU.role === 'admin') continue;
        if (localU.facultyType === 'applied_health_lotus' && !byId.has(localU.id)) {
          const { passwordHash, ...profile } = localU;
          byId.set(profile.id, profile);
        }
      }

      const allLotus = Array.from(byId.values()).sort(
        (a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
      );

      const counts = {
        pending: allLotus.filter((u) => (u.verificationStatus || 'pending') === 'pending').length,
        verified: allLotus.filter((u) => u.verificationStatus === 'verified').length,
        rejected: allLotus.filter((u) => u.verificationStatus === 'rejected').length,
        unverified: allLotus.filter((u) => !u.verificationStatus || u.verificationStatus === 'unverified').length,
        total: allLotus.length,
      };

      const requests =
        statusFilter === 'all'
          ? allLotus
          : allLotus.filter((u) => (u.verificationStatus || 'pending') === statusFilter);

      return { requests, counts };
    },
  },

  // -----------------------------------------------------------
  // Devices (Single Active Device Policy, 5 Switches & Same-Hardware Detection)
  // -----------------------------------------------------------
  devices: {
    async findByUserId(userId: string): Promise<DeviceSession[]> {
      const state = loadDatabase();
      return state.devices
        .filter((d) => d.userId === userId)
        .map((d) => ({
          deviceId: d.deviceId,
          deviceName: d.deviceName,
          lastActive: d.lastActiveAt,
          hardwareFingerprint: d.hardwareFingerprint,
          osFamily: d.osFamily,
        }));
    },

    async registerDevice(
      userId: string,
      deviceId: string,
      deviceName: string,
      ipAddress?: string,
      userAgent?: string,
      overrideDevice: boolean = false,
      userRole?: string,
      hardwareFingerprint?: string,
      osFamily?: string
    ): Promise<{
      allowed: boolean;
      requiresReplacementConfirmation?: boolean;
      switchLimitExceeded?: boolean;
      isSameHardwareUpdate?: boolean;
      currentActiveDevice?: DeviceSession;
      activeDevices: DeviceSession[];
      message?: string;
    }> {
      const state = loadDatabase();

      // Admin is exempt from device limit
      if (userRole === 'admin') {
        return { allowed: true, activeDevices: [] };
      }

      const userDevices = state.devices.filter((d) => d.userId === userId);
      const existing = userDevices.find((d) => d.deviceId === deviceId);

      // Same exact device session update
      if (existing) {
        existing.lastActiveAt = new Date().toISOString();
        if (deviceName) existing.deviceName = deviceName;
        if (ipAddress) existing.ipAddress = ipAddress;
        if (userAgent) existing.userAgent = userAgent;
        if (hardwareFingerprint) existing.hardwareFingerprint = hardwareFingerprint;
        if (osFamily) existing.osFamily = osFamily;
        saveDatabase(state);

        return {
          allowed: true,
          activeDevices: userDevices.map((d) => ({
            deviceId: d.deviceId,
            deviceName: d.deviceName,
            lastActive: d.lastActiveAt,
            isCurrent: d.deviceId === deviceId,
          })),
        };
      }

      // Check if user has an existing active device on the SAME physical machine (browser switch on same PC/phone)
      if (userDevices.length > 0 && hardwareFingerprint) {
        const sameMachineDevice = userDevices.find(
          (d) => d.hardwareFingerprint && d.hardwareFingerprint === hardwareFingerprint
        );
        if (sameMachineDevice) {
          // Update device session without consuming a 30-day device switch quota
          sameMachineDevice.deviceId = deviceId;
          sameMachineDevice.deviceName = deviceName || sameMachineDevice.deviceName;
          sameMachineDevice.lastActiveAt = new Date().toISOString();
          if (ipAddress) sameMachineDevice.ipAddress = ipAddress;
          if (userAgent) sameMachineDevice.userAgent = userAgent;

          state.deviceSwitches.push({
            id: 'sw_' + Date.now().toString(36),
            userId,
            oldDeviceId: sameMachineDevice.deviceId,
            oldDeviceName: sameMachineDevice.deviceName,
            newDeviceId: deviceId,
            newDeviceName: deviceName || 'تحديث المتصفح على نفس الجهاز',
            ipAddress,
            createdAt: new Date().toISOString(),
            isSameHardwareUpdate: true,
            reason: 'تحديث المتصفح على نفس الجهاز الفيزيائي',
          });

          saveDatabase(state);
          return {
            allowed: true,
            isSameHardwareUpdate: true,
            activeDevices: [{
              deviceId,
              deviceName: sameMachineDevice.deviceName,
              lastActive: sameMachineDevice.lastActiveAt,
              isCurrent: true,
            }],
          };
        }
      }

      // If user has an active device and did NOT confirm replacement yet
      if (userDevices.length >= MAX_ACTIVE_DEVICES && !overrideDevice) {
        const activeDev = userDevices[0];
        return {
          allowed: false,
          requiresReplacementConfirmation: true,
          currentActiveDevice: {
            deviceId: activeDev.deviceId,
            deviceName: activeDev.deviceName,
            lastActive: activeDev.lastActiveAt,
          },
          activeDevices: userDevices.map((d) => ({
            deviceId: d.deviceId,
            deviceName: d.deviceName,
            lastActive: d.lastActiveAt,
            isCurrent: false,
          })),
          message: `لديك جلسة نشطة حالياً على ${activeDev.deviceName}. هل تريد تسجيل الخروج منه والمتابعة من هذا الجهاز؟`,
        };
      }

      // If replacement confirmed: check 30-day device switches limit (Max 5 switches per 30 days)
      if (userDevices.length >= MAX_ACTIVE_DEVICES && overrideDevice) {
        const thirtyDaysAgo = Date.now() - 30 * 86400000;
        // Exclude same-hardware browser updates from the quota count
        const recentSwitches = state.deviceSwitches.filter(
          (s) =>
            s.userId === userId &&
            new Date(s.createdAt).getTime() > thirtyDaysAgo &&
            !s.isSameHardwareUpdate
        );

        const maxSwitches = state.siteSettings.maxDeviceSwitchesPerMonth || 5;

        if (recentSwitches.length >= maxSwitches) {
          return {
            allowed: false,
            switchLimitExceeded: true,
            activeDevices: userDevices.map((d) => ({
              deviceId: d.deviceId,
              deviceName: d.deviceName,
              lastActive: d.lastActiveAt,
            })),
            message: `تجاوزت الحد المسموح لتبديل الأجهزة هذا الشهر (${maxSwitches} مرات خلال 30 يوماً). يرجى التواصل مع الدعم الفني لإعادة التعيين.`,
          };
        }

        // Evict old device session and record switch log
        const oldDevice = userDevices[0];
        state.devices = state.devices.filter((d) => d.id !== oldDevice.id);

        state.deviceSwitches.push({
          id: 'sw_' + Date.now().toString(36),
          userId,
          oldDeviceId: oldDevice.deviceId,
          oldDeviceName: oldDevice.deviceName,
          newDeviceId: deviceId,
          newDeviceName: deviceName || 'جهاز جديد',
          ipAddress,
          createdAt: new Date().toISOString(),
          isSameHardwareUpdate: false,
        });
      }

      const newDev = {
        id: 'dev_' + Date.now().toString(36),
        userId,
        deviceId,
        deviceName: deviceName || 'جهاز الطالب',
        ipAddress,
        userAgent,
        hardwareFingerprint,
        osFamily,
        lastActiveAt: new Date().toISOString(),
        createdAt: new Date().toISOString(),
      };

      state.devices.push(newDev);
      saveDatabase(state);

      const allDevices = state.devices
        .filter((d) => d.userId === userId)
        .map((d) => ({
          deviceId: d.deviceId,
          deviceName: d.deviceName,
          lastActive: d.lastActiveAt,
          isCurrent: d.deviceId === deviceId,
        }));

      return {
        allowed: true,
        activeDevices: allDevices,
      };
    },

    async revokeDevice(userId: string, deviceId: string): Promise<boolean> {
      const state = loadDatabase();
      const beforeLen = state.devices.length;
      state.devices = state.devices.filter((d) => !(d.userId === userId && d.deviceId === deviceId));
      saveDatabase(state);
      return state.devices.length < beforeLen;
    },

    async revokeAllDevices(userId: string): Promise<boolean> {
      const state = loadDatabase();
      state.devices = state.devices.filter((d) => d.userId !== userId);
      saveDatabase(state);
      return true;
    },

    async adminResetStudentDevices(userId: string, adminId: string, reason: string): Promise<boolean> {
      const state = loadDatabase();
      state.devices = state.devices.filter((d) => d.userId !== userId);
      state.deviceSwitches = state.deviceSwitches.filter((s) => s.userId !== userId);
      state.deviceResets.push({
        id: 'rst_' + Date.now().toString(36),
        userId,
        adminId,
        reason: reason || 'إعادة تعيين الأجهزة بطلب من الدعم الفني',
        createdAt: new Date().toISOString(),
      });
      saveDatabase(state);
      return true;
    },

    async getStudentSwitchHistory(userId: string): Promise<DeviceSwitchLog[]> {
      const state = loadDatabase();
      return state.deviceSwitches.filter((s) => s.userId === userId);
    },

    async getStudentsExceedingLimit(): Promise<Array<{ userId: string; switchesCount: number; lastSwitchAt: string }>> {
      const state = loadDatabase();
      const thirtyDaysAgo = Date.now() - 30 * 86400000;
      const counts: Record<string, { count: number; last: string }> = {};

      state.deviceSwitches
        .filter((s) => new Date(s.createdAt).getTime() > thirtyDaysAgo && !s.isSameHardwareUpdate)
        .forEach((s) => {
          if (!counts[s.userId]) {
            counts[s.userId] = { count: 0, last: s.createdAt };
          }
          counts[s.userId].count += 1;
          counts[s.userId].last = s.createdAt;
        });

      const maxLimit = state.siteSettings.maxDeviceSwitchesPerMonth || 5;
      return Object.entries(counts)
        .filter(([_, data]) => data.count >= maxLimit - 1)
        .map(([userId, data]) => ({
          userId,
          switchesCount: data.count,
          lastSwitchAt: data.last,
        }));
    },
  },

  // -----------------------------------------------------------
  // Questions (Content Protection, Difficulty Calibration & Review Verification)
  // -----------------------------------------------------------
  questions: {
    async findMany(filters: {
      subjectId?: string;
      subjectIds?: string[];
      chapterId?: string;
      difficulty?: Difficulty;
      search?: string;
      page?: number;
      limit?: number;
      offset?: number;
      includeAnswers?: boolean;
      isAdmin?: boolean;
      excludeLotus?: boolean;
    }): Promise<{ questions: Question[]; total: number }> {
      // 1. Direct Supabase Query when configured
      if (isSupabaseServerConfigured && supabaseAdmin) {
        try {
          const columns = filters.includeAnswers
            ? '*'
            : 'id, subject_id, chapter_id, type, text, options, question_en, options_en, explanation_en, educational_objective_en, question_ar, options_ar, explanation_ar, educational_objective_ar, difficulty, review_status, reference, university, year, image_url, source, reviewed_by, reviewed_at, mnemonic';

          let query = supabaseAdmin
            .from('questions')
            .select(columns, { count: 'exact' });

          if (filters.subjectIds && filters.subjectIds.length > 0) {
            query = query.in('subject_id', filters.subjectIds);
          } else if (filters.subjectId && filters.subjectId !== 'all') {
            if (filters.subjectId.includes(',')) {
              query = query.in('subject_id', filters.subjectId.split(',').map((s) => s.trim()));
            } else {
              query = query.eq('subject_id', filters.subjectId);
            }
          }
          if (filters.chapterId && filters.chapterId !== 'all') {
            query = query.eq('chapter_id', filters.chapterId);
          }
          if (filters.difficulty && (filters.difficulty as string) !== 'all') {
            query = query.eq('difficulty', filters.difficulty);
          }
          if (filters.excludeLotus) {
            query = query.not('subject_id', 'like', 'lum-%');
          }
          if (filters.search && filters.search.trim()) {
            query = query.ilike('text', `%${filters.search.trim()}%`);
          }

          const offset = filters.offset !== undefined ? filters.offset : (filters.page ? (filters.page - 1) * (filters.limit || 50) : 0);
          const limit = filters.limit ? Math.min(filters.limit, 100) : 50;
          query = query.range(offset, offset + limit - 1).order('id', { ascending: true });

          const isLotusQuery =
            Boolean(filters.subjectId && filters.subjectId.startsWith('lum-')) ||
            Boolean(filters.subjectIds && filters.subjectIds.length > 0 && filters.subjectIds.every((id) => id.startsWith('lum-')));

          const { data, count, error } = await query;
          if (!error && data && (data.length > 0 || isLotusQuery)) {
            if (isLotusQuery && data.length === 0) {
              // Merge only explicitly created local Lotus questions (never Medicine fallbacks)
              const localState = loadDatabase();
              const targetIds = filters.subjectIds?.length
                ? new Set(filters.subjectIds)
                : filters.subjectId && filters.subjectId !== 'all'
                ? new Set(filters.subjectId.split(',').map((s) => s.trim()))
                : null;
              const localLotus = localState.questions.filter((q) => {
                if (!q.subjectId.startsWith('lum-')) return false;
                if (targetIds && !targetIds.has(q.subjectId)) return false;
                if (filters.chapterId && filters.chapterId !== 'all' && q.chapterId !== filters.chapterId) return false;
                return true;
              });
              if (localLotus.length === 0) {
                return { questions: [], total: 0 };
              }
            }
          }
          if (!error && data && data.length > 0) {
            const mapped = data.map((q: any) => {
              const isApprovedHumanReview =
                q.review_status === 'approved' && Boolean(q.reviewed_by);

              if (filters.includeAnswers) {
                return {
                  id: q.id,
                  subjectId: q.subject_id || q.module_id || 'general',
                  chapterId: q.chapter_id || '',
                  type: q.type || 'mcq',
                  text: q.text || q.question_text || '',
                  options: Array.isArray(q.options) ? q.options : [],
                  correctAnswer: typeof q.correct_answer === 'number' ? q.correct_answer : (q.correct_option ?? 0),
                  explanation: q.explanation || '',
                  difficulty: (q.difficulty as Difficulty) || 'medium',
                  reviewStatus: q.review_status || 'unreviewed',
                  reference: q.reference || '',
                  mnemonic: q.mnemonic || '',
                  university: undefined,
                  year: q.year || 2024,
                  imageUrl: q.image_url || undefined,
                  source: isApprovedHumanReview ? q.source : undefined,
                  reviewedBy: isApprovedHumanReview ? q.reviewed_by : undefined,
                  reviewedAt: isApprovedHumanReview ? q.reviewed_at : undefined,
                  question_en: q.question_en || undefined,
                  options_en: Array.isArray(q.options_en) ? q.options_en : undefined,
                  explanation_en: q.explanation_en || undefined,
                  educational_objective_en: q.educational_objective_en || undefined,
                  question_ar: q.question_ar || undefined,
                  options_ar: Array.isArray(q.options_ar) ? q.options_ar : undefined,
                  explanation_ar: q.explanation_ar || undefined,
                  educational_objective_ar: q.educational_objective_ar || undefined,
                  textEn: q.question_en || (q.text && /^[A-Za-z]/.test(q.text) ? q.text : undefined),
                  optionsEn: Array.isArray(q.options_en) ? q.options_en : (Array.isArray(q.options) && /^[A-Za-z]/.test(q.options[0] || '') ? q.options : undefined),
                  explanationEn: q.explanation_en || undefined,
                  textAr: q.question_ar || q.text || '',
                  optionsAr: Array.isArray(q.options_ar) ? q.options_ar : q.options,
                  explanationAr: q.explanation_ar || q.explanation || '',
                };
              }

              return {
                id: q.id,
                subjectId: q.subject_id || q.module_id || 'general',
                chapterId: q.chapter_id || '',
                type: q.type || 'mcq',
                text: q.text || q.question_text || '',
                options: Array.isArray(q.options) ? q.options : [],
                correctAnswer: -1,
                explanation: undefined,
                difficulty: (q.difficulty as Difficulty) || 'medium',
                reviewStatus: q.review_status || 'unreviewed',
                reference: q.reference || '',
                mnemonic: q.mnemonic || '',
                university: undefined,
                year: q.year || 2024,
                imageUrl: q.image_url || undefined,
                source: isApprovedHumanReview ? q.source : undefined,
                reviewedBy: isApprovedHumanReview ? q.reviewed_by : undefined,
                reviewedAt: isApprovedHumanReview ? q.reviewed_at : undefined,
                question_en: q.question_en || undefined,
                options_en: Array.isArray(q.options_en) ? q.options_en : undefined,
                explanation_en: q.explanation_en || undefined,
                educational_objective_en: q.educational_objective_en || undefined,
                question_ar: q.question_ar || undefined,
                options_ar: Array.isArray(q.options_ar) ? q.options_ar : undefined,
                explanation_ar: q.explanation_ar || undefined,
                educational_objective_ar: q.educational_objective_ar || undefined,
                textEn: q.question_en || (q.text && /^[A-Za-z]/.test(q.text) ? q.text : undefined),
                optionsEn: Array.isArray(q.options_en) ? q.options_en : (Array.isArray(q.options) && /^[A-Za-z]/.test(q.options[0] || '') ? q.options : undefined),
                textAr: q.question_ar || q.text || '',
                optionsAr: Array.isArray(q.options_ar) ? q.options_ar : q.options,
              };
            });

            return { questions: mapped, total: count ?? mapped.length };
          }
        } catch (e) {
          console.warn('Supabase questions.findMany fallback:', e);
        }
      }

      const state = loadDatabase();
      let list = state.questions;

      // Content Integrity Visibility Mode:
      // 'approved_only': strictly hide unapproved questions from non-admins.
      // 'show_all_with_badge': allow students to see all questions, with unapproved questions flagged with a clear badge.
      const visibilityMode = state.siteSettings.questionVisibilityMode || 'show_all_with_badge';
      if (!filters.isAdmin && visibilityMode === 'approved_only') {
        list = list.filter((q) => q.reviewStatus === 'approved');
      }

      if (filters.subjectIds && filters.subjectIds.length > 0) {
        list = list.filter((q) => filters.subjectIds!.includes(q.subjectId));
      } else if (filters.subjectId && filters.subjectId !== 'all') {
        if (filters.subjectId.includes(',')) {
          const ids = filters.subjectId.split(',').map((s) => s.trim());
          list = list.filter((q) => ids.includes(q.subjectId));
        } else {
          list = list.filter((q) => q.subjectId === filters.subjectId);
        }
      }
      if (filters.chapterId && filters.chapterId !== 'all') {
        list = list.filter((q) => q.chapterId === filters.chapterId);
      }
      if (filters.excludeLotus) {
        list = list.filter((q) => !isLotusSubjectId(q.subjectId));
      }
      if (filters.difficulty) {
        list = list.filter((q) => (q.calibratedDifficulty || q.difficulty) === filters.difficulty);
      }
      if (filters.search && filters.search.trim()) {
        const term = filters.search.trim().toLowerCase();
        list = list.filter((q) => q.text.toLowerCase().includes(term) || q.id.toLowerCase().includes(term));
      }

      const total = list.length;
      const offset = filters.offset !== undefined ? filters.offset : (filters.page ? (filters.page - 1) * (filters.limit || 50) : 0);
      // Cap at 100 max
      const requestedLimit = filters.limit ? Math.min(filters.limit, 100) : 50;
      const paginated = list.slice(offset, offset + requestedLimit);

      // Strip answers if not requested (Content Protection)
      const sanitized = paginated.map((q) => {
        const isApprovedHumanReview =
          q.reviewStatus === 'approved' && q.allowPublicReviewerName !== false && Boolean(q.reviewedBy);

        if (filters.includeAnswers) {
          return {
            ...q,
            difficulty: q.calibratedDifficulty || q.difficulty,
            reviewStatus: q.reviewStatus || 'unreviewed',
            source: isApprovedHumanReview ? q.source : undefined,
            reviewedBy: isApprovedHumanReview ? q.reviewedBy : undefined,
            reviewedAt: isApprovedHumanReview ? q.reviewedAt : undefined,
          };
        }

        return {
          id: q.id,
          subjectId: q.subjectId,
          chapterId: q.chapterId,
          type: q.type,
          text: q.text,
          options: q.options,
          correctAnswer: -1, // Hidden
          explanation: undefined, // Hidden until answered
          difficulty: q.calibratedDifficulty || q.difficulty,
          reviewStatus: q.reviewStatus || 'unreviewed',
          reference: q.reference,
          university: q.university,
          year: q.year,
          imageUrl: q.imageUrl,
          source: isApprovedHumanReview ? q.source : undefined,
          reviewedBy: isApprovedHumanReview ? q.reviewedBy : undefined,
          reviewedAt: isApprovedHumanReview ? q.reviewedAt : undefined,
        };
      });

      return { questions: sanitized, total };
    },

    async findById(id: string, includeAnswers: boolean = false): Promise<Question | null> {
      if (isSupabaseServerConfigured && supabaseAdmin) {
        try {
          const { data: sbQ } = await supabaseAdmin
            .from('questions')
            .select('*')
            .eq('id', id)
            .maybeSingle();

          if (sbQ) {
            const isApprovedHumanReview =
              (sbQ.review_status === 'approved' || sbQ.reviewed_by) &&
              sbQ.allow_public_reviewer_name !== false;

            const base: Question = {
              id: sbQ.id,
              subjectId: sbQ.subject_id || sbQ.module_id || 'general',
              chapterId: sbQ.chapter_id || 'chapter_1',
              type: (sbQ.type as any) || 'mcq',
              text: sbQ.text || sbQ.question_text || '',
              options: sbQ.options || [],
              correctAnswer: includeAnswers ? (sbQ.correct_option ?? sbQ.correct_answer ?? 0) : -1,
              explanation: includeAnswers ? (sbQ.explanation || '') : '',
              difficulty: sbQ.difficulty || 'medium',
              reference: sbQ.reference || '',
              mnemonic: sbQ.mnemonic || '',
              source: isApprovedHumanReview ? (sbQ.source || '') : undefined,
              reviewedBy: isApprovedHumanReview ? sbQ.reviewed_by : undefined,
              reviewedAt: isApprovedHumanReview ? sbQ.reviewed_at : undefined,
              reviewStatus: sbQ.review_status || 'approved',
              reviewerTitle: sbQ.reviewer_title,
              allowPublicReviewerName: sbQ.allow_public_reviewer_name,
              question_en: sbQ.question_en || undefined,
              options_en: Array.isArray(sbQ.options_en) ? sbQ.options_en : undefined,
              explanation_en: sbQ.explanation_en || undefined,
              educational_objective_en: sbQ.educational_objective_en || undefined,
              question_ar: sbQ.question_ar || undefined,
              options_ar: Array.isArray(sbQ.options_ar) ? sbQ.options_ar : undefined,
              explanation_ar: sbQ.explanation_ar || undefined,
              educational_objective_ar: sbQ.educational_objective_ar || undefined,
              textEn: sbQ.question_en || (sbQ.text && /^[A-Za-z]/.test(sbQ.text) ? sbQ.text : undefined),
              optionsEn: Array.isArray(sbQ.options_en) ? sbQ.options_en : (Array.isArray(sbQ.options) && /^[A-Za-z]/.test(sbQ.options[0] || '') ? sbQ.options : undefined),
              explanationEn: sbQ.explanation_en || undefined,
              textAr: sbQ.question_ar || sbQ.text || '',
              optionsAr: Array.isArray(sbQ.options_ar) ? sbQ.options_ar : sbQ.options,
              explanationAr: sbQ.explanation_ar || sbQ.explanation || '',
            };
            return base;
          }
        } catch (e) {
          console.warn('Supabase findById fallback:', e);
        }
      }

      const state = loadDatabase();
      const q = state.questions.find((item) => item.id === id);
      if (!q) return null;

      const isApprovedHumanReview =
        q.reviewStatus === 'approved' && q.allowPublicReviewerName !== false && Boolean(q.reviewedBy);

      if (includeAnswers) {
        return {
          ...q,
          difficulty: q.calibratedDifficulty || q.difficulty,
          source: isApprovedHumanReview ? q.source : undefined,
          reviewedBy: isApprovedHumanReview ? q.reviewedBy : undefined,
        };
      }

      return {
        ...q,
        correctAnswer: -1,
        explanation: '',
        difficulty: q.calibratedDifficulty || q.difficulty,
        source: isApprovedHumanReview ? q.source : undefined,
        reviewedBy: isApprovedHumanReview ? q.reviewedBy : undefined,
      };
    },

    /**
     * Check Answer on Server with Daily Quotas, Suspension & Account-Level Revelation Locking
     */
    async checkAnswer(
      questionId: string,
      selectedAnswer: number,
      options?: {
        userId?: string;
        sessionId?: string;
        ipAddress?: string;
        mode?: string;
      }
    ): Promise<{
      allowed: boolean;
      errorCode?: string;
      message?: string;
      isCorrect?: boolean;
      correctAnswer?: number;
      explanation?: string;
      explanationEn?: string;
      explanationAr?: string;
      educationalObjectiveEn?: string;
      educationalObjectiveAr?: string;
      reference?: string;
      mnemonic?: string;
      source?: string;
      isAlreadySolved?: boolean;
    }> {
      let q: any = null;

      if (isSupabaseServerConfigured && supabaseAdmin) {
        try {
          const { data: sbQ } = await supabaseAdmin
            .from('questions')
            .select('*')
            .eq('id', questionId)
            .maybeSingle();

          if (sbQ) {
            const isApprovedHumanReview =
              (sbQ.review_status === 'approved' || sbQ.reviewed_by) &&
              sbQ.allow_public_reviewer_name !== false;

            q = {
              id: sbQ.id,
              subjectId: sbQ.subject_id || sbQ.module_id || 'general',
              chapterId: sbQ.chapter_id || 'chapter_1',
              year: sbQ.year_level || 1,
              textAr: sbQ.question_ar || sbQ.text || sbQ.question_text || '',
              textEn: sbQ.question_en || (sbQ.text && /^[A-Za-z]/.test(sbQ.text) ? sbQ.text : ''),
              text: sbQ.text || sbQ.question_text || '',
              options: sbQ.options || [],
              optionsEn: sbQ.options_en || [],
              optionsAr: sbQ.options_ar || sbQ.options || [],
              correctAnswer: sbQ.correct_option ?? sbQ.correct_answer ?? 0,
              explanation: sbQ.explanation || '',
              explanationAr: sbQ.explanation_ar || sbQ.explanation || '',
              explanationEn: sbQ.explanation_en || sbQ.explanation || '',
              educationalObjectiveEn: sbQ.educational_objective_en || '',
              educationalObjectiveAr: sbQ.educational_objective_ar || '',
              difficulty: sbQ.difficulty || 'medium',
              type: sbQ.type || 'mcq',
              reference: sbQ.reference || '',
              mnemonic: sbQ.mnemonic || '',
              source: isApprovedHumanReview ? (sbQ.source || '') : (sbQ.source || ''),
              isClinical: Boolean(sbQ.is_clinical),
              isImageBased: Boolean(sbQ.is_image_based),
              isFreeTrial: Boolean(sbQ.is_free_trial),
            };
          }
        } catch (sbErr) {
          console.warn('Supabase checkAnswer fallback to local DB:', sbErr);
        }
      }

      const state = loadDatabase();
      if (!q) {
        q = state.questions.find((item) => item.id === questionId);
      }

      if (!q) {
        return { allowed: false, errorCode: 'QUESTION_NOT_FOUND', message: 'السؤال غير موجود' };
      }

      const userId = options?.userId;
      const userIp = options?.ipAddress || '127.0.0.1';
      const user = userId ? await db.profiles.findById(userId) : null;

      // 1. Account Suspension Check
      if (user?.isSuspended) {
        return {
          allowed: false,
          errorCode: 'ACCOUNT_SUSPENDED',
          message: `حسابك موقوف مؤقتاً: ${user.suspensionReason || 'مخالفة معايير الأمان'}. يرجى مراجعة إدارة المنصة.`,
        };
      }

      // 1.5 Strict Lotus Verification Gate (cannot bypass via free-trial fallback)
      const isAdminUser = user?.role === 'admin';
      const isVerifiedLotusUser =
        user?.facultyType === 'applied_health_lotus' && user.verificationStatus === 'verified';
      const isUnverifiedLotusUser =
        user?.facultyType === 'applied_health_lotus' && user.verificationStatus !== 'verified';
      if (!isAdminUser && (isUnverifiedLotusUser || (isLotusSubjectId(q.subjectId) && !isVerifiedLotusUser))) {
        return {
          allowed: false,
          errorCode: 'LOTUS_VERIFICATION_REQUIRED',
          message: 'يتطلب حل أسئلة برنامج جامعة اللوتس اعتماد توثيق الهوية الجامعية أولاً.',
        };
      }

      // 2. Subscription & Free Trial Verification
      let hasSubscription = false;
      if (user?.role === 'admin') {
        hasSubscription = true;
      } else if (userId) {
        hasSubscription = await db.subscriptions.hasAccess(userId, q.subjectId, q.year);
      }

      if (!hasSubscription) {
        // Count previous attempts for this subject by this user or IP
        const subjectAttempts = state.attempts.filter((att) => {
          if (userId && att.userId === userId) {
            const attQ = state.questions.find((x) => x.id === att.questionId);
            return attQ?.subjectId === q.subjectId;
          }
          return false;
        });

        const uniqueSolvedQuestions = new Set(subjectAttempts.map((a) => a.questionId));
        const freeLimit = state.siteSettings.freeTrialQuestionsPerSubject || 5;

        // If user already solved the free quota and this is a NEW question
        if (uniqueSolvedQuestions.size >= freeLimit && !uniqueSolvedQuestions.has(questionId)) {
          return {
            allowed: false,
            errorCode: 'SUBSCRIPTION_REQUIRED',
            message: `لقد استنفدت التجربة المجانية (${freeLimit} أسئلة) لهذه المادة. يرجى الاشتراك للمتابعة.`,
          };
        }
      }

      // 3. Daily Answer Quota Enforcement (Default: 400 for subscribed, 20 for trial)
      const today = new Date().toISOString().split('T')[0];
      if (user) {
        if (user.dailyAnswerDate !== today) {
          user.dailyAnswerDate = today;
          user.dailyAnswerCount = 0;
        }

        const dailyCap = hasSubscription
          ? state.siteSettings.dailyAnswerLimitSubscribed || 400
          : state.siteSettings.dailyAnswerLimitTrial || 20;

        if ((user.dailyAnswerCount || 0) >= dailyCap) {
          return {
            allowed: false,
            errorCode: 'DAILY_LIMIT_EXCEEDED',
            message: `تم الوصول للسقف اليومي الأقصى لفحص الأسئلة (${dailyCap} سؤال باليوم) لحماية بنك الأسئلة من السحب الآلي.`,
          };
        }
      }

      // 4. Account-Level Question Revelation Locking (Not just session level)
      // Once answered by this user, return previous attempt idempotently unless in mistakes_review mode
      if (userId && options?.mode !== 'mistakes_review') {
        const existingAttempt = state.attempts.find(
          (a) => a.userId === userId && a.questionId === questionId
        );
        if (existingAttempt) {
          return {
            allowed: true,
            isAlreadySolved: true,
            isCorrect: existingAttempt.isCorrect,
            correctAnswer: q.correctAnswer,
            explanation: q.explanation || (q as any).explanationAr || '',
            explanationEn: (q as any).explanationEn || (q as any).explanation_en || '',
            explanationAr: (q as any).explanationAr || (q as any).explanation_ar || q.explanation || '',
            educationalObjectiveEn: (q as any).educationalObjectiveEn || (q as any).educational_objective_en || '',
            educationalObjectiveAr: (q as any).educationalObjectiveAr || (q as any).educational_objective_ar || '',
            reference: q.reference,
            mnemonic: q.mnemonic,
            source: q.source,
          };
        }
      }

      // 5. Session Level Check (Fallback for guests)
      if (options?.sessionId) {
        const existingSessionAttempt = state.attempts.find(
          (a) => a.sessionId === options.sessionId && a.questionId === questionId
        );
        if (existingSessionAttempt) {
          return {
            allowed: true,
            isAlreadySolved: true,
            isCorrect: existingSessionAttempt.isCorrect,
            correctAnswer: q.correctAnswer,
            explanation: q.explanation || (q as any).explanationAr || '',
            explanationEn: (q as any).explanationEn || (q as any).explanation_en || '',
            explanationAr: (q as any).explanationAr || (q as any).explanation_ar || q.explanation || '',
            educationalObjectiveEn: (q as any).educationalObjectiveEn || (q as any).educational_objective_en || '',
            educationalObjectiveAr: (q as any).educationalObjectiveAr || (q as any).educational_objective_ar || '',
            reference: q.reference,
            mnemonic: q.mnemonic,
            source: q.source,
          };
        }
      }

      // Update user daily counters
      if (user) {
        user.dailyAnswerCount = (user.dailyAnswerCount || 0) + 1;
        user.apiRequestsCount = (user.apiRequestsCount || 0) + 1;
        saveDatabase(state);
      }

      const isCorrect = q.correctAnswer === selectedAnswer;
      return {
        allowed: true,
        isCorrect,
        correctAnswer: q.correctAnswer,
        explanation: q.explanation || (q as any).explanationAr || '',
        explanationEn: (q as any).explanationEn || (q as any).explanation_en || '',
        explanationAr: (q as any).explanationAr || (q as any).explanation_ar || q.explanation || '',
        educationalObjectiveEn: (q as any).educationalObjectiveEn || (q as any).educational_objective_en || '',
        educationalObjectiveAr: (q as any).educationalObjectiveAr || (q as any).educational_objective_ar || '',
        reference: q.reference,
        mnemonic: q.mnemonic,
        source: q.source,
      };
    },

    async recordReview(
      questionId: string,
      review: {
        reviewerName: string;
        reviewerTitle?: string;
        allowPublicReviewerName?: boolean;
        status: 'unreviewed' | 'pending' | 'in_review' | 'approved';
        reviewedAt?: string;
        source?: string;
      }
    ): Promise<Question | null> {
      const state = loadDatabase();
      const q = state.questions.find((x) => x.id === questionId);
      if (!q) return null;

      q.reviewedBy = review.reviewerName;
      q.reviewerTitle = review.reviewerTitle;
      q.allowPublicReviewerName = review.allowPublicReviewerName ?? true;
      q.reviewStatus = review.status;
      q.reviewedAt = review.reviewedAt || new Date().toISOString();
      if (review.source) q.source = review.source;

      saveDatabase(state);
      return q;
    },

    async getDifficultyDistributionReport(): Promise<
      Array<{
        subjectId: string;
        chapterId: string;
        total: number;
        easy: number;
        medium: number;
        hard: number;
        hasImbalance: boolean;
        warning?: string;
      }>
    > {
      const state = loadDatabase();
      const report: Array<any> = [];

      for (const sub of state.subjects) {
        for (const chap of sub.chapters) {
          const chapQuestions = state.questions.filter(
            (q) => q.subjectId === sub.id && q.chapterId === chap.id
          );
          const total = chapQuestions.length;
          if (total === 0) continue;

          let easy = 0;
          let medium = 0;
          let hard = 0;

          chapQuestions.forEach((q) => {
            const diff = q.calibratedDifficulty || q.difficulty;
            if (diff === 'easy') easy += 1;
            else if (diff === 'hard') hard += 1;
            else medium += 1;
          });

          const maxLevelCount = Math.max(easy, medium, hard);
          const hasImbalance = total >= 10 && maxLevelCount / total > 0.7;

          report.push({
            subjectId: sub.id,
            chapterId: chap.id,
            total,
            easy,
            medium,
            hard,
            hasImbalance,
            warning: hasImbalance
              ? `تحذير: أكثر من ${Math.round((maxLevelCount / total) * 100)}% من أسئلة هذا الباب في مستوى واحد`
              : undefined,
          });
        }
      }

      return report;
    },

    async findDuplicateQuestions(): Promise<Array<{ q1: Question; q2: Question; similarity: number }>> {
      const state = loadDatabase();
      const duplicates: Array<{ q1: Question; q2: Question; similarity: number }> = [];

      // Check first 400 questions to avoid blocking performance
      const sample = state.questions.slice(0, 400);

      for (let i = 0; i < sample.length; i++) {
        for (let j = i + 1; j < sample.length; j++) {
          const a = sample[i];
          const b = sample[j];
          if (a.subjectId !== b.subjectId) continue;

          // Simple normalized string similarity
          const cleanA = a.text.replace(/[^\u0600-\u06FFa-zA-Z0-9]/g, '').toLowerCase();
          const cleanB = b.text.replace(/[^\u0600-\u06FFa-zA-Z0-9]/g, '').toLowerCase();

          if (cleanA === cleanB) {
            duplicates.push({ q1: a, q2: b, similarity: 1.0 });
          }
        }
      }

      return duplicates;
    },

    async create(question: Omit<Question, 'id'>): Promise<Question> {
      const state = loadDatabase();
      const newId = `${question.subjectId}-${Date.now().toString(36)}`;
      const newQ: Question = {
        ...question,
        id: newId,
        source: question.source || undefined,
        reviewedBy: question.reviewedBy || undefined,
        reviewedAt: question.reviewedBy ? question.reviewedAt || new Date().toISOString() : undefined,
        reviewStatus: question.reviewStatus || 'unreviewed',
        totalAttempts: 0,
        correctAttempts: 0,
      };
      state.questions.unshift(newQ);
      saveDatabase(state);

      if (isSupabaseServerConfigured && supabaseAdmin) {
        try {
          const { error: sbErr } = await supabaseAdmin.from('questions').upsert({
            id: newId,
            subject_id: newQ.subjectId,
            module_id: isCanonicalMedicineSubject(newQ.subjectId) ? newQ.subjectId : null,
            chapter_id: newQ.chapterId || null,
            type: newQ.type || 'mcq',
            text: newQ.text,
            question_text: newQ.text,
            options: newQ.options || [],
            correct_answer: typeof newQ.correctAnswer === 'number' ? newQ.correctAnswer : 0,
            correct_option: typeof newQ.correctAnswer === 'number' ? newQ.correctAnswer : 0,
            explanation: newQ.explanation || '',
            difficulty: newQ.difficulty || 'medium',
            reference: newQ.reference || null,
            university: newQ.university || 'cairo',
            year: newQ.year || 2024,
            image_url: newQ.imageUrl || null,
            source: newQ.source || null,
            is_active: true,
            is_free_trial: false,
          });
          if (sbErr) {
            console.warn('Supabase questions.create sync warning:', sbErr.message);
          }
        } catch (sbErr) {
          console.warn('Supabase questions.create sync warning:', sbErr);
        }
      }

      return newQ;
    },

    async update(id: string, updates: Partial<Question>): Promise<Question | null> {
      const state = loadDatabase();
      const idx = state.questions.findIndex((q) => q.id === id);
      if (idx === -1) return null;

      state.questions[idx] = {
        ...state.questions[idx],
        ...updates,
      };
      saveDatabase(state);

      if (isSupabaseServerConfigured && supabaseAdmin) {
        try {
          const row: any = {};
          if (updates.subjectId) {
            row.subject_id = updates.subjectId;
            row.module_id = isCanonicalMedicineSubject(updates.subjectId) ? updates.subjectId : null;
          }
          if (updates.chapterId !== undefined) row.chapter_id = updates.chapterId || null;
          if (updates.text !== undefined) { row.text = updates.text; row.question_text = updates.text; }
          if (updates.options !== undefined) row.options = updates.options;
          if (updates.correctAnswer !== undefined) { row.correct_answer = updates.correctAnswer; row.correct_option = updates.correctAnswer; }
          if (updates.explanation !== undefined) row.explanation = updates.explanation;
          if (updates.difficulty !== undefined) row.difficulty = updates.difficulty;
          if (updates.reference !== undefined) row.reference = updates.reference || null;
          if (updates.imageUrl !== undefined) row.image_url = updates.imageUrl || null;
          if (updates.source !== undefined) row.source = updates.source || null;

          await supabaseAdmin.from('questions').update(row).eq('id', id);
        } catch (sbErr) {
          console.warn('Supabase questions.update sync warning:', sbErr);
        }
      }

      return state.questions[idx];
    },

    async delete(id: string): Promise<boolean> {
      const state = loadDatabase();
      const beforeLen = state.questions.length;
      state.questions = state.questions.filter((q) => q.id !== id);
      saveDatabase(state);

      if (isSupabaseServerConfigured && supabaseAdmin) {
        try {
          await supabaseAdmin.from('questions').delete().eq('id', id);
        } catch (sbErr) {
          console.warn('Supabase questions.delete sync warning:', sbErr);
        }
      }

      return state.questions.length < beforeLen;
    },

    async bulkImport(importedQuestions: Array<Omit<Question, 'id'>>): Promise<number> {
      const state = loadDatabase();
      let count = 0;
      const sbRows: any[] = [];

      for (const q of importedQuestions) {
        const newId = `${q.subjectId}-${Date.now().toString(36)}-${Math.random().toString(36).substring(2, 5)}`;
        state.questions.unshift({
          ...q,
          id: newId,
          source: q.source || undefined,
          reviewedBy: q.reviewedBy || undefined,
          reviewedAt: q.reviewedBy ? q.reviewedAt || new Date().toISOString() : undefined,
          reviewStatus: 'unreviewed',
          totalAttempts: 0,
          correctAttempts: 0,
        });

        sbRows.push({
          id: newId,
          subject_id: q.subjectId,
          module_id: isCanonicalMedicineSubject(q.subjectId) ? q.subjectId : null,
          chapter_id: q.chapterId || null,
          type: q.type || 'mcq',
          text: q.text,
          question_text: q.text,
          options: q.options || [],
          correct_answer: typeof q.correctAnswer === 'number' ? q.correctAnswer : 0,
          correct_option: typeof q.correctAnswer === 'number' ? q.correctAnswer : 0,
          explanation: q.explanation || '',
          difficulty: q.difficulty || 'medium',
          reference: q.reference || null,
          university: q.university || 'cairo',
          year: q.year || 2024,
          image_url: q.imageUrl || null,
          source: q.source || null,
          is_active: true,
          is_free_trial: false,
        });

        count += 1;
      }

      saveDatabase(state);

      if (isSupabaseServerConfigured && supabaseAdmin && sbRows.length > 0) {
        try {
          const { error: sbErr } = await supabaseAdmin.from('questions').insert(sbRows);
          if (sbErr) {
            console.warn('Supabase bulkImport warning:', sbErr.message);
          }
        } catch (sbErr) {
          console.warn('Supabase bulkImport warning:', sbErr);
        }
      }

      return count;
    },

    async getCounts(): Promise<Record<string, number>> {
      const counts: Record<string, number> = {};
      const state = loadDatabase();
      for (const q of state.questions) {
        const sid = q.subjectId || 'general';
        counts[sid] = (counts[sid] || 0) + 1;
      }

      if (isSupabaseServerConfigured && supabaseAdmin) {
        try {
          const { data, error } = await supabaseAdmin
            .from('questions')
            .select('subject_id');
          if (!error && Array.isArray(data)) {
            const sbCounts: Record<string, number> = {};
            for (const row of data as Array<{ subject_id?: string | null }>) {
              if (!row.subject_id) continue;
              sbCounts[row.subject_id] = (sbCounts[row.subject_id] || 0) + 1;
            }
            // Prefer exact Supabase counts when configured, plus any unsynced local-only items
            for (const [sid, c] of Object.entries(sbCounts)) {
              counts[sid] = Math.max(c, 0);
            }
            for (const sub of allSubjectsCatalog) {
              if (sub.facultyType === 'applied_health_lotus' && sbCounts[sub.id] === undefined) {
                // Keep real count 0 (never inflated) for unpopulated Lotus subjects
                counts[sub.id] = state.questions.filter((q) => q.subjectId === sub.id).length;
              }
            }
          }
        } catch (err) {
          console.warn('Supabase questions.getCounts warning:', err);
        }
      }

      return counts;
    },
  },

  // -----------------------------------------------------------
  // Subjects & Chapters
  // -----------------------------------------------------------
  subjects: {
    async getAll(): Promise<Subject[]> {
      const state = loadDatabase();
      const map = new Map<string, Subject>();

      // 1. Seed canonical Medicine + Lotus catalog
      for (const base of allSubjectsCatalog) {
        map.set(base.id, {
          ...base,
          attachments: Array.isArray(base.attachments) ? [...base.attachments] : [],
          chapters: base.chapters.map((c) => ({
            ...c,
            attachments: Array.isArray(c.attachments) ? [...c.attachments] : [],
          })),
        });
      }

      // 2. Overlay local DB subjects / custom chapters / attachments
      for (const localSub of state.subjects || []) {
        const existing = map.get(localSub.id);
        if (existing) {
          const chapMap = new Map(existing.chapters.map((c) => [c.id, { ...c }]));
          for (const lc of localSub.chapters || []) {
            const ec = chapMap.get(lc.id);
            chapMap.set(lc.id, ec ? { ...ec, ...lc } : { ...lc });
          }
          map.set(localSub.id, {
            ...existing,
            ...localSub,
            facultyType: localSub.facultyType || existing.facultyType || 'medicine',
            departmentId: localSub.departmentId || existing.departmentId,
            attachments:
              Array.isArray(localSub.attachments) && localSub.attachments.length > 0
                ? localSub.attachments
                : existing.attachments || [],
            chapters: Array.from(chapMap.values()),
          });
        } else {
          map.set(localSub.id, localSub);
        }
      }

      // 3. Overlay Supabase live subjects & chapters (source of truth for attachments and custom chapters)
      if (isSupabaseServerConfigured && supabaseAdmin) {
        try {
          const [{ data: sbSubs }, { data: sbChaps }] = await Promise.all([
            supabaseAdmin
              .from('subjects')
              .select('id, name_ar, name_en, year_level, faculty_type, department_id, icon, description_ar, description_en, display_order, is_active, attachments')
              .order('display_order', { ascending: true }),
            supabaseAdmin
              .from('chapters')
              .select('id, subject_id, name_ar, name_en, display_order, attachments')
              .order('display_order', { ascending: true }),
          ]);

          const chapsBySubject = new Map<string, Chapter[]>();
          for (const c of (sbChaps || []) as any[]) {
            const list = chapsBySubject.get(c.subject_id) || [];
            list.push({
              id: c.id,
              subjectId: c.subject_id,
              nameAr: c.name_ar,
              nameEn: c.name_en,
              order: c.display_order || list.length + 1,
              questionCount: 0,
              attachments: Array.isArray(c.attachments) ? c.attachments : [],
            });
            chapsBySubject.set(c.subject_id, list);
          }

          for (const s of (sbSubs || []) as any[]) {
            const existing = map.get(s.id);
            const sbSubChaps = chapsBySubject.get(s.id) || [];
            const mergedChaps =
              sbSubChaps.length > 0 ? sbSubChaps : existing?.chapters || [];
            map.set(s.id, {
              id: s.id,
              nameAr: s.name_ar || existing?.nameAr || s.id,
              nameEn: s.name_en || existing?.nameEn || s.id,
              yearLevel: (s.year_level || existing?.yearLevel || 1) as YearLevel,
              facultyType:
                (s.faculty_type as FacultyType) ||
                existing?.facultyType ||
                (s.id.startsWith('lum-') ? 'applied_health_lotus' : 'medicine'),
              departmentId: s.department_id || existing?.departmentId,
              icon: s.icon || existing?.icon || '🩺',
              color: existing?.color || '#0d9488',
              description: s.description_ar || existing?.description || '',
              descriptionEn: s.description_en || existing?.descriptionEn || '',
              questionCount: existing?.questionCount ?? 0,
              attachments: Array.isArray(s.attachments) ? s.attachments : existing?.attachments || [],
              chapters: mergedChaps,
            });
          }
        } catch (err) {
          console.warn('Supabase subjects.getAll fallback:', err);
        }
      }

      return Array.from(map.values());
    },
    async findById(id: string): Promise<Subject | null> {
      const all = await db.subjects.getAll();
      return all.find((s) => s.id === id) || null;
    },
  },

  // -----------------------------------------------------------
  // Attempts & Mistakes (With Dynamic Difficulty Recalibration after 30 attempts)
  // -----------------------------------------------------------
  attempts: {
    async record(data: {
      userId: string;
      questionId: string;
      selectedAnswer: number;
      isCorrect: boolean;
      mode: string;
      sessionId?: string;
      timeSpentSeconds?: number;
    }) {
      const state = loadDatabase();
      state.attempts.push({
        id: 'att_' + Date.now().toString(36),
        ...data,
        createdAt: new Date().toISOString(),
      });

      // Update Question Stats and Automatic Difficulty Calibration (Phase 7)
      const targetQuestion = state.questions.find((q) => q.id === data.questionId);
      if (targetQuestion) {
        targetQuestion.totalAttempts = (targetQuestion.totalAttempts || 0) + 1;
        if (data.isCorrect) {
          targetQuestion.correctAttempts = (targetQuestion.correctAttempts || 0) + 1;
        }

        // After 30 attempts, dynamically calibrate difficulty
        if (targetQuestion.totalAttempts >= 30) {
          const accuracy = (targetQuestion.correctAttempts || 0) / targetQuestion.totalAttempts;
          if (accuracy > 0.75) {
            targetQuestion.calibratedDifficulty = 'easy';
          } else if (accuracy >= 0.40) {
            targetQuestion.calibratedDifficulty = 'medium';
          } else {
            targetQuestion.calibratedDifficulty = 'hard';
          }
        }
      }

      // Update Spaced Repetition (Leitner)
      let mistake = state.mistakes.find(
        (m) => m.userId === data.userId && m.questionId === data.questionId
      );
      const now = new Date();

      if (mistake) {
        if (data.isCorrect) {
          mistake.consecutiveCorrect += 1;
          mistake.box = Math.min(4, mistake.box + 1);
        } else {
          mistake.consecutiveCorrect = 0;
          mistake.box = 1;
        }
        mistake.lastReviewedAt = now.toISOString();
        const days = mistake.box === 1 ? 1 : mistake.box === 2 ? 3 : mistake.box === 3 ? 7 : 14;
        mistake.nextReviewAt = new Date(now.getTime() + days * 86400000).toISOString();
      } else if (!data.isCorrect) {
        state.mistakes.push({
          id: 'mis_' + Date.now().toString(36),
          userId: data.userId,
          questionId: data.questionId,
          box: 1,
          consecutiveCorrect: 0,
          lastReviewedAt: now.toISOString(),
          nextReviewAt: new Date(now.getTime() + 86400000).toISOString(),
        });
      }

      saveDatabase(state);
    },

    async getUserStats(userId: string) {
      const state = loadDatabase();
      const userAttempts = state.attempts.filter((a) => a.userId === userId);
      const totalSolved = userAttempts.length;
      const totalCorrect = userAttempts.filter((a) => a.isCorrect).length;
      const accuracy = totalSolved > 0 ? Math.round((totalCorrect / totalSolved) * 100) : 0;

      return {
        totalSolved,
        totalCorrect,
        totalWrong: totalSolved - totalCorrect,
        accuracy,
        recentAttempts: userAttempts.slice(-15).reverse(),
      };
    },

    async getUserHistory(userId: string) {
      const state = loadDatabase();
      return state.attempts
        .filter((a) => a.userId === userId)
        .slice(-500)
        .reverse();
    },
  },

  mistakes: {
    async getUserMistakes(userId: string) {
      const state = loadDatabase();
      return state.mistakes.filter((m) => m.userId === userId);
    },
  },

  // -----------------------------------------------------------
  // Notes
  // -----------------------------------------------------------
  notes: {
    async get(userId: string, questionId: string): Promise<string> {
      const state = loadDatabase();
      const n = state.notes.find((note) => note.userId === userId && note.questionId === questionId);
      return n ? n.note : '';
    },
    async getAll(userId: string): Promise<Record<string, string>> {
      const state = loadDatabase();
      const res: Record<string, string> = {};
      state.notes
        .filter((n) => n.userId === userId)
        .forEach((n) => {
          res[n.questionId] = n.note;
        });
      return res;
    },
    async save(userId: string, questionId: string, noteText: string) {
      const state = loadDatabase();
      const idx = state.notes.findIndex((n) => n.userId === userId && n.questionId === questionId);

      if (!noteText.trim()) {
        if (idx !== -1) {
          state.notes.splice(idx, 1);
          saveDatabase(state);
        }
        return;
      }

      if (idx !== -1) {
        state.notes[idx].note = noteText.trim();
        state.notes[idx].updatedAt = new Date().toISOString();
      } else {
        state.notes.push({
          id: 'note_' + Date.now().toString(36),
          userId,
          questionId,
          note: noteText.trim(),
          updatedAt: new Date().toISOString(),
        });
      }
      saveDatabase(state);
    },
  },

  // -----------------------------------------------------------
  // Reports
  // -----------------------------------------------------------
  reports: {
    async create(report: Omit<QuestionReport, 'id' | 'createdAt' | 'status'>): Promise<QuestionReport> {
      const state = loadDatabase();
      const newReport: QuestionReport = {
        ...report,
        id: 'rep_' + Date.now().toString(36),
        status: 'pending',
        createdAt: new Date().toISOString(),
      };
      state.reports.unshift(newReport);
      saveDatabase(state);
      return newReport;
    },

    async getAll(): Promise<QuestionReport[]> {
      const state = loadDatabase();
      return state.reports;
    },

    async updateStatus(id: string, status: 'reviewed' | 'resolved', adminNote?: string): Promise<boolean> {
      const state = loadDatabase();
      const rep = state.reports.find((r) => r.id === id);
      if (!rep) return false;

      rep.status = status;
      if (adminNote) rep.adminNote = adminNote;
      if (status === 'resolved') rep.resolvedAt = new Date().toISOString();
      saveDatabase(state);
      return true;
    },
  },

  // -----------------------------------------------------------
  // Subscriptions & Access Checks
  // -----------------------------------------------------------
  subscriptions: {
    async getActive(userId: string): Promise<UserSubscription[]> {
      if (isSupabaseServerConfigured && supabaseAdmin && isUuid(userId)) {
        try {
          const { data: subs } = await supabaseAdmin
            .from('subscriptions')
            .select('*')
            .eq('user_id', userId)
            .eq('status', 'active');

          if (subs && subs.length > 0) {
            const now = Date.now();
            const validSubs = subs.filter((s: any) => !s.end_date || new Date(s.end_date).getTime() > now);
            if (validSubs.length > 0) {
              return validSubs.map((s: any) => ({
                id: s.id,
                userId: s.user_id,
                userName: '',
                userEmail: '',
                planType: s.plan_type,
                planTitleAr: 'اشتراك مفعل',
                subjectId: s.subject_id || undefined,
                yearLevel: s.year_level || undefined,
                startDate: s.start_date || new Date().toISOString(),
                endDate: s.end_date || new Date(Date.now() + 864000000).toISOString(),
                status: 'active',
                paymentMethod: s.payment_method || 'code',
                pricePaid: Number(s.price_paid || 0),
              }));
            }
          }
        } catch (err) {
          console.warn('Supabase getActive subscriptions error:', err);
        }
      }

      const state = loadDatabase();
      const now = new Date().getTime();
      return state.subscriptions.filter(
        (s) => s.userId === userId && s.status === 'active' && new Date(s.endDate).getTime() > now
      );
    },

    async findByUserId(userId: string): Promise<UserSubscription | null> {
      const state = loadDatabase();
      const userSubs = state.subscriptions.filter((s) => s.userId === userId);
      return userSubs[0] || null;
    },

    async hasAccess(userId: string, subjectId?: string, yearLevel?: number): Promise<boolean> {
      const targetSubject =
        subjectId && subjectId !== 'all' ? getCatalogSubjectById(subjectId) : undefined;

      let targetFaculty: FacultyType | undefined = undefined;
      if (userId) {
        const profile = await db.profiles.findById(userId);
        if (profile?.role === 'admin') return true;
        targetFaculty = profile?.facultyType || 'medicine';

        // Enforce mandatory ID verification for Lotus Applied Health students & subjects
        if (
          profile?.facultyType === 'applied_health_lotus' &&
          profile.verificationStatus !== 'verified'
        ) {
          return false;
        }
        if (targetSubject?.facultyType === 'applied_health_lotus') {
          if (
            profile?.facultyType !== 'applied_health_lotus' ||
            profile.verificationStatus !== 'verified'
          ) {
            return false;
          }
        }

        if ((profile as any)?.subscriptionTier === 'ultimate' || (profile as any)?.subscription_tier === 'ultimate') return true;
      } else if (targetSubject?.facultyType === 'applied_health_lotus') {
        return false;
      }

      const active = await db.subscriptions.getActive(userId);
      if (active.length === 0) return false;

      for (const sub of active) {
        if (sub.planType === 'monthly_all' || (sub.planType as any) === 'pro' || (sub.planType as any) === 'ultimate') return true;
        if (sub.planType === 'yearly_year' && doesYearPassCoverSubject(sub.yearLevel, subjectId || '', yearLevel, targetFaculty)) return true;
        if (sub.planType === 'single_subject' && sub.subjectId === subjectId) return true;
      }
      return false;
    },

    async create(sub: Omit<UserSubscription, 'id'>): Promise<UserSubscription> {
      const state = loadDatabase();
      const newSub: UserSubscription = {
        ...sub,
        id: 'sub_' + Date.now().toString(36),
      };
      state.subscriptions.unshift(newSub);
      saveDatabase(state);
      return newSub;
    },

    async getAll(): Promise<UserSubscription[]> {
      if (isSupabaseServerConfigured && supabaseAdmin) {
        try {
          const { data: subs, error } = await supabaseAdmin
            .from('subscriptions')
            .select('*')
            .order('created_at', { ascending: false });

          if (!error && subs && subs.length > 0) {
            return subs.map((s: any) => ({
              id: s.id,
              userId: s.user_id,
              userName: s.user_name || 'طالب',
              userEmail: s.user_email || '',
              planType: s.plan_type,
              planTitleAr: s.plan_title_ar || (s.plan_type === 'monthly_all' ? 'الباقة الشهرية الشاملة' : s.plan_type === 'yearly_year' ? 'باقة الفرقة السنوية' : 'كورس منفرد'),
              subjectId: s.subject_id || undefined,
              yearLevel: s.year_level || undefined,
              startDate: s.start_date || new Date().toISOString(),
              endDate: s.end_date || new Date(Date.now() + 30 * 86400000).toISOString(),
              status: s.status || 'active',
              paymentMethod: s.payment_method || 'card',
              transactionRef: s.transaction_ref || s.payment_ref || undefined,
              pricePaid: Number(s.price_paid || 0),
            }));
          }
        } catch (err) {
          console.warn('Supabase subscriptions.getAll fallback:', err);
        }
      }
      const state = loadDatabase();
      return state.subscriptions;
    },

    async updateStatus(id: string, status: 'active' | 'expired' | 'canceled'): Promise<boolean> {
      const state = loadDatabase();
      const sub = state.subscriptions.find((s) => s.id === id);
      if (!sub) return false;
      sub.status = status;
      saveDatabase(state);
      return true;
    },
  },

  // -----------------------------------------------------------
  // Refunds Management (Phase 6)
  // -----------------------------------------------------------
  refunds: {
    async create(data: {
      userId: string;
      userName: string;
      userEmail: string;
      subscriptionId: string;
      planType: SubscriptionPlanType;
      pricePaid: number;
      reason: string;
    }): Promise<{ success: boolean; refund?: RefundRequest; message?: string }> {
      const state = loadDatabase();

      // Check if user exceeded refund answered questions threshold (100 questions)
      const answeredCount = state.attempts.filter((a) => a.userId === data.userId).length;
      const maxAllowed = state.siteSettings.refundMaxQuestionsThreshold || 100;

      if (answeredCount > maxAllowed) {
        return {
          success: false,
          message: `لا يمكن تقديم طلب الاسترجاع لتجاوز الحد الأقصى المسموح للاستخدام العادل (${answeredCount} سؤالاً مُجاباً عليه، والحد الأقصى هو ${maxAllowed}).`,
        };
      }

      const newRefund: RefundRequest = {
        id: 'ref_' + Date.now().toString(36),
        userId: data.userId,
        userName: data.userName,
        userEmail: data.userEmail,
        subscriptionId: data.subscriptionId,
        planType: data.planType,
        pricePaid: data.pricePaid,
        questionsAnsweredCount: answeredCount,
        reason: data.reason,
        status: 'pending',
        createdAt: new Date().toISOString(),
      };

      state.refunds.unshift(newRefund);
      saveDatabase(state);

      return {
        success: true,
        refund: newRefund,
        message: 'تم تسجيل طلب الاسترجاع بنجاح وسيقوم فريق الدعم بمراجعته خلال 24 ساعة.',
      };
    },

    async getAll(): Promise<RefundRequest[]> {
      const state = loadDatabase();
      return state.refunds;
    },

    async review(
      refundId: string,
      status: 'approved' | 'rejected',
      adminNote?: string
    ): Promise<boolean> {
      const state = loadDatabase();
      const ref = state.refunds.find((r) => r.id === refundId);
      if (!ref) return false;

      ref.status = status;
      ref.adminNote = adminNote;
      ref.resolvedAt = new Date().toISOString();

      if (status === 'approved') {
        // Cancel active subscription
        const sub = state.subscriptions.find(
          (s) => s.id === ref.subscriptionId || s.userId === ref.userId
        );
        if (sub) {
          sub.status = 'canceled';
        }
      }

      saveDatabase(state);
      return true;
    },
  },

  // -----------------------------------------------------------
  // Promo Codes & Redemptions
  // -----------------------------------------------------------
  promoCodes: {
    async validate(
      codeStr: string,
      userId?: string
    ): Promise<{ valid: boolean; code?: ActivationCode; message: string }> {
      // 1. Check Supabase Live Database First
      if (isSupabaseServerConfigured && supabaseAdmin) {
        try {
          const { data: sbPromo } = await supabaseAdmin
            .from('promo_codes')
            .select('*')
            .ilike('code', codeStr.trim())
            .maybeSingle();

          if (sbPromo) {
            if (!sbPromo.is_active) {
              return { valid: false, message: 'هذا الكود غير مفعّل حالياً' };
            }
            if (sbPromo.times_used >= sbPromo.max_uses) {
              return { valid: false, message: 'وصل هذا الكود للحد الأقصى لمرات الاستخدام' };
            }
            if (sbPromo.expires_at && new Date(sbPromo.expires_at).getTime() < Date.now()) {
              return { valid: false, message: 'انتهت صلاحية هذا الكود' };
            }

            if (userId) {
              const { data: existingRedemption } = await supabaseAdmin
                .from('redemptions')
                .select('id')
                .eq('promo_code_id', sbPromo.id)
                .eq('user_id', userId)
                .maybeSingle();

              if (existingRedemption) {
                return { valid: false, message: 'لقد استخدمت هذا الكود مسبقاً' };
              }
            }

            const mappedCode: ActivationCode = {
              code: sbPromo.code,
              planType: sbPromo.plan_type as SubscriptionPlanType,
              subjectId: sbPromo.subject_id || undefined,
              yearLevel: sbPromo.year_level || undefined,
              discountPercent: sbPromo.discount_percent,
              durationDays: sbPromo.duration_days,
              maxUses: sbPromo.max_uses,
              usedCount: sbPromo.times_used || 0,
              expiresAt: sbPromo.expires_at || undefined,
              isActive: sbPromo.is_active,
              description: sbPromo.description || '',
            };
            return { valid: true, code: mappedCode, message: 'كود صحيح وفعال' };
          }
        } catch (err) {
          console.warn('Supabase promo validation warning:', err);
        }
      }

      const state = loadDatabase();
      const code = state.promoCodes.find((c) => c.code.toUpperCase() === codeStr.trim().toUpperCase());

      if (!code) {
        return { valid: false, message: 'كود الخصم غير موجود' };
      }
      if (!code.isActive) {
        return { valid: false, message: 'هذا الكود غير مفعّل حالياً' };
      }
      if (code.usedCount >= code.maxUses) {
        return { valid: false, message: 'وصل هذا الكود للحد الأقصى لمرات الاستخدام' };
      }
      if (code.expiresAt && new Date(code.expiresAt).getTime() < Date.now()) {
        return { valid: false, message: 'انتهت صلاحية هذا الكود' };
      }

      if (userId) {
        const alreadyRedeemed = state.redemptions.some(
          (r) => r.promoCode === code.code && r.userId === userId
        );
        if (alreadyRedeemed) {
          return { valid: false, message: 'لقد استخدمت هذا الكود مسبقاً' };
        }
      }

      return { valid: true, code, message: 'كود صحيح وفعال' };
    },

    async redeem(
      codeStr: string,
      user: UserProfile
    ): Promise<{ success: boolean; subscription?: UserSubscription; message: string }> {
      const normalizedCode = codeStr.trim();
      if (!normalizedCode) {
        return { success: false, message: 'يرجى إدخال رمز الكود' };
      }

      // 1. Atomic PostgreSQL RPC when Supabase is configured and user.id is a UUID
      if (isSupabaseServerConfigured && supabaseAdmin && isUuid(user.id)) {
        try {
          const { data, error } = await supabaseAdmin.rpc('redeem_promo_code_atomic', {
            p_code: normalizedCode,
            p_user_id: user.id,
          });

          if (error) {
            console.error('Supabase atomic promo redeem error:', error);
            return {
              success: false,
              message: 'تعذّر تفعيل كود الخصم حالياً، يرجى المحاولة مرة أخرى',
            };
          }

          const rpcResult = data as any;
          if (!rpcResult || rpcResult.success !== true) {
            return {
              success: false,
              message: rpcResult?.message || 'كود الخصم غير صالح',
            };
          }

          const rawSub = rpcResult.subscription || {};
          const subscription: UserSubscription = {
            id: rawSub.id || 'sub_' + Date.now().toString(36),
            userId: rawSub.userId || user.id,
            userName: user.name,
            userEmail: user.email,
            planType: rawSub.planType as SubscriptionPlanType,
            planTitleAr:
              rawSub.planTitleAr ||
              (rawSub.planType === 'monthly_all'
                ? 'الباقة الشهرية الشاملة'
                : rawSub.planType === 'yearly_year'
                ? 'باقة العام الدراسي'
                : 'اشتراك مادة واحدة'),
            subjectId: rawSub.subjectId || undefined,
            yearLevel: rawSub.yearLevel || undefined,
            startDate: rawSub.startDate || new Date().toISOString(),
            endDate: rawSub.endDate || new Date().toISOString(),
            status: rawSub.status || 'active',
            paymentMethod: 'code',
            pricePaid: 0,
            transactionRef: rawSub.transactionRef || `CODE:${normalizedCode}`,
          };

          return {
            success: true,
            subscription,
            message: rpcResult.message || 'تم تفعيل الاشتراك بنجاح! 🎉',
          };
        } catch (err) {
          console.error('Supabase atomic promo redeem exception:', err);
          return {
            success: false,
            message: 'تعذّر تفعيل كود الخصم حالياً، يرجى المحاولة مرة أخرى',
          };
        }
      }

      // 2. Local JSON fallback with per-code in-process serialized lock
      return withPromoRedeemLock(normalizedCode.toUpperCase(), async () => {
        const state = loadDatabase();
        const code = state.promoCodes.find(
          (c) => c.code.toUpperCase() === normalizedCode.toUpperCase()
        );

        if (!code) {
          return { success: false, message: 'كود الخصم غير موجود' };
        }
        if (!code.isActive) {
          return { success: false, message: 'هذا الكود غير مفعّل حالياً' };
        }
        if (code.usedCount >= code.maxUses) {
          return { success: false, message: 'وصل هذا الكود للحد الأقصى لمرات الاستخدام' };
        }
        if (code.expiresAt && new Date(code.expiresAt).getTime() <= Date.now()) {
          return { success: false, message: 'انتهت صلاحية هذا الكود' };
        }

        const alreadyRedeemed = state.redemptions.some(
          (r) => r.promoCode === code.code && r.userId === user.id
        );
        if (alreadyRedeemed) {
          return { success: false, message: 'لقد استخدمت هذا الكود مسبقاً' };
        }

        const nowMs = Date.now();
        const hasOverlappingActiveSub = state.subscriptions.some(
          (s) =>
            s.userId === user.id &&
            s.status === 'active' &&
            new Date(s.endDate).getTime() > nowMs &&
            (s.planType === 'monthly_all' ||
              (s.planType === code.planType &&
                (s.subjectId || '') === (code.subjectId || '') &&
                (s.yearLevel ?? -1) === (code.yearLevel ?? -1)))
        );
        if (hasOverlappingActiveSub) {
          return { success: false, message: 'لديك اشتراك نشط بالفعل يغطي هذه الباقة' };
        }

        code.usedCount += 1;

        state.redemptions.push({
          id: 'red_' + Date.now().toString(36) + '_' + Math.random().toString(36).slice(2, 6),
          promoCode: code.code,
          userId: user.id,
          redeemedAt: new Date(nowMs).toISOString(),
        });

        const startDate = new Date(nowMs);
        const endDate = new Date(nowMs + code.durationDays * 86400000);

        const sub: UserSubscription = {
          id: 'sub_' + Date.now().toString(36) + '_' + Math.random().toString(36).slice(2, 6),
          userId: user.id,
          userName: user.name,
          userEmail: user.email,
          planType: code.planType,
          planTitleAr:
            code.planType === 'monthly_all'
              ? 'الباقة الشهرية الشاملة'
              : code.planType === 'yearly_year'
              ? 'باقة العام الدراسي'
              : 'اشتراك مادة واحدة',
          subjectId: code.subjectId,
          yearLevel: code.yearLevel,
          startDate: startDate.toISOString(),
          endDate: endDate.toISOString(),
          status: 'active',
          paymentMethod: 'code',
          pricePaid: 0,
          transactionRef: `CODE:${code.code}`,
        };

        state.subscriptions.unshift(sub);
        saveDatabase(state);

        return {
          success: true,
          subscription: sub,
          message: `تم تفعيل الاشتراك بنجاح بخصم ${code.discountPercent}%! 🎉`,
        };
      });
    },

    async getAll(): Promise<ActivationCode[]> {
      if (isSupabaseServerConfigured && supabaseAdmin) {
        try {
          const { data: codes, error } = await supabaseAdmin
            .from('promo_codes')
            .select('*')
            .order('created_at', { ascending: false });

          if (!error && codes && codes.length > 0) {
            return codes.map((c: any) => ({
              code: c.code,
              planType: c.plan_type as SubscriptionPlanType,
              subjectId: c.subject_id || undefined,
              yearLevel: c.year_level || undefined,
              discountPercent: c.discount_percent,
              durationDays: c.duration_days,
              maxUses: c.max_uses,
              usedCount: c.times_used || 0,
              expiresAt: c.expires_at || undefined,
              isActive: c.is_active,
              description: c.description || '',
            }));
          }
        } catch (err) {
          console.warn('Supabase promoCodes.getAll fallback:', err);
        }
      }
      const state = loadDatabase();
      return state.promoCodes;
    },

    async create(code: ActivationCode): Promise<ActivationCode> {
      const state = loadDatabase();
      state.promoCodes.unshift(code);
      saveDatabase(state);
      return code;
    },

    async toggle(codeStr: string): Promise<boolean> {
      const state = loadDatabase();
      const c = state.promoCodes.find((item) => item.code === codeStr);
      if (!c) return false;
      c.isActive = !c.isActive;
      saveDatabase(state);
      return c.isActive;
    },

    async delete(codeStr: string): Promise<boolean> {
      const state = loadDatabase();
      const before = state.promoCodes.length;
      state.promoCodes = state.promoCodes.filter((item) => item.code !== codeStr);
      saveDatabase(state);
      return state.promoCodes.length < before;
    },
  },

  // -----------------------------------------------------------
  // Testimonials (Real approved only)
  // -----------------------------------------------------------
  testimonials: {
    async getApprovedReal(): Promise<StudentTestimonial[]> {
      const state = loadDatabase();
      return state.testimonials.filter((t) => t.isApproved && !t.isGenerated);
    },

    async getAll(): Promise<StudentTestimonial[]> {
      const state = loadDatabase();
      return state.testimonials;
    },

    async create(testimonial: Omit<StudentTestimonial, 'id' | 'createdAt'>): Promise<StudentTestimonial> {
      const state = loadDatabase();
      const newT: StudentTestimonial = {
        ...testimonial,
        id: 'test_' + Date.now().toString(36),
        createdAt: new Date().toISOString(),
      };
      state.testimonials.unshift(newT);
      saveDatabase(state);
      return newT;
    },

    async toggleApproval(id: string): Promise<boolean> {
      const state = loadDatabase();
      const t = state.testimonials.find((item) => item.id === id);
      if (!t) return false;
      t.isApproved = !t.isApproved;
      saveDatabase(state);
      return t.isApproved;
    },

    async delete(id: string): Promise<boolean> {
      const state = loadDatabase();
      const before = state.testimonials.length;
      state.testimonials = state.testimonials.filter((t) => t.id !== id);
      saveDatabase(state);
      return state.testimonials.length < before;
    },
  },

  // -----------------------------------------------------------
  // Payments (Manual Transfers & Paymob Webhooks)
  // -----------------------------------------------------------
  payments: {
    async createManual(
      payment: Omit<ManualPaymentRequest, 'id' | 'createdAt' | 'status'>
    ): Promise<ManualPaymentRequest> {
      const yearCheck = parseValidYearLevel(payment.yearLevel);
      if (!yearCheck.valid) {
        throw new Error('INVALID_YEAR_LEVEL: الفرقة الدراسية غير صالحة');
      }
      if (!isValidPlanType(payment.planType)) {
        throw new Error('INVALID_PLAN_TYPE: نوع الباقة غير صالح');
      }

      const now = new Date().toISOString();
      const trimmedRef = payment.transferRef?.trim() || undefined;

      if (isSupabaseServerConfigured && supabaseAdmin && isUuid(payment.userId)) {
        if (trimmedRef) {
          const { data: existingRef } = await supabaseAdmin
            .from('payments')
            .select('id')
            .ilike('transfer_ref', trimmedRef)
            .maybeSingle();

          if (existingRef) {
            throw new Error('DUPLICATE_TRANSFER_REF: رقم الحوالة أو إثبات التحويل مستخدم مسبقاً في طلب آخر');
          }
        }

        const { data: inserted, error } = await supabaseAdmin
          .from('payments')
          .insert({
            user_id: payment.userId,
            plan_type: payment.planType,
            subject_id: payment.subjectId || null,
            year_level: yearCheck.yearLevel ?? null,
            amount: payment.amount,
            currency: 'EGP',
            method: payment.method,
            status: 'pending',
            proof_image_url: payment.proofImageUrl || null,
            sender_number: payment.senderNumber || null,
            transfer_ref: trimmedRef || null,
            created_at: now,
          })
          .select('*')
          .single();

        if (error || !inserted) {
          throw new Error(error?.message || 'FAILED_TO_CREATE_MANUAL_PAYMENT');
        }

        return {
          id: inserted.id,
          userId: inserted.user_id,
          userName: payment.userName,
          userEmail: payment.userEmail,
          planType: inserted.plan_type as SubscriptionPlanType,
          subjectId: inserted.subject_id || undefined,
          yearLevel: (inserted.year_level as YearLevel | null) ?? undefined,
          amount: Number(inserted.amount),
          method: inserted.method as ManualPaymentRequest['method'],
          status: inserted.status as ManualPaymentRequest['status'],
          proofImageUrl: inserted.proof_image_url || undefined,
          senderNumber: inserted.sender_number || undefined,
          transferRef: inserted.transfer_ref || undefined,
          createdAt: inserted.created_at || now,
        };
      }

      const state = loadDatabase();

      if (trimmedRef) {
        const cleanRef = trimmedRef.toUpperCase();
        const duplicate = state.payments.some(
          (p) => p.transferRef && p.transferRef.trim().toUpperCase() === cleanRef
        );
        if (duplicate) {
          throw new Error('DUPLICATE_TRANSFER_REF: رقم الحوالة أو إثبات التحويل مستخدم مسبقاً في طلب آخر');
        }
      }

      const newPay: ManualPaymentRequest = {
        ...payment,
        transferRef: trimmedRef,
        yearLevel: yearCheck.yearLevel,
        id: 'pay_' + Date.now().toString(36) + '_' + Math.random().toString(36).slice(2, 6),
        status: 'pending',
        createdAt: now,
      };
      state.payments.unshift(newPay);
      saveDatabase(state);
      return newPay;
    },

    async getAll(status?: ManualPaymentRequest['status']): Promise<ManualPaymentRequest[]> {
      if (isSupabaseServerConfigured && supabaseAdmin) {
        try {
          let query = supabaseAdmin
            .from('payments')
            .select('*')
            .order('created_at', { ascending: false });

          if (status) {
            query = query.eq('status', status);
          }

          const { data, error } = await query;
          if (!error && data && data.length > 0) {
            return data.map((p: any) => ({
              id: p.id,
              userId: p.user_id,
              userName: p.user_name || 'طالب',
              userEmail: p.user_email || '',
              planType: p.plan_type as SubscriptionPlanType,
              subjectId: p.subject_id || undefined,
              yearLevel: (p.year_level as YearLevel | null) ?? undefined,
              amount: Number(p.amount),
              method: p.method as ManualPaymentRequest['method'],
              status: p.status as ManualPaymentRequest['status'],
              proofImageUrl: p.proof_image_url || undefined,
              senderNumber: p.sender_number || undefined,
              transferRef: p.transfer_ref || undefined,
              paymobOrderId: p.paymob_order_id || undefined,
              adminNote: p.admin_note || undefined,
              reviewedAt: p.reviewed_at || undefined,
              createdAt: p.created_at,
            }));
          }
        } catch (err) {
          console.warn('Supabase payments.getAll fallback:', err);
        }
      }

      const state = loadDatabase();
      if (!status) return state.payments;
      return state.payments.filter((p) => p.status === status);
    },

    async reviewPayment(
      paymentId: string,
      status: 'completed' | 'rejected',
      adminNote?: string
    ): Promise<{ success: boolean; error?: 'NOT_FOUND' | 'ALREADY_REVIEWED'; subscription?: UserSubscription }> {
      const now = new Date().toISOString();

      if (isSupabaseServerConfigured && supabaseAdmin && isUuid(paymentId)) {
        const updatePayload: Record<string, any> = {
          status,
          reviewed_at: now,
        };
        if (adminNote) {
          updatePayload.admin_note = adminNote;
        }

        const { data: updated, error } = await supabaseAdmin
          .from('payments')
          .update(updatePayload)
          .eq('id', paymentId)
          .eq('status', 'pending')
          .select('*')
          .maybeSingle();

        if (error) {
          console.error('Supabase reviewPayment error:', error);
          return { success: false };
        }

        if (!updated) {
          const { data: existing } = await supabaseAdmin
            .from('payments')
            .select('id, status')
            .eq('id', paymentId)
            .maybeSingle();

          if (existing) {
            return { success: false, error: 'ALREADY_REVIEWED' };
          }
          return { success: false, error: 'NOT_FOUND' };
        }

        if (status === 'completed') {
          const days =
            updated.plan_type === 'yearly_year'
              ? 365
              : updated.plan_type === 'single_subject'
              ? 90
              : 30;
          const startDate = new Date();
          const endDate = new Date(startDate.getTime() + days * 86400000);

          const { data: insertedSub, error: subErr } = await supabaseAdmin
            .from('subscriptions')
            .insert({
              user_id: updated.user_id,
              plan_type: updated.plan_type,
              subject_id: updated.subject_id || null,
              year_level: updated.year_level ?? null,
              status: 'active',
              start_date: startDate.toISOString(),
              end_date: endDate.toISOString(),
              price_paid: Number(updated.amount) || 0,
              payment_method: updated.method,
              payment_ref: updated.transfer_ref || updated.id,
            })
            .select('*')
            .single();

          if (subErr || !insertedSub) {
            console.error('Supabase reviewPayment subscription insert error:', subErr);
            return { success: false };
          }

          await supabaseAdmin
            .from('profiles')
            .update({ subscription_tier: 'pro' })
            .eq('id', updated.user_id);

          const sub: UserSubscription = {
            id: insertedSub.id,
            userId: insertedSub.user_id,
            userName: 'طالب',
            userEmail: '',
            planType: insertedSub.plan_type as SubscriptionPlanType,
            planTitleAr:
              insertedSub.plan_type === 'monthly_all'
                ? 'الباقة الشهرية الشاملة'
                : insertedSub.plan_type === 'yearly_year'
                ? 'باقة العام الدراسي'
                : 'اشتراك مادة واحدة',
            subjectId: insertedSub.subject_id || undefined,
            yearLevel: (insertedSub.year_level as YearLevel | null) ?? undefined,
            startDate: insertedSub.start_date,
            endDate: insertedSub.end_date,
            status: 'active',
            paymentMethod: insertedSub.payment_method,
            pricePaid: Number(insertedSub.price_paid) || 0,
            transactionRef: insertedSub.payment_ref || updated.id,
          };
          return { success: true, subscription: sub };
        }

        return { success: true };
      }

      const state = loadDatabase();
      const pay = state.payments.find((p) => p.id === paymentId);
      if (!pay) return { success: false, error: 'NOT_FOUND' };
      if (pay.status !== 'pending') {
        return { success: false, error: 'ALREADY_REVIEWED' };
      }

      pay.status = status;
      pay.reviewedAt = now;
      if (adminNote) pay.adminNote = adminNote;

      let sub: UserSubscription | undefined;

      if (status === 'completed') {
        const days = pay.planType === 'yearly_year' ? 365 : pay.planType === 'single_subject' ? 90 : 30;
        const startDate = new Date();
        const endDate = new Date(startDate.getTime() + days * 86400000);

        sub = {
          id: 'sub_' + Date.now().toString(36) + '_' + Math.random().toString(36).slice(2, 6),
          userId: pay.userId,
          userName: pay.userName,
          userEmail: pay.userEmail,
          planType: pay.planType,
          planTitleAr:
            pay.planType === 'monthly_all'
              ? 'الباقة الشهرية الشاملة'
              : pay.planType === 'yearly_year'
              ? 'باقة العام الدراسي'
              : 'اشتراك مادة واحدة',
          subjectId: pay.subjectId,
          yearLevel: pay.yearLevel,
          startDate: startDate.toISOString(),
          endDate: endDate.toISOString(),
          status: 'active',
          paymentMethod:
            pay.method === 'vodafone_cash'
              ? 'vodafone_cash'
              : pay.method === 'instapay'
              ? 'instapay'
              : 'fawry',
          pricePaid: pay.amount,
          transactionRef: pay.transferRef || pay.id,
        };
        state.subscriptions.unshift(sub);
      }

      saveDatabase(state);
      return { success: true, subscription: sub };
    },

    async createPaymobPendingOrder(data: {
      userId: string;
      userName: string;
      userEmail: string;
      planType: SubscriptionPlanType;
      subjectId?: string;
      yearLevel?: YearLevel;
      amountCents: number;
      method: 'paymob_card' | 'paymob_wallet';
      merchantOrderId: string;
      paymobOrderId?: string;
    }): Promise<ManualPaymentRequest> {
      if (!data.userId || SENTINEL_PAYMOB_USER_IDS.has(data.userId)) {
        throw new Error('INVALID_USER_ID');
      }
      const yearCheck = parseValidYearLevel(data.yearLevel);
      if (!yearCheck.valid) {
        throw new Error('INVALID_YEAR_LEVEL');
      }
      if (!isValidPlanType(data.planType)) {
        throw new Error('INVALID_PLAN_TYPE');
      }

      const now = new Date().toISOString();
      const amountEgp = Math.round(data.amountCents / 100);

      if (isSupabaseServerConfigured && supabaseAdmin && isUuid(data.userId)) {
        const { data: inserted, error } = await supabaseAdmin
          .from('payments')
          .insert({
            user_id: data.userId,
            plan_type: data.planType,
            subject_id: data.subjectId || null,
            year_level: yearCheck.yearLevel ?? null,
            amount: amountEgp,
            currency: 'EGP',
            method: data.method,
            status: 'pending',
            transfer_ref: data.merchantOrderId,
            paymob_order_id: data.paymobOrderId || null,
            created_at: now,
          })
          .select('*')
          .single();

        if (error || !inserted) {
          throw new Error(error?.message || 'FAILED_TO_CREATE_PENDING_ORDER');
        }

        return {
          id: inserted.id,
          userId: inserted.user_id,
          userName: data.userName,
          userEmail: data.userEmail,
          planType: inserted.plan_type as SubscriptionPlanType,
          subjectId: inserted.subject_id || undefined,
          yearLevel: (inserted.year_level as YearLevel | null) ?? undefined,
          amount: Number(inserted.amount),
          method: inserted.method as ManualPaymentRequest['method'],
          status: inserted.status as ManualPaymentRequest['status'],
          transferRef: inserted.transfer_ref || undefined,
          paymobOrderId: inserted.paymob_order_id || undefined,
          createdAt: inserted.created_at || now,
        };
      }

      const state = loadDatabase();
      const newPay: ManualPaymentRequest = {
        id: 'pay_' + Date.now().toString(36) + '_' + Math.random().toString(36).slice(2, 6),
        userId: data.userId,
        userName: data.userName,
        userEmail: data.userEmail,
        planType: data.planType,
        subjectId: data.subjectId,
        yearLevel: yearCheck.yearLevel,
        amount: amountEgp,
        method: data.method,
        status: 'pending',
        transferRef: data.merchantOrderId,
        paymobOrderId: data.paymobOrderId,
        createdAt: now,
      };
      state.payments.unshift(newPay);
      saveDatabase(state);
      return newPay;
    },

    async updatePaymobOrderId(paymentId: string, paymobOrderId: string): Promise<void> {
      if (isSupabaseServerConfigured && supabaseAdmin && isUuid(paymentId)) {
        await supabaseAdmin
          .from('payments')
          .update({ paymob_order_id: paymobOrderId })
          .eq('id', paymentId);
      }

      const state = loadDatabase();
      const localPay = state.payments.find((p) => p.id === paymentId);
      if (localPay) {
        localPay.paymobOrderId = paymobOrderId;
        saveDatabase(state);
      }
    },

    async findPaymobOrder(
      orderId?: string,
      merchantOrderId?: string
    ): Promise<{
      id: string;
      userId: string;
      userName: string;
      userEmail: string;
      planType: SubscriptionPlanType;
      subjectId?: string;
      yearLevel?: YearLevel;
      amountCents: number;
      method: ManualPaymentRequest['method'];
      status: ManualPaymentRequest['status'];
    } | null> {
      const cleanOrderId = orderId?.trim();
      const cleanMerchantOrderId = merchantOrderId?.trim();

      if (isSupabaseServerConfigured && supabaseAdmin && (cleanOrderId || cleanMerchantOrderId)) {
        try {
          let row: any = null;
          if (cleanOrderId) {
            const { data } = await supabaseAdmin
              .from('payments')
              .select('*')
              .eq('paymob_order_id', cleanOrderId)
              .order('created_at', { ascending: false })
              .limit(1)
              .maybeSingle();
            row = data;
          }
          if (!row && cleanMerchantOrderId) {
            const { data } = await supabaseAdmin
              .from('payments')
              .select('*')
              .eq('transfer_ref', cleanMerchantOrderId)
              .order('created_at', { ascending: false })
              .limit(1)
              .maybeSingle();
            row = data;
          }
          if (row && isValidPlanType(row.plan_type)) {
            const profile = await db.profiles.findById(row.user_id);
            return {
              id: row.id,
              userId: row.user_id,
              userName: profile?.name || 'طالب مفعل عبر Paymob',
              userEmail: profile?.email || '',
              planType: row.plan_type,
              subjectId: row.subject_id || undefined,
              yearLevel: (row.year_level as YearLevel | null) ?? undefined,
              amountCents: Math.round(Number(row.amount) * 100),
              method: row.method as ManualPaymentRequest['method'],
              status: row.status as ManualPaymentRequest['status'],
            };
          }
        } catch (err) {
          console.warn('Supabase findPaymobOrder lookup warning');
        }
      }

      const state = loadDatabase();
      const match = state.payments.find(
        (p) =>
          (cleanOrderId && p.paymobOrderId === cleanOrderId) ||
          (cleanMerchantOrderId && (p.transferRef === cleanMerchantOrderId || p.id === cleanMerchantOrderId))
      );
      if (!match || !isValidPlanType(match.planType)) return null;

      return {
        id: match.id,
        userId: match.userId,
        userName: match.userName,
        userEmail: match.userEmail,
        planType: match.planType,
        subjectId: match.subjectId,
        yearLevel: match.yearLevel,
        amountCents: Math.round(match.amount * 100),
        method: match.method,
        status: match.status,
      };
    },

    async handlePaymobSuccess(data: {
      orderId: string;
      transactionId: string;
      amountCents: number;
      userId: string;
      userEmail: string;
      userName: string;
      planType: SubscriptionPlanType;
      subjectId?: string;
      yearLevel?: YearLevel;
      method?: 'paymob_card' | 'paymob_wallet';
    }): Promise<UserSubscription> {
      const txId = String(data.transactionId || '').trim();
      const ordId = String(data.orderId || '').trim();
      if (!txId || !ordId) {
        throw new Error('INVALID_PAYMOB_IDENTIFIERS: transactionId and orderId are required');
      }
      if (!data.userId || SENTINEL_PAYMOB_USER_IDS.has(data.userId.trim())) {
        throw new Error('INVALID_USER_ID: Cannot attribute Paymob payment to missing or sentinel user');
      }
      if (!isValidPlanType(data.planType)) {
        throw new Error('INVALID_PLAN_TYPE');
      }
      const yearCheck = parseValidYearLevel(data.yearLevel);
      if (!yearCheck.valid) {
        throw new Error(yearCheck.error || 'INVALID_YEAR_LEVEL');
      }
      if (!Number.isFinite(data.amountCents) || data.amountCents <= 0) {
        throw new Error('INVALID_AMOUNT_CENTS');
      }

      const paymentRef = `PAYMOB:${txId}`;
      const days = data.planType === 'yearly_year' ? 365 : data.planType === 'single_subject' ? 90 : 30;
      const startDate = new Date();
      const endDate = new Date(startDate.getTime() + days * 86400000);
      const pricePaidEgp = Math.round(data.amountCents / 100);
      const planTitleAr =
        data.planType === 'monthly_all'
          ? 'الباقة الشهرية الشاملة'
          : data.planType === 'yearly_year'
          ? 'باقة العام الدراسي'
          : 'اشتراك مادة واحدة';

      // 1. Atomic PostgreSQL / Supabase persistence with DB-level UNIQUE enforcement
      if (isSupabaseServerConfigured && supabaseAdmin && isUuid(data.userId)) {
        const nowIso = startDate.toISOString();
        const mapSupabaseSub = (row: any): UserSubscription => ({
          id: row.id,
          userId: row.user_id,
          userName: data.userName,
          userEmail: data.userEmail,
          planType: row.plan_type as SubscriptionPlanType,
          planTitleAr,
          subjectId: row.subject_id || undefined,
          yearLevel: (row.year_level as YearLevel | null) ?? undefined,
          startDate: row.start_date || nowIso,
          endDate: row.end_date || endDate.toISOString(),
          status: row.status === 'cancelled' ? 'canceled' : (row.status as UserSubscription['status']),
          paymentMethod: 'card',
          pricePaid: Number(row.price_paid ?? pricePaidEgp),
          transactionRef: row.payment_ref || paymentRef,
        });

        const fetchExistingSupabaseSub = async (): Promise<UserSubscription | null> => {
          const { data: existingRow } = await supabaseAdmin
            .from('subscriptions')
            .select('*')
            .eq('payment_ref', paymentRef)
            .maybeSingle();
          return existingRow ? mapSupabaseSub(existingRow) : null;
        };

        // Try claiming an existing pending Paymob order atomically first
        const { data: pendingOrder } = await supabaseAdmin
          .from('payments')
          .select('id, paymob_transaction_id')
          .eq('paymob_order_id', ordId)
          .eq('user_id', data.userId)
          .order('created_at', { ascending: false })
          .limit(1)
          .maybeSingle();

        let paymentClaimed = false;
        if (pendingOrder && !pendingOrder.paymob_transaction_id) {
          const { data: claimedRow, error: claimErr } = await supabaseAdmin
            .from('payments')
            .update({
              status: 'completed',
              paymob_transaction_id: txId,
              amount: pricePaidEgp,
              admin_note: `Paymob Transaction #${txId} Order #${ordId}`,
              reviewed_at: nowIso,
            })
            .eq('id', pendingOrder.id)
            .is('paymob_transaction_id', null)
            .select('id')
            .maybeSingle();

          if (claimErr?.code === '23505') {
            const existing = await fetchExistingSupabaseSub();
            if (existing) return existing;
          } else if (claimErr) {
            throw new Error(claimErr.message);
          } else if (claimedRow) {
            paymentClaimed = true;
          }
        }

        if (!paymentClaimed) {
          const { error: payInsertErr } = await supabaseAdmin.from('payments').insert({
            user_id: data.userId,
            plan_type: data.planType,
            subject_id: data.subjectId || null,
            year_level: yearCheck.yearLevel ?? null,
            amount: pricePaidEgp,
            currency: 'EGP',
            method: data.method || 'paymob_card',
            status: 'completed',
            transfer_ref: txId,
            paymob_order_id: ordId,
            paymob_transaction_id: txId,
            admin_note: `Paymob Transaction #${txId} Order #${ordId}`,
            created_at: nowIso,
            reviewed_at: nowIso,
          });

          if (payInsertErr?.code === '23505') {
            const existing = await fetchExistingSupabaseSub();
            if (existing) return existing;
          } else if (payInsertErr) {
            throw new Error(payInsertErr.message);
          }
        }

        const { data: insertedSub, error: subInsertErr } = await supabaseAdmin
          .from('subscriptions')
          .insert({
            user_id: data.userId,
            plan_type: data.planType,
            subject_id: data.subjectId || null,
            year_level: yearCheck.yearLevel ?? null,
            status: 'active',
            start_date: nowIso,
            end_date: endDate.toISOString(),
            price_paid: pricePaidEgp,
            payment_method: 'card',
            payment_ref: paymentRef,
          })
          .select('*')
          .single();

        if (subInsertErr?.code === '23505') {
          const existing = await fetchExistingSupabaseSub();
          if (existing) return existing;
        }
        if (subInsertErr || !insertedSub) {
          throw new Error(subInsertErr?.message || 'FAILED_TO_CREATE_SUBSCRIPTION');
        }

        return mapSupabaseSub(insertedSub);
      }

      // 2. Local JSON DB Path (dev / test fallback) with strict idempotency
      const state = loadDatabase();

      const existingSub = state.subscriptions.find((s) => s.transactionRef === paymentRef);
      if (existingSub) {
        return existingSub;
      }

      const existingPayment = state.payments.find(
        (p) =>
          p.paymobTransactionId === txId ||
          (p.method.startsWith('paymob') && p.transferRef === txId)
      );
      if (existingPayment) {
        const linkedSub = state.subscriptions.find((s) => s.transactionRef === paymentRef);
        if (linkedSub) return linkedSub;
      }

      const sub: UserSubscription = {
        id: 'sub_' + Date.now().toString(36) + '_' + Math.random().toString(36).slice(2, 6),
        userId: data.userId,
        userName: data.userName,
        userEmail: data.userEmail,
        planType: data.planType,
        planTitleAr,
        subjectId: data.subjectId,
        yearLevel: yearCheck.yearLevel,
        startDate: startDate.toISOString(),
        endDate: endDate.toISOString(),
        status: 'active',
        paymentMethod: 'card',
        pricePaid: pricePaidEgp,
        transactionRef: paymentRef,
      };

      state.subscriptions.unshift(sub);

      const pendingLocal = state.payments.find(
        (p) => p.paymobOrderId === ordId && p.userId === data.userId && p.status === 'pending'
      );
      if (pendingLocal) {
        pendingLocal.status = 'completed';
        pendingLocal.paymobTransactionId = txId;
        pendingLocal.transferRef = txId;
        pendingLocal.amount = pricePaidEgp;
        pendingLocal.adminNote = `Paymob Transaction #${txId} Order #${ordId}`;
        pendingLocal.reviewedAt = startDate.toISOString();
      } else {
        state.payments.unshift({
          id: 'pay_' + Date.now().toString(36) + '_' + Math.random().toString(36).slice(2, 6),
          userId: data.userId,
          userName: data.userName,
          userEmail: data.userEmail,
          planType: data.planType,
          subjectId: data.subjectId,
          yearLevel: yearCheck.yearLevel,
          amount: pricePaidEgp,
          method: data.method || 'paymob_card',
          status: 'completed',
          transferRef: txId,
          paymobOrderId: ordId,
          paymobTransactionId: txId,
          adminNote: `Paymob Transaction #${txId} Order #${ordId}`,
          createdAt: startDate.toISOString(),
          reviewedAt: startDate.toISOString(),
        });
      }

      saveDatabase(state);
      return sub;
    },

    async handlePaymobRefundOrVoid(data: {
      transactionId: string;
      parentTransactionId?: string;
      orderId?: string;
      amountCents?: number;
      isRefunded: boolean;
      isVoided: boolean;
    }): Promise<{ found: boolean; revokedCount: number; alreadyRevoked: boolean }> {
      const txId = String(data.transactionId || '').trim();
      const parentTxId = data.parentTransactionId ? String(data.parentTransactionId).trim() : '';
      const ordId = data.orderId ? String(data.orderId).trim() : '';
      const targetPaymentStatus: 'refunded' | 'voided' = data.isRefunded ? 'refunded' : 'voided';
      const nowIso = new Date().toISOString();

      const candidateTxIds = Array.from(new Set([txId, parentTxId].filter(Boolean)));
      const candidateRefs = new Set(candidateTxIds.map((id) => `PAYMOB:${id}`));

      if (isSupabaseServerConfigured && supabaseAdmin) {
        let matchedPayments: any[] = [];

        if (candidateTxIds.length > 0) {
          const { data: byTx } = await supabaseAdmin
            .from('payments')
            .select('id, paymob_transaction_id, paymob_order_id, status, admin_note')
            .in('paymob_transaction_id', candidateTxIds);
          if (byTx) matchedPayments.push(...byTx);
        }

        if (ordId) {
          const { data: byOrder } = await supabaseAdmin
            .from('payments')
            .select('id, paymob_transaction_id, paymob_order_id, status, admin_note')
            .eq('paymob_order_id', ordId);
          if (byOrder) {
            for (const p of byOrder) {
              if (!matchedPayments.some((existing) => existing.id === p.id)) {
                matchedPayments.push(p);
              }
            }
          }
        }

        for (const p of matchedPayments) {
          if (p.paymob_transaction_id) {
            candidateRefs.add(`PAYMOB:${p.paymob_transaction_id}`);
          }
        }

        const refsArray = Array.from(candidateRefs);
        let matchedSubs: any[] = [];
        if (refsArray.length > 0) {
          const { data: subs } = await supabaseAdmin
            .from('subscriptions')
            .select('id, status')
            .in('payment_ref', refsArray);
          if (subs) matchedSubs = subs;
        }

        const activeSubIds = matchedSubs.filter((s) => s.status === 'active').map((s) => s.id);
        if (activeSubIds.length > 0) {
          await supabaseAdmin
            .from('subscriptions')
            .update({ status: 'cancelled' })
            .in('id', activeSubIds);
        }

        for (const p of matchedPayments) {
          if (p.status !== targetPaymentStatus) {
            const noteSuffix = ` | Paymob ${targetPaymentStatus.toUpperCase()} (${txId}) at ${nowIso}`;
            await supabaseAdmin
              .from('payments')
              .update({
                status: targetPaymentStatus,
                reviewed_at: nowIso,
                admin_note: `${p.admin_note || ''}${noteSuffix}`.trim(),
              })
              .eq('id', p.id);
          }
        }

        const found = matchedPayments.length > 0 || matchedSubs.length > 0;
        const alreadyRevoked =
          found &&
          activeSubIds.length === 0 &&
          matchedPayments.every((p) => p.status === targetPaymentStatus);

        return {
          found,
          revokedCount: activeSubIds.length,
          alreadyRevoked,
        };
      }

      // Local JSON DB path
      const state = loadDatabase();
      const matchedPayments = state.payments.filter(
        (p) =>
          (p.paymobTransactionId && candidateTxIds.includes(p.paymobTransactionId)) ||
          (p.transferRef && candidateTxIds.includes(p.transferRef)) ||
          (ordId && p.paymobOrderId === ordId)
      );

      for (const p of matchedPayments) {
        if (p.paymobTransactionId) candidateRefs.add(`PAYMOB:${p.paymobTransactionId}`);
        if (p.transferRef && p.method.startsWith('paymob')) candidateRefs.add(`PAYMOB:${p.transferRef}`);
      }

      const matchedSubs = state.subscriptions.filter(
        (s) => s.transactionRef && candidateRefs.has(s.transactionRef)
      );

      let revokedCount = 0;
      for (const sub of matchedSubs) {
        if (sub.status === 'active') {
          sub.status = 'canceled';
          revokedCount++;
        }
      }

      let updatedAnyPayment = false;
      for (const p of matchedPayments) {
        if (p.status !== targetPaymentStatus) {
          p.status = targetPaymentStatus;
          p.reviewedAt = nowIso;
          p.adminNote = `${p.adminNote || ''} | Paymob ${targetPaymentStatus.toUpperCase()} (${txId}) at ${nowIso}`.trim();
          updatedAnyPayment = true;
        }
      }

      if (revokedCount > 0 || updatedAnyPayment) {
        saveDatabase(state);
      }

      const found = matchedPayments.length > 0 || matchedSubs.length > 0;
      const alreadyRevoked =
        found &&
        revokedCount === 0 &&
        matchedPayments.every((p) => p.status === targetPaymentStatus);

      return {
        found,
        revokedCount,
        alreadyRevoked,
      };
    },

    async recordUnmatchedPaymobEvent(data: {
      transactionId: string;
      orderId?: string;
      amountCents: number;
      currency: string;
      planType?: string;
      reason: string;
    }): Promise<UnmatchedPaymentRecord> {
      const nowIso = new Date().toISOString();
      const txId = String(data.transactionId || '').trim() || `missing_tx_${Date.now()}`;

      if (isSupabaseServerConfigured && supabaseAdmin) {
        try {
          const { data: row } = await supabaseAdmin
            .from('unmatched_payments')
            .upsert(
              {
                provider: 'paymob',
                transaction_id: txId,
                order_id: data.orderId || null,
                amount_cents: Math.max(0, Math.round(data.amountCents || 0)),
                currency: data.currency || 'EGP',
                plan_type: data.planType || null,
                reason: data.reason,
                status: 'pending_review',
                created_at: nowIso,
              },
              { onConflict: 'provider,transaction_id', ignoreDuplicates: true }
            )
            .select('*')
            .maybeSingle();

          if (row) {
            return {
              id: row.id,
              provider: 'paymob',
              transactionId: row.transaction_id,
              orderId: row.order_id || undefined,
              amountCents: row.amount_cents,
              currency: row.currency,
              planType: row.plan_type || undefined,
              reason: row.reason,
              status: row.status,
              createdAt: row.created_at,
            };
          }
        } catch {
          // Fall through to local audit store if Supabase unmatched_payments is unavailable
        }
      }

      const state = loadDatabase();
      if (!state.unmatchedPayments) state.unmatchedPayments = [];
      const existing = state.unmatchedPayments.find((u) => u.transactionId === txId);
      if (existing) return existing;

      const record: UnmatchedPaymentRecord = {
        id: 'unmatched_' + Date.now().toString(36) + '_' + Math.random().toString(36).slice(2, 6),
        provider: 'paymob',
        transactionId: txId,
        orderId: data.orderId || undefined,
        amountCents: Math.max(0, Math.round(data.amountCents || 0)),
        currency: data.currency || 'EGP',
        planType: data.planType || undefined,
        reason: data.reason,
        status: 'pending_review',
        createdAt: nowIso,
      };
      state.unmatchedPayments.unshift(record);
      saveDatabase(state);
      return record;
    },
  },

  // -----------------------------------------------------------
  // Site Settings
  // -----------------------------------------------------------
  siteSettings: {
    async get(): Promise<SiteSettings> {
      const state = loadDatabase();
      return state.siteSettings;
    },
    async update(updates: Partial<SiteSettings>): Promise<SiteSettings> {
      const state = loadDatabase();
      state.siteSettings = {
        ...state.siteSettings,
        ...updates,
      };
      saveDatabase(state);
      return state.siteSettings;
    },
  },

  // -----------------------------------------------------------
  // Video Lectures (Clinical & Academic with Access Control)
  // -----------------------------------------------------------
  videos: {
    async getAll(options?: {
      subjectId?: string;
      chapterId?: string;
      publishedOnly?: boolean;
    }): Promise<Video[]> {
      if (isSupabaseServerConfigured && supabaseAdmin) {
        try {
          let query = supabaseAdmin.from('videos').select('*');
          if (options?.publishedOnly) {
            query = query.eq('is_published', true);
          }
          if (options?.subjectId) {
            query = query.eq('subject_id', options.subjectId);
          }
          if (options?.chapterId) {
            query = query.eq('chapter_id', options.chapterId);
          }
          const { data, error } = await query.order('display_order', { ascending: true });
          if (!error && Array.isArray(data)) {
            return data.map((row: any) => ({
              id: row.id,
              subjectId: row.subject_id,
              chapterId: row.chapter_id || undefined,
              titleAr: row.title_ar,
              titleEn: row.title_en,
              descriptionAr: row.description_ar || undefined,
              descriptionEn: row.description_en || undefined,
              provider: row.provider,
              providerVideoId: row.provider_video_id,
              thumbnailUrl: row.thumbnail_url || undefined,
              transcriptAr: row.transcript_ar || undefined,
              transcriptEn: row.transcript_en || undefined,
              durationSeconds: row.duration_seconds || 0,
              displayOrder: row.display_order || 0,
              isFreePreview: Boolean(row.is_free_preview),
              isPublished: Boolean(row.is_published),
              isPlaceholder: Boolean(row.is_placeholder),
              linkedQuestionIds: Array.isArray(row.linked_question_ids) ? row.linked_question_ids : [],
              lectureNotes: row.lecture_notes || undefined,
              timestamps: Array.isArray(row.timestamps) ? row.timestamps : [],
              attachments: Array.isArray(row.attachments) ? row.attachments : [],
              quickQuestions: Array.isArray(row.quick_questions) ? row.quick_questions : [],
              createdAt: row.created_at,
              updatedAt: row.updated_at,
            }));
          }
        } catch (e) {
          console.warn('Supabase videos.getAll fallback:', e);
        }
      }

      const state = loadDatabase();
      let list = state.videos || [];

      if (options?.publishedOnly) {
        list = list.filter((v) => v.isPublished);
      }
      if (options?.subjectId) {
        list = list.filter((v) => v.subjectId === options.subjectId);
      }
      if (options?.chapterId) {
        list = list.filter((v) => v.chapterId === options.chapterId);
      }

      return list.sort((a, b) => (a.displayOrder || 0) - (b.displayOrder || 0));
    },

    async findById(id: string): Promise<Video | null> {
      if (isSupabaseServerConfigured && supabaseAdmin) {
        try {
          const { data, error } = await supabaseAdmin
            .from('videos')
            .select('*')
            .eq('id', id)
            .maybeSingle();

          if (!error && data) {
            return {
              id: data.id,
              subjectId: data.subject_id,
              chapterId: data.chapter_id || undefined,
              titleAr: data.title_ar,
              titleEn: data.title_en,
              descriptionAr: data.description_ar || undefined,
              descriptionEn: data.description_en || undefined,
              provider: data.provider,
              providerVideoId: data.provider_video_id,
              thumbnailUrl: data.thumbnail_url || undefined,
              transcriptAr: data.transcript_ar || undefined,
              transcriptEn: data.transcript_en || undefined,
              durationSeconds: data.duration_seconds || 0,
              displayOrder: data.display_order || 0,
              isFreePreview: Boolean(data.is_free_preview),
              isPublished: Boolean(data.is_published),
              isPlaceholder: Boolean(data.is_placeholder),
              showVideo: Boolean(data.show_video ?? false),
              linkedQuestionIds: Array.isArray(data.linked_question_ids) ? data.linked_question_ids : [],
              lectureNotes: data.lecture_notes || undefined,
              timestamps: Array.isArray(data.timestamps) ? data.timestamps : [],
              attachments: Array.isArray(data.attachments) ? data.attachments : [],
              quickQuestions: Array.isArray(data.quick_questions) ? data.quick_questions : [],
              createdAt: data.created_at,
              updatedAt: data.updated_at,
            };
          }
        } catch (e) {
          console.warn('Supabase videos.findById fallback:', e);
        }
      }

      const state = loadDatabase();
      const video = (state.videos || []).find((v) => v.id === id) || null;
      return video;
    },

    async create(data: Omit<Video, 'id' | 'createdAt'> & { id?: string }): Promise<Video> {
      const state = loadDatabase();
      if (!state.videos) state.videos = [];
      (state as any).videosInitialized = true;

      const newVideo: Video = {
        ...data,
        id: data.id || `vid_${Date.now()}_${Math.random().toString(36).slice(2, 6)}`,
        createdAt: new Date().toISOString(),
      };

      state.videos.push(newVideo);
      saveDatabase(state);

      if (isSupabaseServerConfigured && supabaseAdmin) {
        try {
          await supabaseAdmin.from('videos').upsert({
            id: newVideo.id,
            subject_id: newVideo.subjectId,
            chapter_id: newVideo.chapterId || null,
            title_ar: newVideo.titleAr,
            title_en: newVideo.titleEn,
            description_ar: newVideo.descriptionAr || null,
            description_en: newVideo.descriptionEn || null,
            provider: newVideo.provider,
            provider_video_id: newVideo.providerVideoId,
            thumbnail_url: newVideo.thumbnailUrl || null,
            duration_seconds: newVideo.durationSeconds || 0,
            display_order: newVideo.displayOrder || 0,
            is_free_preview: Boolean(newVideo.isFreePreview),
            is_published: Boolean(newVideo.isPublished),
            is_placeholder: Boolean(newVideo.isPlaceholder),
            show_video: Boolean(newVideo.showVideo ?? false),
            linked_question_ids: newVideo.linkedQuestionIds || [],
            lecture_notes: newVideo.lectureNotes || null,
            timestamps: newVideo.timestamps || [],
            attachments: newVideo.attachments || [],
            quick_questions: newVideo.quickQuestions || [],
            created_at: newVideo.createdAt,
            updated_at: newVideo.createdAt,
          });
        } catch (err) {
          console.warn('Supabase videos.create sync warning:', err);
        }
      }

      return newVideo;
    },

    async update(id: string, updates: Partial<Video>): Promise<Video | null> {
      const state = loadDatabase();
      if (!state.videos) state.videos = [];
      (state as any).videosInitialized = true;

      const idx = state.videos.findIndex((v) => v.id === id);
      const existing = idx !== -1 ? state.videos[idx] : null;

      const updated: Video = {
        ...(existing || {
          id,
          subjectId: 'general',
          titleAr: '',
          titleEn: '',
          provider: 'interactive',
          providerVideoId: '',
          durationSeconds: 0,
          displayOrder: 0,
          isFreePreview: false,
          isPublished: true,
          createdAt: new Date().toISOString(),
        }),
        ...updates,
        id, // immutable
        updatedAt: new Date().toISOString(),
      };

      if (idx !== -1) {
        state.videos[idx] = updated;
      } else {
        state.videos.push(updated);
      }
      saveDatabase(state);

      if (isSupabaseServerConfigured && supabaseAdmin) {
        try {
          const row: any = {
            id,
            updated_at: updated.updatedAt,
          };
          if (updates.subjectId !== undefined) row.subject_id = updates.subjectId;
          if (updates.chapterId !== undefined) row.chapter_id = updates.chapterId || null;
          if (updates.titleAr !== undefined) row.title_ar = updates.titleAr;
          if (updates.titleEn !== undefined) row.title_en = updates.titleEn;
          if (updates.descriptionAr !== undefined) row.description_ar = updates.descriptionAr || null;
          if (updates.descriptionEn !== undefined) row.description_en = updates.descriptionEn || null;
          if (updates.provider !== undefined) row.provider = updates.provider;
          if (updates.providerVideoId !== undefined) row.provider_video_id = updates.providerVideoId;
          if (updates.thumbnailUrl !== undefined) row.thumbnail_url = updates.thumbnailUrl || null;
          if (updates.durationSeconds !== undefined) row.duration_seconds = updates.durationSeconds;
          if (updates.displayOrder !== undefined) row.display_order = updates.displayOrder;
          if (updates.isFreePreview !== undefined) row.is_free_preview = updates.isFreePreview;
          if (updates.isPublished !== undefined) row.is_published = updates.isPublished;
          if (updates.isPlaceholder !== undefined) row.is_placeholder = updates.isPlaceholder;
          if (updates.showVideo !== undefined) row.show_video = Boolean(updates.showVideo);
          if (updates.linkedQuestionIds !== undefined) row.linked_question_ids = updates.linkedQuestionIds;
          if (updates.lectureNotes !== undefined) row.lecture_notes = updates.lectureNotes || null;
          if (updates.timestamps !== undefined) row.timestamps = updates.timestamps;
          if (updates.attachments !== undefined) row.attachments = updates.attachments;
          if (updates.quickQuestions !== undefined) row.quick_questions = updates.quickQuestions;

          await supabaseAdmin.from('videos').update(row).eq('id', id);
        } catch (err) {
          console.warn('Supabase videos.update sync warning:', err);
        }
      }

      return updated;
    },

    async delete(id: string): Promise<boolean> {
      const state = loadDatabase();
      (state as any).videosInitialized = true;
      if (!state.videos) state.videos = [];

      state.videos = state.videos.filter((v) => v.id !== id);
      saveDatabase(state);

      if (isSupabaseServerConfigured && supabaseAdmin) {
        try {
          await supabaseAdmin.from('videos').delete().eq('id', id);
        } catch (err) {
          console.warn('Supabase videos.delete sync warning:', err);
        }
      }
      return true;
    },

    async clearAll(): Promise<boolean> {
      const state = loadDatabase();
      state.videos = [];
      (state as any).videosInitialized = true;
      saveDatabase(state);

      if (isSupabaseServerConfigured && supabaseAdmin) {
        try {
          await supabaseAdmin.from('videos').delete().neq('id', '___none___');
        } catch (err) {
          console.warn('Supabase videos.clearAll sync warning:', err);
        }
      }
      return true;
    },

    async resetDefaults(): Promise<boolean> {
      const state = loadDatabase();
      state.videos = [...placeholderVideos];
      (state as any).videosInitialized = true;
      saveDatabase(state);

      if (isSupabaseServerConfigured && supabaseAdmin) {
        try {
          await supabaseAdmin.from('videos').delete().neq('id', '___none___');
          const rows = placeholderVideos.map((v) => ({
            id: v.id,
            subject_id: v.subjectId,
            chapter_id: v.chapterId || null,
            title_ar: v.titleAr,
            title_en: v.titleEn,
            description_ar: v.descriptionAr || null,
            description_en: v.descriptionEn || null,
            provider: v.provider,
            provider_video_id: v.providerVideoId,
            thumbnail_url: v.thumbnailUrl || null,
            duration_seconds: v.durationSeconds || 0,
            display_order: v.displayOrder || 0,
            is_free_preview: Boolean(v.isFreePreview),
            is_published: Boolean(v.isPublished),
            is_placeholder: Boolean(v.isPlaceholder),
            linked_question_ids: v.linkedQuestionIds || [],
            lecture_notes: v.lectureNotes || null,
            timestamps: v.timestamps || [],
            attachments: v.attachments || [],
            quick_questions: v.quickQuestions || [],
            created_at: v.createdAt || new Date().toISOString(),
            updated_at: new Date().toISOString(),
          }));
          await supabaseAdmin.from('videos').upsert(rows);
        } catch (err) {
          console.warn('Supabase videos.resetDefaults sync warning:', err);
        }
      }
      return true;
    },
  },

  // -----------------------------------------------------------
  // Video Progress (Per-student watch time, position & 90% completion)
  // -----------------------------------------------------------
  videoProgress: {
    async get(userId: string, videoId: string): Promise<VideoProgress | null> {
      const state = loadDatabase();
      const item = (state.videoProgress || []).find(
        (p) => p.userId === userId && p.videoId === videoId
      );
      return item || null;
    },

    async getAllByUser(userId: string): Promise<VideoProgress[]> {
      const state = loadDatabase();
      return (state.videoProgress || []).filter((p) => p.userId === userId);
    },

    async save(
      userId: string,
      videoId: string,
      positionSeconds: number,
      completed?: boolean,
      watchDeltaSeconds?: number
    ): Promise<VideoProgress> {
      const state = loadDatabase();
      if (!state.videoProgress) state.videoProgress = [];

      // Check duration from video if available to auto-complete at 90%
      const video = (state.videos || []).find((v) => v.id === videoId);
      const isNinetyPercent = video && video.durationSeconds > 0 && positionSeconds >= video.durationSeconds * 0.9;
      const isCompleted = Boolean(completed || isNinetyPercent);

      const existingIdx = state.videoProgress.findIndex(
        (p) => p.userId === userId && p.videoId === videoId
      );

      const now = new Date().toISOString();

      if (existingIdx !== -1) {
        const prev = state.videoProgress[existingIdx];
        const record: VideoProgress = {
          ...prev,
          lastPositionSeconds: Math.floor(positionSeconds),
          completed: prev.completed || isCompleted,
          completedAt: prev.completed
            ? prev.completedAt
            : isCompleted
            ? now
            : undefined,
          totalWatchSeconds: (prev.totalWatchSeconds || 0) + Math.max(0, watchDeltaSeconds || 0),
          updatedAt: now,
        };
        state.videoProgress[existingIdx] = record;
        saveDatabase(state);
        return record;
      } else {
        const record: VideoProgress = {
          id: `vprog_${Date.now()}_${Math.random().toString(36).slice(2, 6)}`,
          userId,
          videoId,
          lastPositionSeconds: Math.floor(positionSeconds),
          completed: isCompleted,
          completedAt: isCompleted ? now : undefined,
          totalWatchSeconds: Math.max(0, watchDeltaSeconds || 0),
          updatedAt: now,
        };
        state.videoProgress.push(record);
        saveDatabase(state);
        return record;
      }
    },
  },
};
