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
export type CaseType = 'civil' | 'criminal' | 'family' | 'employment' | 'housing' | 'other';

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
// Form & Chat Types
// ============================================================================

export interface FormAnswer extends BaseEntity {
  caseId: string;
  questionId: string;
  question: string;
  answer: string;
  fieldType: 'text' | 'textarea' | 'select' | 'radio' | 'checkbox' | 'date' | 'number';
  isRequired: boolean;
  validation?: string;
}

export interface CreateFormAnswerRequest {
  caseId: string;
  questionId: string;
  question: string;
  answer: string;
  fieldType: 'text' | 'textarea' | 'select' | 'radio' | 'checkbox' | 'date' | 'number';
  isRequired?: boolean;
}

export interface ChatMessage extends BaseEntity {
  caseId: string;
  role: 'user' | 'assistant' | 'system';
  content: string;
  messageType: 'question' | 'answer' | 'instruction' | 'error' | 'success';
  metadata?: {
    questionId?: string;
    fieldType?: string;
    isComplete?: boolean;
  };
}

export interface SendChatMessageRequest {
  caseId: string;
  content: string;
  messageType?: 'question' | 'answer' | 'instruction';
}

export interface ChatResponse {
  message: ChatMessage;
  nextQuestion?: string;
  isComplete: boolean;
  nextStep?: string;
}

// ============================================================================
// API Response Types
// ============================================================================

export interface ApiResponse<T> {
  data: T;
  success: boolean;
  message?: string;
  errors?: string[];
}

export interface PaginatedResponse<T> {
  data: T[];
  pagination: {
    page: number;
    limit: number;
    total: number;
    totalPages: number;
    hasNext: boolean;
    hasPrev: boolean;
  };
}

// ============================================================================
// UI State Types
// ============================================================================

export interface LoadingState {
  isLoading: boolean;
  error?: string;
}

export interface FormState {
  isSubmitting: boolean;
  isDirty: boolean;
  isValid: boolean;
  errors: Record<string, string>;
}

export interface ChatState {
  messages: ChatMessage[];
  isTyping: boolean;
  currentQuestion?: string;
  isComplete: boolean;
}

// ============================================================================
// Navigation & Route Types
// ============================================================================

export type RoutePath = 
  | '/'
  | '/register'
  | '/login'
  | '/dashboard'
  | '/cases'
  | '/cases/:id'
  | '/cases/:id/form'
  | '/profile'
  | '/settings';

export interface RouteParams {
  id?: string;
}

// ============================================================================
// Component Props Types
// ============================================================================

export interface CaseCardProps {
  case: Case;
  onClick: (caseId: string) => void;
  onEdit?: (caseId: string) => void;
  onDelete?: (caseId: string) => void;
}

export interface CaseJourneyProps {
  case: Case;
  steps: CaseStep[];
  currentStep: number;
  onStepClick?: (stepId: string) => void;
}

export interface NextStepsProps {
  steps: CaseStep[];
  onStepComplete: (stepId: string) => void;
  onStepSkip?: (stepId: string) => void;
}

export interface ChatInterfaceProps {
  caseId: string;
  messages: ChatMessage[];
  onSendMessage: (content: string) => void;
  isLoading?: boolean;
  isComplete?: boolean;
}

// ============================================================================
// Local Storage Types
// ============================================================================

export interface LocalStorageData {
  user: User | null;
  cases: Case[];
  caseSteps: Record<string, CaseStep[]>; // caseId -> steps
  formAnswers: Record<string, FormAnswer[]>; // caseId -> answers
  chatMessages: Record<string, ChatMessage[]>; // caseId -> messages
  lastSync: number;
  version: string;
}

// ============================================================================
// Mock API Types
// ============================================================================

export interface MockApiConfig {
  delay: number; // in milliseconds
  errorRate: number; // 0-1, probability of error
  enablePersistence: boolean;
}

export interface MockApiResponse<T> {
  data: T;
  success: boolean;
  message?: string;
  timestamp: number;
}

// ============================================================================
// Utility Types
// ============================================================================

export type Optional<T, K extends keyof T> = Omit<T, K> & Partial<Pick<T, K>>;
export type RequiredFields<T, K extends keyof T> = T & Required<Pick<T, K>>;
export type DeepPartial<T> = {
  [P in keyof T]?: T[P] extends object ? DeepPartial<T[P]> : T[P];
};

// ============================================================================
// Export all types for easy importing
// ============================================================================

export type {
  // Re-export for convenience
  BaseEntity,
  User,
  CreateUserRequest,
  LoginRequest,
  AuthResponse,
  Case,
  CreateCaseRequest,
  UpdateCaseRequest,
  CaseStep,
  UpdateStepRequest,
  FormAnswer,
  CreateFormAnswerRequest,
  ChatMessage,
  SendChatMessageRequest,
  ChatResponse,
  ApiResponse,
  PaginatedResponse,
  LoadingState,
  FormState,
  ChatState,
  RoutePath,
  RouteParams,
  CaseCardProps,
  CaseJourneyProps,
  NextStepsProps,
  ChatInterfaceProps,
  LocalStorageData,
  MockApiConfig,
  MockApiResponse,
  Optional,
  RequiredFields,
  DeepPartial,
};
