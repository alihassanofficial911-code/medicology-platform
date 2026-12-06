// ============================================
// Medicology — Type Definitions
// ============================================

export type QuestionType = 'mcq' | 'true-false' | 'image-based' | 'clinical';
export type Difficulty = 'easy' | 'medium' | 'hard';
export type QuizMode = 'practice' | 'exam';
/**
 * Egyptian 5+2 Medical Education System:
 * - 1..5: Academic Study Years (الفرقة الأولى ← الفرقة الخامسة)
 * - 6: 2-Year Clinical Internship & EMLE Track (الامتياز والامتحان القومي EMLE — نظام 5+2),
 *   retained as integer 6 in PostgreSQL for 100% backward compatibility with existing profiles & subscriptions.
 */
export type AcademicStudyYear = 1 | 2 | 3 | 4 | 5;
export type YearLevel = 1 | 2 | 3 | 4 | 5 | 6;
export type YearLevelInput = YearLevel | 'internship';
export type FacultyType = 'medicine' | 'applied_health_lotus';
export type LotusDepartmentId =
  | 'lab_tech'
  | 'radiology_tech'
  | 'dental_prosthetics'
  | 'biomedical_equip';
export type LotusYearLevel = 1 | 2 | 3 | 4;
export type VerificationStatus = 'unverified' | 'pending' | 'verified' | 'rejected';

export interface Question {
  id: string;
  subjectId: string;
  chapterId: string;
  type: QuestionType;
  text: string;
  options: string[];
  correctAnswer: number; // index in options array
  explanation?: string; // Optional/withheld prior to answer submission
  difficulty: Difficulty;
  reference?: string;
  imageUrl?: string;
  university?: string;
  year?: number;
  tags?: string[];
  source?: string;
  reviewedBy?: string;
  reviewedAt?: string;
  reviewStatus?: 'unreviewed' | 'in_review' | 'approved' | 'pending';
  reviewerTitle?: string;
  allowPublicReviewerName?: boolean;
  totalAttempts?: number;
  correctAttempts?: number;
  calibratedDifficulty?: Difficulty;
  difficultySource?: 'heuristic' | 'calibrated';
  mnemonic?: string;
  question_en?: string;
  options_en?: string[];
  explanation_en?: string;
  educational_objective_en?: string;
  question_ar?: string;
  options_ar?: string[];
  explanation_ar?: string;
  educational_objective_ar?: string;
  textEn?: string;
  optionsEn?: string[];
  explanationEn?: string;
  textAr?: string;
  optionsAr?: string[];
  explanationAr?: string;
  educationalObjective?: string;
  educationalObjectiveEn?: string;
  educationalObjectiveAr?: string;
}

export interface Chapter {
  id: string;
  nameAr: string;
  nameEn: string;
  subjectId: string;
  order: number;
  attachments?: VideoAttachment[];
  questionCount?: number;
}

export interface Subject {
  id: string;
  nameAr: string;
  nameEn: string;
  yearLevel: YearLevel;
  facultyType?: FacultyType;
  departmentId?: LotusDepartmentId | 'shared';
  icon: string;
  color: string;
  description: string;
  descriptionEn?: string;
  chapters: Chapter[];
  attachments?: VideoAttachment[];
  questionCount?: number;
  attachmentsCount?: number;
}

export interface YearInfo {
  level: YearLevel;
  nameAr: string;
  nameEn: string;
  shortNameAr?: string;
  shortNameEn?: string;
  isInternship?: boolean;
  subjects: string[]; // subject IDs
}

export interface DeviceSession {
  deviceId: string;
  deviceName: string;
  browser?: string;
  os?: string;
  lastActive: string;
  isCurrent?: boolean;
  hardwareFingerprint?: string;
  osFamily?: string;
}

export interface DeviceSwitchLog {
  id: string;
  userId: string;
  oldDeviceId: string;
  oldDeviceName: string;
  newDeviceId: string;
  newDeviceName: string;
  ipAddress?: string;
  createdAt: string;
  reason?: string;
  isSameHardwareUpdate?: boolean;
}

export interface DeviceResetAudit {
  id: string;
  userId: string;
  adminId: string;
  reason: string;
  createdAt: string;
}

export interface UserProfile {
  id: string;
  name: string;
  email: string;
  role?: 'student' | 'admin';
  facultyType?: FacultyType;
  departmentId?: LotusDepartmentId;
  yearLevel: YearLevel;
  university: string;
  studentIdNumber?: string;
  studentIdCardPath?: string;
  verificationStatus?: VerificationStatus;
  verificationRejectionReason?: string;
  verifiedAt?: string;
  verifiedBy?: string;
  avatar?: string;
  createdAt: string;
  lastLoginDate: string;
  streak: number;
  subscriptions?: UserSubscription[];
  isAdmin?: boolean;
  activeDevices?: DeviceSession[];
  mustChangePassword?: boolean;
  emailVerified?: boolean;
  deviceSwitchesCount?: number;
  deviceSwitchesLastReset?: string;
  isSuspended?: boolean;
  suspensionReason?: string;
  suspendedAt?: string;
  dailyAnswerCount?: number;
  dailyAnswerDate?: string;
  apiRequestsCount?: number;
  phone?: string;
  studyGoal?: string;
  targetExamDate?: string;
  targetExamName?: string;
  onboardingCompleted?: boolean;
}

export interface StudentTestimonial {
  id: string;
  name: string;
  nameEn?: string;
  university: string;
  universityEn?: string;
  yearLevel: YearLevel;
  avatar?: string;
  rating: number; // 1 - 5
  quoteAr: string;
  quoteEn: string;
  scoreHighlight?: string; // e.g. "امتياز في الباطنة - 94%"
  scoreHighlightEn?: string; // e.g. "Honors in Medicine - 94%"
  isApproved: boolean;
  isGenerated?: boolean;
  createdAt: string;
}

export interface QuestionReport {
  id: string;
  questionId: string;
  subjectId: string;
  userEmail: string;
  userName: string;
  reason: 'incorrect_answer' | 'scientific_typo' | 'outdated_reference' | 'missing_explanation' | 'other';
  details: string;
  status: 'pending' | 'reviewed' | 'resolved';
  createdAt: string;
  resolvedAt?: string;
  adminNote?: string;
}

export interface QuestionNote {
  questionId: string;
  note: string;
  updatedAt: string;
}

export interface SpacedRepetitionItem {
  questionId: string;
  subjectId: string;
  box: number; // 1 (immediate/daily), 2 (3-day), 3 (7-day), 4 (mastered/14-day)
  lastReviewedAt: string;
  nextReviewAt: string;
  consecutiveCorrect: number;
}

export interface QuizSession {
  id: string;
  mode: QuizMode;
  subjectId: string;
  subjectNameAr: string;
  chapterIds: string[];
  questionIds: string[];
  answers: (number | null)[];
  flagged: boolean[];
  startTime: string;
  endTime?: string;
  timeLimit?: number; // in minutes
  difficulty?: Difficulty;
  completed: boolean;
}

export interface QuizResult {
  sessionId: string;
  totalQuestions: number;
  correctAnswers: number;
  wrongAnswers: number;
  unanswered: number;
  score: number; // percentage
  timeTaken: number; // in seconds
  questionResults: QuestionResult[];
}

export interface QuestionResult {
  questionId: string;
  userAnswer: number | null;
  correctAnswer: number;
  isCorrect: boolean;
  isFlagged: boolean;
}

export interface SubjectProgress {
  subjectId: string;
  totalAnswered: number;
  correctAnswers: number;
  totalQuestions: number;
  lastActivity: string;
}

export interface UserStats {
  totalQuestionsSolved: number;
  totalCorrect: number;
  totalWrong: number;
  streak: number;
  longestStreak: number;
  subjectProgress: SubjectProgress[];
  dailyActivity: DailyActivity[];
  favorites: string[];
  mistakes: string[];
}

export interface DailyActivity {
  date: string;
  questionsSolved: number;
  correctAnswers: number;
}

export interface ErrorReport {
  id: string;
  questionId: string;
  userId: string;
  description: string;
  status: 'pending' | 'reviewed' | 'resolved';
  createdAt: string;
}

export interface University {
  id: string;
  nameAr: string;
  nameEn: string;
}

// Admin types
export interface AdminStats {
  totalUsers: number;
  totalQuestions: number;
  totalSessions: number;
  pendingReports: number;
  activeUsersToday: number;
}

// ============================================
// نظام الاشتراكات والخطط (Subscription System)
// ============================================

export type SubscriptionPlanType = 'monthly_all' | 'yearly_year' | 'single_subject';

export interface SubscriptionPlan {
  id: string; // 'monthly_all' | 'yearly_year' | 'single_subject'
  type: SubscriptionPlanType;
  titleAr: string;
  titleEn: string;
  badgeAr?: string;
  descriptionAr: string;
  descriptionEn: string;
  price: number; // in EGP
  originalPrice?: number; // for showing discount
  periodDays: number; // 30, 365, etc.
  featuresAr: string[];
  featuresEn: string[];
  isPopular?: boolean;
  isActive: boolean;
}

export interface UserSubscription {
  id: string;
  userId: string;
  userName: string;
  userEmail: string;
  planType: SubscriptionPlanType;
  planTitleAr: string;
  subjectId?: string; // If single_subject (e.g. 'anatomy')
  subjectNameAr?: string;
  yearLevel?: YearLevel; // If yearly_year (e.g. 1)
  startDate: string; // ISO
  endDate: string; // ISO
  status: 'active' | 'expired' | 'canceled';
  paymentMethod: 'vodafone_cash' | 'instapay' | 'fawry' | 'card' | 'admin_grant' | 'code';
  transactionRef?: string;
  pricePaid: number;
  createdAt?: string;
}

export interface ActivationCode {
  code: string; // e.g., 'MED2026', 'KASR100'
  planType: SubscriptionPlanType;
  subjectId?: string;
  yearLevel?: YearLevel;
  discountPercent: number; // 100 = completely free
  durationDays: number; // e.g. 30
  maxUses: number;
  usedCount: number;
  expiresAt?: string;
  isActive: boolean;
  description?: string;
}

export interface PaymentSettings {
  vodafoneCashNumber: string;
  instaPayAddress: string;
  fawryServiceNumber: string;
  supportWhatsApp: string;
  bankAccount?: string;
  transferInstructionsAr: string;
}

export interface SubjectPriceConfig {
  subjectId: string;
  customPrice?: number;
  freeTrialQuestionsCount: number; // default 5
}

export interface ManualPaymentRequest {
  id: string;
  userId: string;
  userName: string;
  userEmail: string;
  planType: SubscriptionPlanType;
  subjectId?: string;
  yearLevel?: YearLevel;
  amount: number;
  method: 'vodafone_cash' | 'instapay' | 'fawry' | 'paymob_card' | 'paymob_wallet';
  senderNumber?: string;
  transferRef?: string;
  paymobOrderId?: string;
  paymobTransactionId?: string;
  proofImageUrl?: string;
  status: 'pending' | 'completed' | 'rejected' | 'refunded' | 'voided';
  adminNote?: string;
  createdAt: string;
  reviewedAt?: string;
}

export interface UnmatchedPaymentRecord {
  id: string;
  provider: 'paymob';
  transactionId: string;
  orderId?: string;
  amountCents: number;
  currency: string;
  planType?: string;
  reason: string;
  status: 'pending_review' | 'resolved' | 'ignored';
  createdAt: string;
}

export interface RefundRequest {
  id: string;
  userId: string;
  userName: string;
  userEmail: string;
  subscriptionId: string;
  planType: SubscriptionPlanType;
  pricePaid: number;
  questionsAnsweredCount: number;
  reason: string;
  status: 'pending' | 'approved' | 'rejected';
  adminNote?: string;
  createdAt: string;
  resolvedAt?: string;
}

export interface SiteSettings {
  academicClaimsVisible: boolean;
  sourcesSectionVisible: boolean;
  freeTrialQuestionsPerSubject: number;
  dailyAnswerLimitSubscribed: number;
  dailyAnswerLimitTrial: number;
  maxDeviceSwitchesPerMonth: number;
  refundMaxQuestionsThreshold: number;
  maintenanceMode?: boolean;
  questionVisibilityMode?: 'approved_only' | 'show_all_with_badge';
  showVideosSection?: boolean;
}

// ============================================
// نظام محاضرات الفيديو التفاعلية (Video System)
// ============================================

export type VideoProvider = 'youtube' | 'bunny' | 'cloudflare' | 'interactive' | 'file' | 'url' | 'html5';

export interface VideoTimestamp {
  time: string;
  seconds: number;
  title: string;
  titleEn?: string;
  bullets?: string[];
  bulletsEn?: string[];
  examPearl?: string;
  examPearlEn?: string;
}

export interface VideoAttachment {
  id: string;
  title: string;
  titleEn?: string;
  type: 'pdf' | 'flowchart' | 'slides' | 'cheatsheet' | 'image' | 'document' | string;
  size?: string;
  description?: string;
  descriptionEn?: string;
  downloadUrl?: string;
  url?: string;
  content?: string; // Rich markdown or structured text for preview modal
}

export interface QuickRecallQuestion {
  id: string;
  question: string;
  questionEn?: string;
  options: string[];
  optionsEn?: string[];
  correctIndex: number;
  explanation: string;
  explanationEn?: string;
}

export interface Video {
  id: string;
  subjectId: string;
  chapterId?: string;
  titleAr: string;
  titleEn: string;
  descriptionAr?: string;
  descriptionEn?: string;
  provider: VideoProvider;
  providerVideoId: string; // 11-char ID for YouTube
  thumbnailUrl?: string; // Custom thumbnail (keeps provider ID hidden)
  transcriptAr?: string;
  transcriptEn?: string;
  durationSeconds: number;
  displayOrder: number;
  isFreePreview: boolean; // Accessible for trial students / visitors
  isPublished: boolean;
  isPlaceholder?: boolean; // When true: placeholder video, shows "فيديو نائب – سيُضاف قريباً" without loading YouTube iframe
  showVideo?: boolean; // When false: Video player is completely hidden from student, showing only notes, files, and recall MCQs!
  linkedQuestionIds?: string[]; // IDs of questions linked to this lecture
  lectureNotes?: string;
  lectureNotesEn?: string;
  timestamps?: VideoTimestamp[];
  attachments?: VideoAttachment[];
  quickQuestions?: QuickRecallQuestion[];
  createdAt: string;
  updatedAt?: string;
}

export interface VideoProgress {
  id: string;
  userId: string;
  videoId: string;
  lastPositionSeconds: number;
  completed: boolean;
  completedAt?: string;
  totalWatchSeconds: number;
  updatedAt: string;
}

export interface PublicVideoInfo {
  id: string;
  subjectId: string;
  chapterId?: string;
  titleAr: string;
  titleEn: string;
  descriptionAr?: string;
  descriptionEn?: string;
  provider: VideoProvider;
  thumbnailUrl?: string;
  durationSeconds: number;
  displayOrder: number;
  isFreePreview: boolean;
  isPublished: boolean;
  isPlaceholder?: boolean;
  showVideo?: boolean;
  linkedQuestionIds?: string[];
  providerVideoId?: string | null; // Withheld from non-subscribers unless isFreePreview is true
  hasAccess?: boolean;
  userProgress?: {
    lastPositionSeconds: number;
    completed: boolean;
    totalWatchSeconds?: number;
  };
  lectureNotes?: string;
  timestamps?: VideoTimestamp[];
  attachments?: VideoAttachment[];
  quickQuestions?: QuickRecallQuestion[];
  transcriptAr?: string;
  transcriptEn?: string;
  userEmailWatermark?: string;
  linkedQuestions?: any[];
}


