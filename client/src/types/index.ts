/**
 * Type definitions for FairForm MVP
 * Aligned with shared/schema.ts but extended for frontend needs
 */

// ============================================================================
// Base Types
// ============================================================================

export interface BaseEntity {
  id: string;
  createdAt: Date;
  updatedAt: Date;
}

// ============================================================================
// User Types
// ============================================================================

export interface User extends BaseEntity {
  email: string;
  name: string;
  // Note: password excluded for frontend safety
}

export interface CreateUserRequest {
  email: string;
  password: string;
  name: string;
}

export interface LoginRequest {
  email: string;
  password: string;
}

export interface AuthResponse {
  user: User;
  token?: string; // For future backend integration
}

// ============================================================================
// Case Types
// ============================================================================

export type CaseStatus = 'draft' | 'in_progress' | 'completed' | 'archived';
export type CaseType = 'employment' | 'housing' | 'consumer' | 'small_claims' | 'contract' | 'discrimination' | 'other';

export interface Case extends BaseEntity {
  userId: string;
  title: string;
  description?: string;
  status: CaseStatus;
  caseType: CaseType;
  currentStep: number;
  totalSteps: number;
  // Computed fields
  progressPercentage: number;
  isCompleted: boolean;
}

export interface CreateCaseRequest {
  title: string;
  description?: string;
  caseType: CaseType;
}

export interface UpdateCaseRequest {
  title?: string;
  description?: string;
  status?: CaseStatus;
  currentStep?: number;
}

// ============================================================================
// Case Step Types
// ============================================================================

export type StepStatus = 'pending' | 'in_progress' | 'completed' | 'skipped';
export type StepType = 'form' | 'document' | 'review' | 'submit' | 'wait';

export interface CaseStep extends BaseEntity {
  caseId: string;
  stepNumber: number;
  title: string;
  description: string;
  stepType: StepType;
  status: StepStatus;
  isCurrent: boolean;
  isCompleted: boolean;
  isRequired: boolean;
  estimatedTime?: number; // in minutes
  instructions?: string[];
  nextStepId?: string;
  previousStepId?: string;
}

export interface UpdateStepRequest {
  status?: StepStatus;
  isCompleted?: boolean;
  isCurrent?: boolean;
}

// ============================================================================
// Form Answer Types
// ============================================================================

export interface FormAnswer extends BaseEntity {
  caseId: string;
  questionId: string;
  answer: string;
  questionText?: string;
  questionType?: 'text' | 'multiple_choice' | 'yes_no' | 'date' | 'number';
  options?: string[];
}

export interface CreateFormAnswerRequest {
  questionId: string;
  answer: string;
  questionText?: string;
  questionType?: 'text' | 'multiple_choice' | 'yes_no' | 'date' | 'number';
  options?: string[];
}

// ============================================================================
// Chat Message Types
// ============================================================================

export interface ChatMessage extends BaseEntity {
  caseId: string;
  content: string;
  role: 'user' | 'assistant' | 'system';
  messageType?: 'question' | 'answer' | 'guidance' | 'clarification';
  metadata?: {
    questionId?: string;
    stepId?: string;
    confidence?: number;
    sources?: string[];
  };
}

export interface SendChatMessageRequest {
  content: string;
  messageType?: 'question' | 'answer' | 'guidance' | 'clarification';
  metadata?: {
    questionId?: string;
    stepId?: string;
  };
}

export interface ChatResponse {
  message: ChatMessage;
  suggestions?: string[];
  nextStep?: string;
  confidence?: number;
}

// ============================================================================
// API Response Types
// ============================================================================

export interface ApiResponse<T> {
  data: T;
  success: boolean;
  message?: string;
  timestamp: number;
}

export interface MockApiResponse<T> {
  data: T;
  success: boolean;
  message?: string;
  timestamp: number;
}

export interface PaginatedResponse<T> {
  data: T[];
  pagination: {
    page: number;
    limit: number;
    total: number;
    totalPages: number;
  };
  success: boolean;
  message?: string;
  timestamp: number;
}

// ============================================================================
// Local Storage Types
// ============================================================================

export interface LocalStorageData {
  user: User | null;
  cases: Case[];
  caseSteps: Record<string, CaseStep[]>;
  formAnswers: Record<string, FormAnswer[]>;
  chatMessages: Record<string, ChatMessage[]>;
  lastSync: number;
  version: string;
}

// ============================================================================
// Mock API Configuration
// ============================================================================

export interface MockApiConfig {
  delay: number;
  errorRate: number;
  enablePersistence: boolean;
}

// ============================================================================
// UI State Types
// ============================================================================

export interface ToastMessage {
  id: string;
  title: string;
  description?: string;
  variant?: 'default' | 'destructive' | 'success' | 'warning';
  duration?: number;
}

export interface LoadingState {
  isLoading: boolean;
  error?: string;
  progress?: number;
}

// ============================================================================
// Form Types
// ============================================================================

export interface FormField {
  id: string;
  type: 'text' | 'email' | 'password' | 'textarea' | 'select' | 'checkbox' | 'radio' | 'date' | 'number';
  label: string;
  placeholder?: string;
  required?: boolean;
  validation?: {
    minLength?: number;
    maxLength?: number;
    pattern?: string;
    custom?: (value: any) => string | null;
  };
  options?: Array<{ value: string; label: string }>;
}

export interface FormSchema {
  fields: FormField[];
  submitText?: string;
  resetText?: string;
}

// ============================================================================
// Navigation Types
// ============================================================================

export interface NavigationItem {
  id: string;
  label: string;
  href: string;
  icon?: string;
  badge?: string | number;
  children?: NavigationItem[];
}

export interface BreadcrumbItem {
  label: string;
  href?: string;
  current?: boolean;
}

// ============================================================================
// Theme Types
// ============================================================================

export type Theme = 'light' | 'dark' | 'system';

export interface ThemeConfig {
  theme: Theme;
  primaryColor: string;
  accentColor: string;
  fontFamily: string;
}

// ============================================================================
// Analytics Types
// ============================================================================

export interface AnalyticsEvent {
  name: string;
  properties?: Record<string, any>;
  timestamp: number;
  userId?: string;
  sessionId?: string;
}

export interface UserAnalytics {
  userId: string;
  events: AnalyticsEvent[];
  sessionStart: number;
  sessionEnd?: number;
}

// ============================================================================
// Error Types
// ============================================================================

export interface AppError {
  code: string;
  message: string;
  details?: Record<string, any>;
  timestamp: number;
  userId?: string;
}

export interface ValidationError {
  field: string;
  message: string;
  code: string;
}

// ============================================================================
// Utility Types
// ============================================================================

export type Optional<T, K extends keyof T> = Omit<T, K> & Partial<Pick<T, K>>;
export type Required<T, K extends keyof T> = T & { [P in K]-?: T[P] };
export type DeepPartial<T> = {
  [P in keyof T]?: T[P] extends object ? DeepPartial<T[P]> : T[P];
};

// ============================================================================
// Export all types
// ============================================================================

export * from './index';