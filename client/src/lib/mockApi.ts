/**
 * Mock API module for FairForm MVP
 * Provides Promise-based functions that mirror real API endpoints
 * Includes localStorage persistence for demo continuity
 */

import type {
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
  LocalStorageData,
  MockApiConfig,
  MockApiResponse,
  ApiResponse,
  PaginatedResponse,
} from '../types';
import { generateCaseJourney, getJourneyTemplate } from './caseJourneys';

// ============================================================================
// Configuration
// ============================================================================

const DEFAULT_CONFIG: MockApiConfig = {
  delay: 500, // 500ms delay to simulate network
  errorRate: 0.05, // 5% error rate
  enablePersistence: true,
};

// ============================================================================
// Storage Keys
// ============================================================================

const STORAGE_KEYS = {
  USER: 'fairform_user',
  CASES: 'fairform_cases',
  CASE_STEPS: 'fairform_case_steps',
  FORM_ANSWERS: 'fairform_form_answers',
  CHAT_MESSAGES: 'fairform_chat_messages',
  LAST_SYNC: 'fairform_last_sync',
  VERSION: 'fairform_version',
} as const;

const CURRENT_VERSION = '1.0.0';

// ============================================================================
// Utility Functions
// ============================================================================

const delay = (ms: number): Promise<void> => 
  new Promise(resolve => setTimeout(resolve, ms));

const shouldError = (errorRate: number): boolean => 
  Math.random() < errorRate;

const generateId = (): string => 
  Math.random().toString(36).substr(2, 9) + Date.now().toString(36);

const createApiResponse = <T>(
  data: T, 
  success: boolean = true, 
  message?: string
): MockApiResponse<T> => ({
  data,
  success,
  message,
  timestamp: Date.now(),
});

// ============================================================================
// Local Storage Helpers
// ============================================================================

const getFromStorage = <T>(key: string, defaultValue: T): T => {
  if (!DEFAULT_CONFIG.enablePersistence) return defaultValue;
  
  try {
    const item = localStorage.getItem(key);
    return item ? JSON.parse(item) : defaultValue;
  } catch (error) {
    console.warn(`Failed to parse localStorage item ${key}:`, error);
    return defaultValue;
  }
};

const setToStorage = <T>(key: string, value: T): void => {
  if (!DEFAULT_CONFIG.enablePersistence) return;
  
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch (error) {
    console.warn(`Failed to save to localStorage ${key}:`, error);
  }
};

const clearStorage = (): void => {
  if (!DEFAULT_CONFIG.enablePersistence) return;
  
  Object.values(STORAGE_KEYS).forEach(key => {
    localStorage.removeItem(key);
  });
};

// ============================================================================
// Data Hydration
// ============================================================================

const hydrateData = (): LocalStorageData => {
  const user = getFromStorage<User | null>(STORAGE_KEYS.USER, null);
  const cases = getFromStorage<Case[]>(STORAGE_KEYS.CASES, []);
  const caseSteps = getFromStorage<Record<string, CaseStep[]>>(STORAGE_KEYS.CASE_STEPS, {});
  const formAnswers = getFromStorage<Record<string, FormAnswer[]>>(STORAGE_KEYS.FORM_ANSWERS, {});
  const chatMessages = getFromStorage<Record<string, ChatMessage[]>>(STORAGE_KEYS.CHAT_MESSAGES, {});
  const lastSync = getFromStorage<number>(STORAGE_KEYS.LAST_SYNC, Date.now());
  
  return {
    user,
    cases,
    caseSteps,
    formAnswers,
    chatMessages,
    lastSync,
    version: CURRENT_VERSION,
  };
};

const saveData = (data: LocalStorageData): void => {
  setToStorage(STORAGE_KEYS.USER, data.user);
  setToStorage(STORAGE_KEYS.CASES, data.cases);
  setToStorage(STORAGE_KEYS.CASE_STEPS, data.caseSteps);
  setToStorage(STORAGE_KEYS.FORM_ANSWERS, data.formAnswers);
  setToStorage(STORAGE_KEYS.CHAT_MESSAGES, data.chatMessages);
  setToStorage(STORAGE_KEYS.LAST_SYNC, data.lastSync);
};

// ============================================================================
// Authentication API
// ============================================================================

export const authApi = {
  async signup(request: CreateUserRequest): Promise<AuthResponse> {
    await delay(DEFAULT_CONFIG.delay);
    
    if (shouldError(DEFAULT_CONFIG.errorRate)) {
      throw new Error('Signup failed. Please try again.');
    }

    const user: User = {
      id: generateId(),
      email: request.email,
      name: request.name,
      createdAt: new Date(),
      updatedAt: new Date(),
    };

    // Save user to storage
    const data = hydrateData();
    data.user = user;
    data.lastSync = Date.now();
    saveData(data);

    return { user };
  },

  async login(request: LoginRequest): Promise<AuthResponse> {
    await delay(DEFAULT_CONFIG.delay);
    
    if (shouldError(DEFAULT_CONFIG.errorRate)) {
      throw new Error('Login failed. Please check your credentials.');
    }

    // For demo purposes, accept any email/password
    const user: User = {
      id: generateId(),
      email: request.email,
      name: request.email.split('@')[0], // Use email prefix as name
      createdAt: new Date(),
      updatedAt: new Date(),
    };

    // Save user to storage
    const data = hydrateData();
    data.user = user;
    data.lastSync = Date.now();
    saveData(data);

    return { user };
  },

  async logout(): Promise<void> {
    await delay(DEFAULT_CONFIG.delay);
    
    const data = hydrateData();
    data.user = null;
    data.lastSync = Date.now();
    saveData(data);
  },

  async getCurrentUser(): Promise<User | null> {
    await delay(DEFAULT_CONFIG.delay);
    
    const data = hydrateData();
    return data.user;
  },
};

// ============================================================================
// Cases API
// ============================================================================

export const casesApi = {
  async getCases(userId: string): Promise<Case[]> {
    await delay(DEFAULT_CONFIG.delay);
    
    if (shouldError(DEFAULT_CONFIG.errorRate)) {
      throw new Error('Failed to load cases. Please try again.');
    }

    const data = hydrateData();
    return data.cases.filter(case_ => case_.userId === userId);
  },

  async getCaseById(caseId: string): Promise<Case> {
    await delay(DEFAULT_CONFIG.delay);
    
    if (shouldError(DEFAULT_CONFIG.errorRate)) {
      throw new Error('Failed to load case. Please try again.');
    }

    const data = hydrateData();
    console.log('getCaseById - Looking for case ID:', caseId);
    console.log('getCaseById - Available cases:', data.cases.map(c => ({ id: c.id, title: c.title })));
    const case_ = data.cases.find(c => c.id === caseId);
    
    if (!case_) {
      console.log('getCaseById - Case not found in data');
      throw new Error('Case not found');
    }

    console.log('getCaseById - Found case:', case_);
    return case_;
  },

  async createCase(userId: string, request: CreateCaseRequest): Promise<Case> {
    await delay(DEFAULT_CONFIG.delay);
    
    if (shouldError(DEFAULT_CONFIG.errorRate)) {
      throw new Error('Failed to create case. Please try again.');
    }

    // Get case-type-specific journey template to determine total steps
    const journeyTemplate = getJourneyTemplate(request.caseType);
    const totalSteps = journeyTemplate.length;

    const newCase: Case = {
      id: generateId(),
      userId,
      title: request.title,
      description: request.description,
      status: 'draft',
      caseType: request.caseType,
      currentStep: 1,
      totalSteps: totalSteps,
      progressPercentage: 0,
      isCompleted: false,
      createdAt: new Date(),
      updatedAt: new Date(),
    };

    // Save case to storage
    const data = hydrateData();
    data.cases.push(newCase);
    data.lastSync = Date.now();
    saveData(data);

    return newCase;
  },

  async updateCase(caseId: string, updates: UpdateCaseRequest): Promise<Case> {
    await delay(DEFAULT_CONFIG.delay);
    
    if (shouldError(DEFAULT_CONFIG.errorRate)) {
      throw new Error('Failed to update case. Please try again.');
    }

    const data = hydrateData();
    const caseIndex = data.cases.findIndex(c => c.id === caseId);
    
    if (caseIndex === -1) {
      throw new Error('Case not found');
    }

    // Update case
    data.cases[caseIndex] = {
      ...data.cases[caseIndex],
      ...updates,
      updatedAt: new Date(),
    };

    // Recalculate progress
    const updatedCase = data.cases[caseIndex];
    updatedCase.progressPercentage = Math.round((updatedCase.currentStep / updatedCase.totalSteps) * 100);
    updatedCase.isCompleted = updatedCase.status === 'completed';

    data.lastSync = Date.now();
    saveData(data);

    return updatedCase;
  },

  async deleteCase(caseId: string): Promise<void> {
    await delay(DEFAULT_CONFIG.delay);
    
    if (shouldError(DEFAULT_CONFIG.errorRate)) {
      throw new Error('Failed to delete case. Please try again.');
    }

    const data = hydrateData();
    data.cases = data.cases.filter(c => c.id !== caseId);
    delete data.caseSteps[caseId];
    delete data.formAnswers[caseId];
    delete data.chatMessages[caseId];
    data.lastSync = Date.now();
    saveData(data);
  },
};

// ============================================================================
// Case Steps API
// ============================================================================

export const stepsApi = {
  async getCaseSteps(caseId: string): Promise<CaseStep[]> {
    await delay(DEFAULT_CONFIG.delay);
    
    if (shouldError(DEFAULT_CONFIG.errorRate)) {
      throw new Error('Failed to load case steps. Please try again.');
    }

    const data = hydrateData();
    
    // Check if we have stored steps for this case
    if (data.caseSteps[caseId]) {
      return data.caseSteps[caseId];
    }
    
    // Generate case-type-specific journey if no stored steps exist
    const case_ = data.cases.find(c => c.id === caseId);
    if (case_) {
      const journey = generateCaseJourney(caseId, case_.caseType, case_.currentStep);
      
      // Store the generated journey
      data.caseSteps[caseId] = journey;
      data.lastSync = Date.now();
      saveData(data);
      
      return journey;
    }
    
    return [];
  },

  async updateStepStatus(stepId: string, updates: UpdateStepRequest): Promise<CaseStep> {
    await delay(DEFAULT_CONFIG.delay);
    
    if (shouldError(DEFAULT_CONFIG.errorRate)) {
      throw new Error('Failed to update step. Please try again.');
    }

    const data = hydrateData();
    let foundStep: CaseStep | null = null;
    let caseId: string | null = null;

    // Find the step across all cases
    for (const [id, steps] of Object.entries(data.caseSteps)) {
      const stepIndex = steps.findIndex(s => s.id === stepId);
      if (stepIndex !== -1) {
        foundStep = steps[stepIndex];
        caseId = id;
        break;
      }
    }

    if (!foundStep || !caseId) {
      throw new Error('Step not found');
    }

    // Update step
    const updatedStep = {
      ...foundStep,
      ...updates,
      updatedAt: new Date(),
    };

    const stepIndex = data.caseSteps[caseId].findIndex(s => s.id === stepId);
    data.caseSteps[caseId][stepIndex] = updatedStep;

    data.lastSync = Date.now();
    saveData(data);

    return updatedStep;
  },
};

// ============================================================================
// Form Answers API
// ============================================================================

export const formApi = {
  async getFormAnswers(caseId: string): Promise<FormAnswer[]> {
    await delay(DEFAULT_CONFIG.delay);
    
    if (shouldError(DEFAULT_CONFIG.errorRate)) {
      throw new Error('Failed to load form answers. Please try again.');
    }

    const data = hydrateData();
    return data.formAnswers[caseId] || [];
  },

  async saveFormAnswer(request: CreateFormAnswerRequest): Promise<FormAnswer> {
    await delay(DEFAULT_CONFIG.delay);
    
    if (shouldError(DEFAULT_CONFIG.errorRate)) {
      throw new Error('Failed to save answer. Please try again.');
    }

    const answer: FormAnswer = {
      id: generateId(),
      caseId: request.caseId,
      questionId: request.questionId,
      question: request.question,
      answer: request.answer,
      fieldType: request.fieldType,
      isRequired: request.isRequired || false,
      createdAt: new Date(),
      updatedAt: new Date(),
    };

    // Save answer to storage
    const data = hydrateData();
    if (!data.formAnswers[request.caseId]) {
      data.formAnswers[request.caseId] = [];
    }
    
    // Update existing answer or add new one
    const existingIndex = data.formAnswers[request.caseId].findIndex(
      a => a.questionId === request.questionId
    );
    
    if (existingIndex !== -1) {
      data.formAnswers[request.caseId][existingIndex] = answer;
    } else {
      data.formAnswers[request.caseId].push(answer);
    }

    data.lastSync = Date.now();
    saveData(data);

    return answer;
  },
};

// ============================================================================
// Chat API
// ============================================================================

export const chatApi = {
  async getChatMessages(caseId: string): Promise<ChatMessage[]> {
    await delay(DEFAULT_CONFIG.delay);
    
    if (shouldError(DEFAULT_CONFIG.errorRate)) {
      throw new Error('Failed to load chat messages. Please try again.');
    }

    const data = hydrateData();
    return data.chatMessages[caseId] || [];
  },

  async sendMessage(request: SendChatMessageRequest): Promise<ChatResponse> {
    await delay(DEFAULT_CONFIG.delay);
    
    if (shouldError(DEFAULT_CONFIG.errorRate)) {
      throw new Error('Failed to send message. Please try again.');
    }

    const userMessage: ChatMessage = {
      id: generateId(),
      caseId: request.caseId,
      role: 'user',
      content: request.content,
      messageType: request.messageType || 'question',
      createdAt: new Date(),
      updatedAt: new Date(),
    };

    // Generate AI response (mock)
    const aiResponse: ChatMessage = {
      id: generateId(),
      caseId: request.caseId,
      role: 'assistant',
      content: generateMockResponse(request.content),
      messageType: 'answer',
      metadata: {
        isComplete: Math.random() > 0.7, // 30% chance of completion
      },
      createdAt: new Date(),
      updatedAt: new Date(),
    };

    // Save messages to storage
    const data = hydrateData();
    if (!data.chatMessages[request.caseId]) {
      data.chatMessages[request.caseId] = [];
    }
    
    data.chatMessages[request.caseId].push(userMessage, aiResponse);
    data.lastSync = Date.now();
    saveData(data);

    return {
      message: aiResponse,
      nextQuestion: generateNextQuestion(),
      isComplete: aiResponse.metadata?.isComplete || false,
      nextStep: aiResponse.metadata?.isComplete ? 'review' : undefined,
    };
  },
};

// ============================================================================
// Mock Response Generators
// ============================================================================

const generateMockResponse = (userInput: string): string => {
  const responses = [
    "I understand. Let me help you with that.",
    "That's a good point. Can you provide more details?",
    "Based on what you've told me, here's what I recommend...",
    "I see. Let me ask you a few more questions to better understand your situation.",
    "Thank you for that information. Let's move on to the next step.",
    "That's helpful. I'll make a note of that for your case.",
    "I understand your concern. Let me help you address that.",
    "Based on your response, I can see that...",
  ];
  
  return responses[Math.floor(Math.random() * responses.length)];
};

const generateNextQuestion = (): string => {
  const questions = [
    "Can you tell me more about when this happened?",
    "Do you have any documentation related to this?",
    "What would you like to achieve with this case?",
    "Have you tried to resolve this matter before?",
    "Is there anything else you'd like to add?",
  ];
  
  return questions[Math.floor(Math.random() * questions.length)];
};

// ============================================================================
// Utility API
// ============================================================================

export const utilityApi = {
  async clearAllData(): Promise<void> {
    clearStorage();
  },

  async exportData(): Promise<LocalStorageData> {
    return hydrateData();
  },

  async importData(data: LocalStorageData): Promise<void> {
    saveData(data);
  },

  async getStorageInfo(): Promise<{
    version: string;
    lastSync: number;
    userCount: number;
    caseCount: number;
    totalMessages: number;
  }> {
    const data = hydrateData();
    const totalMessages = Object.values(data.chatMessages).reduce(
      (sum, messages) => sum + messages.length, 0
    );

    return {
      version: data.version,
      lastSync: data.lastSync,
      userCount: data.user ? 1 : 0,
      caseCount: data.cases.length,
      totalMessages,
    };
  },
};

// ============================================================================
// Main API Export
// ============================================================================

export const mockApi = {
  auth: authApi,
  cases: casesApi,
  steps: stepsApi,
  form: formApi,
  chat: chatApi,
  utility: utilityApi,
  config: DEFAULT_CONFIG,
} as const;

export default mockApi;
