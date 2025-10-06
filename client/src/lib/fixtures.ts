/**
 * Mock data fixtures for FairForm MVP
 * Provides realistic sample data for demos and testing
 */

import type {
  User,
  Case,
  CaseStep,
  FormAnswer,
  ChatMessage,
  LocalStorageData,
} from '../types';

// ============================================================================
// Sample Users
// ============================================================================

export const sampleUsers: User[] = [
  {
    id: 'user-1',
    email: 'jasmine@example.com',
    name: 'Jasmine Rodriguez',
    createdAt: new Date('2024-01-15T10:30:00Z'),
    updatedAt: new Date('2024-01-15T10:30:00Z'),
  },
  {
    id: 'user-2',
    email: 'ben@example.com',
    name: 'Ben Thompson',
    createdAt: new Date('2024-01-20T14:15:00Z'),
    updatedAt: new Date('2024-01-20T14:15:00Z'),
  },
  {
    id: 'user-3',
    email: 'maria@example.com',
    name: 'Maria Santos',
    createdAt: new Date('2024-01-25T09:45:00Z'),
    updatedAt: new Date('2024-01-25T09:45:00Z'),
  },
];

// ============================================================================
// Sample Cases
// ============================================================================

export const sampleCases: Case[] = [
  {
    id: 'case-1',
    userId: 'user-1',
    title: 'Employment Discrimination Case',
    description: 'Seeking legal assistance for workplace discrimination based on gender and age.',
    status: 'in_progress',
    caseType: 'employment',
    currentStep: 3,
    totalSteps: 5,
    progressPercentage: 60,
    isCompleted: false,
    createdAt: new Date('2024-01-15T11:00:00Z'),
    updatedAt: new Date('2024-01-20T16:30:00Z'),
  },
  {
    id: 'case-2',
    userId: 'user-1',
    title: 'Housing Dispute Resolution',
    description: 'Landlord-tenant dispute regarding security deposit and property damage claims.',
    status: 'draft',
    caseType: 'housing',
    currentStep: 1,
    totalSteps: 4,
    progressPercentage: 25,
    isCompleted: false,
    createdAt: new Date('2024-01-18T14:20:00Z'),
    updatedAt: new Date('2024-01-18T14:20:00Z'),
  },
  {
    id: 'case-3',
    userId: 'user-2',
    title: 'Child Custody Modification',
    description: 'Requesting modification of existing child custody arrangement due to changed circumstances.',
    status: 'completed',
    caseType: 'family',
    currentStep: 4,
    totalSteps: 4,
    progressPercentage: 100,
    isCompleted: true,
    createdAt: new Date('2024-01-10T08:15:00Z'),
    updatedAt: new Date('2024-01-22T12:45:00Z'),
  },
  {
    id: 'case-4',
    userId: 'user-2',
    title: 'Small Claims Court Filing',
    description: 'Filing a claim for unpaid contractor services totaling $2,500.',
    status: 'in_progress',
    caseType: 'civil',
    currentStep: 2,
    totalSteps: 6,
    progressPercentage: 33,
    isCompleted: false,
    createdAt: new Date('2024-01-22T13:30:00Z'),
    updatedAt: new Date('2024-01-24T10:15:00Z'),
  },
  {
    id: 'case-5',
    userId: 'user-3',
    title: 'Immigration Status Consultation',
    description: 'Seeking guidance on adjusting immigration status and work authorization.',
    status: 'draft',
    caseType: 'other',
    currentStep: 1,
    totalSteps: 5,
    progressPercentage: 20,
    isCompleted: false,
    createdAt: new Date('2024-01-25T10:00:00Z'),
    updatedAt: new Date('2024-01-25T10:00:00Z'),
  },
];

// ============================================================================
// Sample Case Steps
// ============================================================================

export const sampleCaseSteps: Record<string, CaseStep[]> = {
  'case-1': [
    {
      id: 'step-1-1',
      caseId: 'case-1',
      stepNumber: 1,
      title: 'Initial Information Gathering',
      description: 'Provide basic information about your employment situation',
      stepType: 'form',
      status: 'completed',
      isCurrent: false,
      isCompleted: true,
      isRequired: true,
      estimatedTime: 15,
      instructions: [
        'Describe your current or former job position',
        'Provide employment dates and company information',
        'Explain the nature of the discrimination you experienced'
      ],
      nextStepId: 'step-1-2',
      createdAt: new Date('2024-01-15T11:00:00Z'),
      updatedAt: new Date('2024-01-15T11:15:00Z'),
    },
    {
      id: 'step-1-2',
      caseId: 'case-1',
      stepNumber: 2,
      title: 'Document Collection',
      description: 'Gather relevant documents and evidence',
      stepType: 'document',
      status: 'completed',
      isCurrent: false,
      isCompleted: true,
      isRequired: true,
      estimatedTime: 30,
      instructions: [
        'Upload employment contract or offer letter',
        'Provide performance reviews or evaluations',
        'Include any written communications about the discrimination',
        'Gather witness statements if available'
      ],
      previousStepId: 'step-1-1',
      nextStepId: 'step-1-3',
      createdAt: new Date('2024-01-15T11:15:00Z'),
      updatedAt: new Date('2024-01-16T09:30:00Z'),
    },
    {
      id: 'step-1-3',
      caseId: 'case-1',
      stepNumber: 3,
      title: 'Detailed Interview',
      description: 'Comprehensive interview about your discrimination experience',
      stepType: 'form',
      status: 'in_progress',
      isCurrent: true,
      isCompleted: false,
      isRequired: true,
      estimatedTime: 45,
      instructions: [
        'Describe specific incidents of discrimination',
        'Provide timeline of events',
        'Explain how discrimination affected your work',
        'Detail any attempts to resolve the issue internally'
      ],
      previousStepId: 'step-1-2',
      nextStepId: 'step-1-4',
      createdAt: new Date('2024-01-16T09:30:00Z'),
      updatedAt: new Date('2024-01-20T16:30:00Z'),
    },
    {
      id: 'step-1-4',
      caseId: 'case-1',
      stepNumber: 4,
      title: 'Legal Review',
      description: 'Attorney review of your case and legal options',
      stepType: 'review',
      status: 'pending',
      isCurrent: false,
      isCompleted: false,
      isRequired: true,
      estimatedTime: 60,
      instructions: [
        'Wait for attorney review of your case',
        'Receive legal opinion on your options',
        'Understand potential outcomes and timelines',
        'Discuss next steps and strategy'
      ],
      previousStepId: 'step-1-3',
      nextStepId: 'step-1-5',
      createdAt: new Date('2024-01-20T16:30:00Z'),
      updatedAt: new Date('2024-01-20T16:30:00Z'),
    },
    {
      id: 'step-1-5',
      caseId: 'case-1',
      stepNumber: 5,
      title: 'Case Filing',
      description: 'File formal complaint or lawsuit if recommended',
      stepType: 'submit',
      status: 'pending',
      isCurrent: false,
      isCompleted: false,
      isRequired: true,
      estimatedTime: 30,
      instructions: [
        'Review and sign legal documents',
        'File complaint with appropriate agency',
        'Serve notice to employer if required',
        'Begin legal proceedings'
      ],
      previousStepId: 'step-1-4',
      createdAt: new Date('2024-01-20T16:30:00Z'),
      updatedAt: new Date('2024-01-20T16:30:00Z'),
    },
  ],
  'case-2': [
    {
      id: 'step-2-1',
      caseId: 'case-2',
      stepNumber: 1,
      title: 'Property Information',
      description: 'Provide details about the rental property and lease',
      stepType: 'form',
      status: 'in_progress',
      isCurrent: true,
      isCompleted: false,
      isRequired: true,
      estimatedTime: 20,
      instructions: [
        'Describe the rental property',
        'Provide lease agreement details',
        'Include move-in and move-out dates',
        'Explain the security deposit dispute'
      ],
      nextStepId: 'step-2-2',
      createdAt: new Date('2024-01-18T14:20:00Z'),
      updatedAt: new Date('2024-01-18T14:20:00Z'),
    },
  ],
  'case-3': [
    {
      id: 'step-3-1',
      caseId: 'case-3',
      stepNumber: 1,
      title: 'Current Custody Arrangement',
      description: 'Review existing custody order and arrangements',
      stepType: 'form',
      status: 'completed',
      isCurrent: false,
      isCompleted: true,
      isRequired: true,
      estimatedTime: 15,
      instructions: [
        'Provide current custody order',
        'Describe existing visitation schedule',
        'Explain child support arrangements',
        'Identify any recent changes in circumstances'
      ],
      nextStepId: 'step-3-2',
      createdAt: new Date('2024-01-10T08:15:00Z'),
      updatedAt: new Date('2024-01-10T08:30:00Z'),
    },
    {
      id: 'step-3-2',
      caseId: 'case-3',
      stepNumber: 2,
      title: 'Modification Request',
      description: 'Detail the requested changes and supporting reasons',
      stepType: 'form',
      status: 'completed',
      isCurrent: false,
      isCompleted: true,
      isRequired: true,
      estimatedTime: 25,
      instructions: [
        'Explain why modification is needed',
        'Describe proposed new arrangements',
        'Provide evidence of changed circumstances',
        'Include child\'s best interests considerations'
      ],
      previousStepId: 'step-3-1',
      nextStepId: 'step-3-3',
      createdAt: new Date('2024-01-10T08:30:00Z'),
      updatedAt: new Date('2024-01-12T10:15:00Z'),
    },
    {
      id: 'step-3-3',
      caseId: 'case-3',
      stepNumber: 3,
      title: 'Court Filing',
      description: 'File motion for custody modification with the court',
      stepType: 'submit',
      status: 'completed',
      isCurrent: false,
      isCompleted: true,
      isRequired: true,
      estimatedTime: 30,
      instructions: [
        'Prepare and file motion for modification',
        'Serve notice to other parent',
        'Schedule court hearing',
        'Prepare for court appearance'
      ],
      previousStepId: 'step-3-2',
      nextStepId: 'step-3-4',
      createdAt: new Date('2024-01-12T10:15:00Z'),
      updatedAt: new Date('2024-01-15T14:20:00Z'),
    },
    {
      id: 'step-3-4',
      caseId: 'case-3',
      stepNumber: 4,
      title: 'Court Hearing',
      description: 'Attend court hearing and receive new custody order',
      stepType: 'review',
      status: 'completed',
      isCurrent: false,
      isCompleted: true,
      isRequired: true,
      estimatedTime: 120,
      instructions: [
        'Attend court hearing',
        'Present your case to the judge',
        'Receive new custody order',
        'Update arrangements with other parent'
      ],
      previousStepId: 'step-3-3',
      createdAt: new Date('2024-01-15T14:20:00Z'),
      updatedAt: new Date('2024-01-22T12:45:00Z'),
    },
  ],
};

// ============================================================================
// Sample Form Answers
// ============================================================================

export const sampleFormAnswers: Record<string, FormAnswer[]> = {
  'case-1': [
    {
      id: 'answer-1-1',
      caseId: 'case-1',
      questionId: 'q-employment-position',
      question: 'What was your job position and title?',
      answer: 'Senior Marketing Manager',
      fieldType: 'text',
      isRequired: true,
      createdAt: new Date('2024-01-15T11:05:00Z'),
      updatedAt: new Date('2024-01-15T11:05:00Z'),
    },
    {
      id: 'answer-1-2',
      caseId: 'case-1',
      questionId: 'q-employment-dates',
      question: 'When did you work for this company?',
      answer: 'March 2020 - December 2023',
      fieldType: 'text',
      isRequired: true,
      createdAt: new Date('2024-01-15T11:08:00Z'),
      updatedAt: new Date('2024-01-15T11:08:00Z'),
    },
    {
      id: 'answer-1-3',
      caseId: 'case-1',
      questionId: 'q-discrimination-type',
      question: 'What type of discrimination did you experience?',
      answer: 'Gender discrimination and age discrimination',
      fieldType: 'checkbox',
      isRequired: true,
      createdAt: new Date('2024-01-15T11:12:00Z'),
      updatedAt: new Date('2024-01-15T11:12:00Z'),
    },
    {
      id: 'answer-1-4',
      caseId: 'case-1',
      questionId: 'q-discrimination-details',
      question: 'Please describe the discrimination incidents in detail',
      answer: 'I was consistently passed over for promotions in favor of younger male colleagues, despite having superior qualifications and performance reviews. My manager made comments about my age and suggested I should "step aside" for younger talent.',
      fieldType: 'textarea',
      isRequired: true,
      createdAt: new Date('2024-01-15T11:15:00Z'),
      updatedAt: new Date('2024-01-15T11:15:00Z'),
    },
  ],
  'case-2': [
    {
      id: 'answer-2-1',
      caseId: 'case-2',
      questionId: 'q-property-address',
      question: 'What is the address of the rental property?',
      answer: '123 Oak Street, Indianapolis, IN 46202',
      fieldType: 'text',
      isRequired: true,
      createdAt: new Date('2024-01-18T14:25:00Z'),
      updatedAt: new Date('2024-01-18T14:25:00Z'),
    },
  ],
};

// ============================================================================
// Sample Chat Messages
// ============================================================================

export const sampleChatMessages: Record<string, ChatMessage[]> = {
  'case-1': [
    {
      id: 'msg-1-1',
      caseId: 'case-1',
      role: 'assistant',
      content: 'Hello! I\'m here to help you with your employment discrimination case. Let\'s start by gathering some basic information about your situation.',
      messageType: 'instruction',
      createdAt: new Date('2024-01-15T11:00:00Z'),
      updatedAt: new Date('2024-01-15T11:00:00Z'),
    },
    {
      id: 'msg-1-2',
      caseId: 'case-1',
      role: 'user',
      content: 'I was discriminated against at work because of my gender and age.',
      messageType: 'answer',
      metadata: {
        questionId: 'q-discrimination-type',
        fieldType: 'checkbox',
        isComplete: false,
      },
      createdAt: new Date('2024-01-15T11:02:00Z'),
      updatedAt: new Date('2024-01-15T11:02:00Z'),
    },
    {
      id: 'msg-1-3',
      caseId: 'case-1',
      role: 'assistant',
      content: 'I understand you experienced both gender and age discrimination. That\'s a serious matter. Can you tell me more about the specific incidents that occurred?',
      messageType: 'question',
      metadata: {
        questionId: 'q-discrimination-details',
        fieldType: 'textarea',
        isComplete: false,
      },
      createdAt: new Date('2024-01-15T11:03:00Z'),
      updatedAt: new Date('2024-01-15T11:03:00Z'),
    },
    {
      id: 'msg-1-4',
      caseId: 'case-1',
      role: 'user',
      content: 'I was consistently passed over for promotions in favor of younger male colleagues, despite having superior qualifications and performance reviews.',
      messageType: 'answer',
      metadata: {
        questionId: 'q-discrimination-details',
        fieldType: 'textarea',
        isComplete: true,
      },
      createdAt: new Date('2024-01-15T11:05:00Z'),
      updatedAt: new Date('2024-01-15T11:05:00Z'),
    },
    {
      id: 'msg-1-5',
      caseId: 'case-1',
      role: 'assistant',
      content: 'Thank you for sharing that information. Based on what you\'ve told me, you may have a strong case for employment discrimination. Let\'s continue gathering the necessary details to build your case.',
      messageType: 'instruction',
      createdAt: new Date('2024-01-15T11:06:00Z'),
      updatedAt: new Date('2024-01-15T11:06:00Z'),
    },
  ],
  'case-2': [
    {
      id: 'msg-2-1',
      caseId: 'case-2',
      role: 'assistant',
      content: 'I\'m here to help you resolve your housing dispute. Let\'s start by understanding the details of your rental situation.',
      messageType: 'instruction',
      createdAt: new Date('2024-01-18T14:20:00Z'),
      updatedAt: new Date('2024-01-18T14:20:00Z'),
    },
    {
      id: 'msg-2-2',
      caseId: 'case-2',
      role: 'user',
      content: 'My landlord is refusing to return my security deposit and claiming I caused damage that I didn\'t cause.',
      messageType: 'answer',
      metadata: {
        questionId: 'q-dispute-nature',
        fieldType: 'textarea',
        isComplete: true,
      },
      createdAt: new Date('2024-01-18T14:22:00Z'),
      updatedAt: new Date('2024-01-18T14:22:00Z'),
    },
  ],
};

// ============================================================================
// Complete Sample Data
// ============================================================================

export const sampleData: LocalStorageData = {
  user: sampleUsers[0], // Jasmine as default user
  cases: sampleCases.filter(c => c.userId === sampleUsers[0].id),
  caseSteps: sampleCaseSteps,
  formAnswers: sampleFormAnswers,
  chatMessages: sampleChatMessages,
  lastSync: Date.now(),
  version: '1.0.0',
};

// ============================================================================
// Demo Scenarios
// ============================================================================

export const demoScenarios = {
  // New user with no cases
  newUser: {
    user: {
      id: 'demo-user',
      email: 'demo@fairform.com',
      name: 'Demo User',
      createdAt: new Date(),
      updatedAt: new Date(),
    },
    cases: [],
    caseSteps: {},
    formAnswers: {},
    chatMessages: {},
    lastSync: Date.now(),
    version: '1.0.0',
  },

  // User with one in-progress case
  singleCase: {
    user: sampleUsers[0],
    cases: [sampleCases[0]], // Employment discrimination case
    caseSteps: { 'case-1': sampleCaseSteps['case-1'] },
    formAnswers: { 'case-1': sampleFormAnswers['case-1'] },
    chatMessages: { 'case-1': sampleChatMessages['case-1'] },
    lastSync: Date.now(),
    version: '1.0.0',
  },

  // User with multiple cases in different states
  multipleCases: sampleData,

  // User with completed case
  completedCase: {
    user: sampleUsers[1],
    cases: [sampleCases[2]], // Completed custody case
    caseSteps: { 'case-3': sampleCaseSteps['case-3'] },
    formAnswers: {},
    chatMessages: {},
    lastSync: Date.now(),
    version: '1.0.0',
  },
};

// ============================================================================
// Utility Functions
// ============================================================================

export const getDemoScenario = (scenario: keyof typeof demoScenarios): LocalStorageData => {
  return demoScenarios[scenario];
};

export const getSampleUser = (index: number = 0): User => {
  return sampleUsers[index] || sampleUsers[0];
};

export const getSampleCase = (userId: string, index: number = 0): Case => {
  const userCases = sampleCases.filter(c => c.userId === userId);
  return userCases[index] || userCases[0];
};

export const getSampleCaseSteps = (caseId: string): CaseStep[] => {
  return sampleCaseSteps[caseId] || [];
};

export const getSampleFormAnswers = (caseId: string): FormAnswer[] => {
  return sampleFormAnswers[caseId] || [];
};

export const getSampleChatMessages = (caseId: string): ChatMessage[] => {
  return sampleChatMessages[caseId] || [];
};

// ============================================================================
// Export all fixtures
// ============================================================================

export default {
  users: sampleUsers,
  cases: sampleCases,
  caseSteps: sampleCaseSteps,
  formAnswers: sampleFormAnswers,
  chatMessages: sampleChatMessages,
  data: sampleData,
  scenarios: demoScenarios,
  getDemoScenario,
  getSampleUser,
  getSampleCase,
  getSampleCaseSteps,
  getSampleFormAnswers,
  getSampleChatMessages,
};
