/**
 * Case-Type-Specific Journey Templates
 * Provides realistic legal process steps for different case types
 */

import type { CaseStep, CaseType } from '../types';

// ============================================================================
// Employment Discrimination Journey
// ============================================================================

export const employmentJourney: CaseStep[] = [
  {
    id: 'emp-step-1',
    caseId: '',
    stepNumber: 1,
    title: 'File EEOC Complaint',
    description: 'Submit discrimination complaint to Equal Employment Opportunity Commission',
    stepType: 'form',
    status: 'completed',
    isCurrent: false,
    isCompleted: true,
    isRequired: true,
    estimatedTime: 30,
    instructions: [
      'Complete EEOC intake questionnaire online or in person',
      'Provide detailed description of discrimination incidents',
      'Submit supporting documentation (emails, performance reviews)',
      'File within 180 days of the discriminatory act'
    ],
    nextStepId: 'emp-step-2',
    createdAt: new Date(),
    updatedAt: new Date(),
  },
  {
    id: 'emp-step-2',
    caseId: '',
    stepNumber: 2,
    title: 'Agency Investigation',
    description: 'EEOC investigates your complaint and gathers evidence',
    stepType: 'review',
    status: 'in_progress',
    isCurrent: true,
    isCompleted: false,
    isRequired: true,
    estimatedTime: 60,
    instructions: [
      'Cooperate with EEOC investigator',
      'Provide additional evidence if requested',
      'Respond to employer\'s position statement',
      'Participate in fact-finding conference if scheduled'
    ],
    previousStepId: 'emp-step-1',
    nextStepId: 'emp-step-3',
    createdAt: new Date(),
    updatedAt: new Date(),
  },
  {
    id: 'emp-step-3',
    caseId: '',
    stepNumber: 3,
    title: 'Mediation/Conciliation',
    description: 'Attempt to resolve dispute through mediation with employer',
    stepType: 'meeting',
    status: 'pending',
    isCurrent: false,
    isCompleted: false,
    isRequired: true,
    estimatedTime: 45,
    instructions: [
      'Participate in mediation session with employer',
      'Consider settlement offers and negotiate terms',
      'Review proposed resolution agreement',
      'Sign settlement agreement if acceptable'
    ],
    previousStepId: 'emp-step-2',
    nextStepId: 'emp-step-4',
    createdAt: new Date(),
    updatedAt: new Date(),
  },
  {
    id: 'emp-step-4',
    caseId: '',
    stepNumber: 4,
    title: 'Right to Sue Letter',
    description: 'Receive notice from EEOC to file lawsuit in court',
    stepType: 'document',
    status: 'pending',
    isCurrent: false,
    isCompleted: false,
    isRequired: true,
    estimatedTime: 15,
    instructions: [
      'Receive Right to Sue letter from EEOC',
      'Review legal options with attorney',
      'Decide whether to proceed with lawsuit',
      'File lawsuit within 90 days if proceeding'
    ],
    previousStepId: 'emp-step-3',
    nextStepId: 'emp-step-5',
    createdAt: new Date(),
    updatedAt: new Date(),
  },
  {
    id: 'emp-step-5',
    caseId: '',
    stepNumber: 5,
    title: 'Court Filing',
    description: 'File discrimination lawsuit in federal or state court',
    stepType: 'submit',
    status: 'pending',
    isCurrent: false,
    isCompleted: false,
    isRequired: true,
    estimatedTime: 60,
    instructions: [
      'File complaint in appropriate federal or state court',
      'Serve notice to employer within required timeframe',
      'Begin discovery process to gather evidence',
      'Prepare for trial if case proceeds to court'
    ],
    previousStepId: 'emp-step-4',
    createdAt: new Date(),
    updatedAt: new Date(),
  },
];

// ============================================================================
// Housing Dispute Journey
// ============================================================================

export const housingJourney: CaseStep[] = [
  {
    id: 'housing-step-1',
    caseId: '',
    stepNumber: 1,
    title: 'Notice to Landlord',
    description: 'Send formal written notice to landlord about the dispute',
    stepType: 'document',
    status: 'in_progress',
    isCurrent: true,
    isCompleted: false,
    isRequired: true,
    estimatedTime: 30,
    instructions: [
      'Draft formal written notice describing the dispute',
      'Document specific issues (security deposit, repairs, etc.)',
      'Request resolution within reasonable timeframe',
      'Send via certified mail with return receipt'
    ],
    nextStepId: 'housing-step-2',
    createdAt: new Date(),
    updatedAt: new Date(),
  },
  {
    id: 'housing-step-2',
    caseId: '',
    stepNumber: 2,
    title: 'Documentation Gathering',
    description: 'Collect evidence and documentation to support your case',
    stepType: 'document',
    status: 'pending',
    isCurrent: false,
    isCompleted: false,
    isRequired: true,
    estimatedTime: 45,
    instructions: [
      'Gather lease agreement and any amendments',
      'Take photos of property condition (move-in and move-out)',
      'Collect witness statements from neighbors or roommates',
      'Compile all communication records with landlord'
    ],
    previousStepId: 'housing-step-1',
    nextStepId: 'housing-step-3',
    createdAt: new Date(),
    updatedAt: new Date(),
  },
  {
    id: 'housing-step-3',
    caseId: '',
    stepNumber: 3,
    title: 'Mediation Attempt',
    description: 'Attempt to resolve dispute through mediation or housing authority',
    stepType: 'meeting',
    status: 'pending',
    isCurrent: false,
    isCompleted: false,
    isRequired: true,
    estimatedTime: 60,
    instructions: [
      'Request mediation through local housing authority',
      'Prepare case presentation with evidence',
      'Participate in mediation session with landlord',
      'Negotiate settlement terms if possible'
    ],
    previousStepId: 'housing-step-2',
    nextStepId: 'housing-step-4',
    createdAt: new Date(),
    updatedAt: new Date(),
  },
  {
    id: 'housing-step-4',
    caseId: '',
    stepNumber: 4,
    title: 'Small Claims Court',
    description: 'File case in small claims court if mediation fails',
    stepType: 'submit',
    status: 'pending',
    isCurrent: false,
    isCompleted: false,
    isRequired: true,
    estimatedTime: 30,
    instructions: [
      'File complaint in small claims court',
      'Serve notice to landlord within required timeframe',
      'Prepare for court hearing with evidence',
      'Present case to judge and await decision'
    ],
    previousStepId: 'housing-step-3',
    createdAt: new Date(),
    updatedAt: new Date(),
  },
];

// ============================================================================
// Consumer Rights Journey
// ============================================================================

export const consumerJourney: CaseStep[] = [
  {
    id: 'consumer-step-1',
    caseId: '',
    stepNumber: 1,
    title: 'Complaint Documentation',
    description: 'Document the consumer rights violation with evidence',
    stepType: 'form',
    status: 'in_progress',
    isCurrent: true,
    isCompleted: false,
    isRequired: true,
    estimatedTime: 20,
    instructions: [
      'Document the specific consumer rights violation',
      'Gather purchase receipts, contracts, and warranties',
      'Record dates and details of all communications',
      'Identify applicable consumer protection laws'
    ],
    nextStepId: 'consumer-step-2',
    createdAt: new Date(),
    updatedAt: new Date(),
  },
  {
    id: 'consumer-step-2',
    caseId: '',
    stepNumber: 2,
    title: 'Company Contact',
    description: 'Contact company directly to resolve the dispute',
    stepType: 'communication',
    status: 'pending',
    isCurrent: false,
    isCompleted: false,
    isRequired: true,
    estimatedTime: 30,
    instructions: [
      'Send formal complaint letter to company',
      'Request specific resolution (refund, replacement, etc.)',
      'Set reasonable deadline for response',
      'Document all communications and responses'
    ],
    previousStepId: 'consumer-step-1',
    nextStepId: 'consumer-step-3',
    createdAt: new Date(),
    updatedAt: new Date(),
  },
  {
    id: 'consumer-step-3',
    caseId: '',
    stepNumber: 3,
    title: 'Regulatory Complaint',
    description: 'File complaint with appropriate regulatory agency',
    stepType: 'submit',
    status: 'pending',
    isCurrent: false,
    isCompleted: false,
    isRequired: true,
    estimatedTime: 45,
    instructions: [
      'File complaint with FTC or state consumer protection agency',
      'Provide detailed documentation of the violation',
      'Request investigation and enforcement action',
      'Follow up on complaint status regularly'
    ],
    previousStepId: 'consumer-step-2',
    nextStepId: 'consumer-step-4',
    createdAt: new Date(),
    updatedAt: new Date(),
  },
  {
    id: 'consumer-step-4',
    caseId: '',
    stepNumber: 4,
    title: 'Legal Action',
    description: 'Consider small claims court or class action lawsuit',
    stepType: 'submit',
    status: 'pending',
    isCurrent: false,
    isCompleted: false,
    isRequired: true,
    estimatedTime: 60,
    instructions: [
      'Evaluate legal options with consumer rights attorney',
      'File in small claims court if damages are under limit',
      'Consider joining class action lawsuit if available',
      'Prepare for court proceedings if necessary'
    ],
    previousStepId: 'consumer-step-3',
    createdAt: new Date(),
    updatedAt: new Date(),
  },
];

// ============================================================================
// Small Claims Journey
// ============================================================================

export const smallClaimsJourney: CaseStep[] = [
  {
    id: 'small-step-1',
    caseId: '',
    stepNumber: 1,
    title: 'Demand Letter',
    description: 'Send formal demand letter to the defendant',
    stepType: 'document',
    status: 'in_progress',
    isCurrent: true,
    isCompleted: false,
    isRequired: true,
    estimatedTime: 30,
    instructions: [
      'Draft formal demand letter stating your claim',
      'Include specific amount owed and deadline for payment',
      'Send via certified mail with return receipt',
      'Keep copies of all correspondence'
    ],
    nextStepId: 'small-step-2',
    createdAt: new Date(),
    updatedAt: new Date(),
  },
  {
    id: 'small-step-2',
    caseId: '',
    stepNumber: 2,
    title: 'Evidence Collection',
    description: 'Gather all evidence to support your claim',
    stepType: 'document',
    status: 'pending',
    isCurrent: false,
    isCompleted: false,
    isRequired: true,
    estimatedTime: 45,
    instructions: [
      'Collect contracts, invoices, and receipts',
      'Gather witness statements if applicable',
      'Take photos of damages or evidence',
      'Organize all documents chronologically'
    ],
    previousStepId: 'small-step-1',
    nextStepId: 'small-step-3',
    createdAt: new Date(),
    updatedAt: new Date(),
  },
  {
    id: 'small-step-3',
    caseId: '',
    stepNumber: 3,
    title: 'Court Filing',
    description: 'File complaint in small claims court',
    stepType: 'submit',
    status: 'pending',
    isCurrent: false,
    isCompleted: false,
    isRequired: true,
    estimatedTime: 30,
    instructions: [
      'Complete small claims court forms',
      'Pay filing fees and file complaint',
      'Serve notice to defendant within required timeframe',
      'Schedule court hearing date'
    ],
    previousStepId: 'small-step-2',
    nextStepId: 'small-step-4',
    createdAt: new Date(),
    updatedAt: new Date(),
  },
  {
    id: 'small-step-4',
    caseId: '',
    stepNumber: 4,
    title: 'Court Hearing',
    description: 'Attend court hearing and present your case',
    stepType: 'meeting',
    status: 'pending',
    isCurrent: false,
    isCompleted: false,
    isRequired: true,
    estimatedTime: 60,
    instructions: [
      'Prepare presentation of your case',
      'Bring all evidence and witnesses',
      'Attend court hearing on scheduled date',
      'Present case to judge and await decision'
    ],
    previousStepId: 'small-step-3',
    createdAt: new Date(),
    updatedAt: new Date(),
  },
];

// ============================================================================
// Contract Dispute Journey
// ============================================================================

export const contractJourney: CaseStep[] = [
  {
    id: 'contract-step-1',
    caseId: '',
    stepNumber: 1,
    title: 'Contract Review',
    description: 'Review contract terms and identify breach',
    stepType: 'form',
    status: 'in_progress',
    isCurrent: true,
    isCompleted: false,
    isRequired: true,
    estimatedTime: 30,
    instructions: [
      'Review contract terms and conditions',
      'Identify specific breach of contract',
      'Document how the breach caused damages',
      'Calculate monetary damages if applicable'
    ],
    nextStepId: 'contract-step-2',
    createdAt: new Date(),
    updatedAt: new Date(),
  },
  {
    id: 'contract-step-2',
    caseId: '',
    stepNumber: 2,
    title: 'Notice of Breach',
    description: 'Send formal notice of contract breach to other party',
    stepType: 'document',
    status: 'pending',
    isCurrent: false,
    isCompleted: false,
    isRequired: true,
    estimatedTime: 30,
    instructions: [
      'Draft formal notice of breach letter',
      'Specify the breach and required cure',
      'Set reasonable deadline for response',
      'Send via certified mail with return receipt'
    ],
    previousStepId: 'contract-step-1',
    nextStepId: 'contract-step-3',
    createdAt: new Date(),
    updatedAt: new Date(),
  },
  {
    id: 'contract-step-3',
    caseId: '',
    stepNumber: 3,
    title: 'Negotiation Attempt',
    description: 'Attempt to resolve dispute through negotiation',
    stepType: 'meeting',
    status: 'pending',
    isCurrent: false,
    isCompleted: false,
    isRequired: true,
    estimatedTime: 45,
    instructions: [
      'Schedule negotiation meeting with other party',
      'Prepare settlement proposal',
      'Participate in good faith negotiations',
      'Document all negotiation attempts'
    ],
    previousStepId: 'contract-step-2',
    nextStepId: 'contract-step-4',
    createdAt: new Date(),
    updatedAt: new Date(),
  },
  {
    id: 'contract-step-4',
    caseId: '',
    stepNumber: 4,
    title: 'Legal Action',
    description: 'File lawsuit if negotiation fails',
    stepType: 'submit',
    status: 'pending',
    isCurrent: false,
    isCompleted: false,
    isRequired: true,
    estimatedTime: 60,
    instructions: [
      'File breach of contract lawsuit',
      'Serve notice to defendant',
      'Begin discovery process',
      'Prepare for trial if necessary'
    ],
    previousStepId: 'contract-step-3',
    createdAt: new Date(),
    updatedAt: new Date(),
  },
];

// ============================================================================
// Discrimination Journey (General)
// ============================================================================

export const discriminationJourney: CaseStep[] = [
  {
    id: 'discrim-step-1',
    caseId: '',
    stepNumber: 1,
    title: 'Incident Documentation',
    description: 'Document discrimination incidents with evidence',
    stepType: 'form',
    status: 'in_progress',
    isCurrent: true,
    isCompleted: false,
    isRequired: true,
    estimatedTime: 30,
    instructions: [
      'Document specific incidents with dates and details',
      'Identify witnesses and gather statements',
      'Collect evidence of discrimination',
      'Record impact on your life and opportunities'
    ],
    nextStepId: 'discrim-step-2',
    createdAt: new Date(),
    updatedAt: new Date(),
  },
  {
    id: 'discrim-step-2',
    caseId: '',
    stepNumber: 2,
    title: 'Agency Complaint',
    description: 'File complaint with appropriate civil rights agency',
    stepType: 'submit',
    status: 'pending',
    isCurrent: false,
    isCompleted: false,
    isRequired: true,
    estimatedTime: 45,
    instructions: [
      'File complaint with EEOC, HUD, or state agency',
      'Provide detailed documentation of discrimination',
      'Request investigation and enforcement',
      'Follow up on complaint status'
    ],
    previousStepId: 'discrim-step-1',
    nextStepId: 'discrim-step-3',
    createdAt: new Date(),
    updatedAt: new Date(),
  },
  {
    id: 'discrim-step-3',
    caseId: '',
    stepNumber: 3,
    title: 'Legal Consultation',
    description: 'Consult with civil rights attorney',
    stepType: 'meeting',
    status: 'pending',
    isCurrent: false,
    isCompleted: false,
    isRequired: true,
    estimatedTime: 60,
    instructions: [
      'Research and contact civil rights attorneys',
      'Prepare case summary for attorney review',
      'Discuss legal options and potential outcomes',
      'Decide whether to proceed with legal action'
    ],
    previousStepId: 'discrim-step-2',
    nextStepId: 'discrim-step-4',
    createdAt: new Date(),
    updatedAt: new Date(),
  },
  {
    id: 'discrim-step-4',
    caseId: '',
    stepNumber: 4,
    title: 'Legal Action',
    description: 'File lawsuit if recommended by attorney',
    stepType: 'submit',
    status: 'pending',
    isCurrent: false,
    isCompleted: false,
    isRequired: true,
    estimatedTime: 60,
    instructions: [
      'File discrimination lawsuit in appropriate court',
      'Serve notice to defendant',
      'Begin discovery process',
      'Prepare for trial if case proceeds'
    ],
    previousStepId: 'discrim-step-3',
    createdAt: new Date(),
    updatedAt: new Date(),
  },
];

// ============================================================================
// Journey Templates by Case Type
// ============================================================================

export const journeyTemplates: Record<CaseType, CaseStep[]> = {
  employment: employmentJourney,
  housing: housingJourney,
  consumer: consumerJourney,
  small_claims: smallClaimsJourney,
  contract: contractJourney,
  discrimination: discriminationJourney,
  other: employmentJourney, // Default to employment journey for 'other' cases
};

// ============================================================================
// Utility Functions
// ============================================================================

/**
 * Get journey template for a specific case type
 */
export const getJourneyTemplate = (caseType: CaseType): CaseStep[] => {
  return journeyTemplates[caseType] || employmentJourney;
};

/**
 * Generate personalized journey for a specific case
 */
export const generateCaseJourney = (caseId: string, caseType: CaseType, currentStep: number = 1): CaseStep[] => {
  const template = getJourneyTemplate(caseType);
  
  return template.map((step, index) => ({
    ...step,
    caseId,
    stepNumber: index + 1,
    status: index < currentStep - 1 ? 'completed' : 
            index === currentStep - 1 ? 'in_progress' : 'pending',
    isCurrent: index === currentStep - 1,
    isCompleted: index < currentStep - 1,
  }));
};

/**
 * Get next steps for a specific case based on current progress
 */
export const getNextSteps = (caseType: CaseType, currentStep: number): CaseStep[] => {
  const template = getJourneyTemplate(caseType);
  const currentStepIndex = currentStep - 1;
  
  // Return current step and next 2 steps
  return template.slice(currentStepIndex, currentStepIndex + 3).map((step, index) => ({
    ...step,
    stepNumber: currentStep + index,
    status: index === 0 ? 'in_progress' : 'pending',
    isCurrent: index === 0,
    isCompleted: false,
  }));
};

// ============================================================================
// Next Steps Templates by Case Type
// ============================================================================

/**
 * Generate realistic next steps based on case type and current progress
 */
export const generateNextSteps = (caseType: CaseType, currentStep: number): CaseStep[] => {
  const nextSteps: CaseStep[] = [];
  
  switch (caseType) {
    case 'employment':
      nextSteps.push(...getEmploymentNextSteps(currentStep));
      break;
    case 'housing':
      nextSteps.push(...getHousingNextSteps(currentStep));
      break;
    case 'consumer':
      nextSteps.push(...getConsumerNextSteps(currentStep));
      break;
    case 'small_claims':
      nextSteps.push(...getSmallClaimsNextSteps(currentStep));
      break;
    case 'contract':
      nextSteps.push(...getContractNextSteps(currentStep));
      break;
    case 'discrimination':
      nextSteps.push(...getDiscriminationNextSteps(currentStep));
      break;
    default:
      nextSteps.push(...getEmploymentNextSteps(currentStep));
  }
  
  return nextSteps;
};

/**
 * Employment case next steps
 */
const getEmploymentNextSteps = (currentStep: number): CaseStep[] => {
  const steps: CaseStep[] = [];
  
  if (currentStep === 1) {
    steps.push({
      id: 'emp-next-1',
      caseId: '',
      stepNumber: 1,
      title: 'Gather Employment Documents',
      description: 'Collect pay stubs, performance reviews, and employment records',
      stepType: 'document',
      status: 'in_progress',
      isCurrent: true,
      isCompleted: false,
      isRequired: true,
      estimatedTime: 30,
      instructions: [
        'Gather pay stubs for the last 6 months',
        'Collect performance reviews and evaluations',
        'Print employment contract and any amendments',
        'Save emails and communications with HR'
      ],
      createdAt: new Date(),
      updatedAt: new Date(),
    });
  }
  
  if (currentStep <= 2) {
    steps.push({
      id: 'emp-next-2',
      caseId: '',
      stepNumber: 2,
      title: 'Document Discrimination Incidents',
      description: 'Record specific incidents with dates, witnesses, and details',
      stepType: 'form',
      status: currentStep === 2 ? 'in_progress' : 'pending',
      isCurrent: currentStep === 2,
      isCompleted: false,
      isRequired: true,
      estimatedTime: 45,
      instructions: [
        'Write detailed descriptions of each incident',
        'Record dates, times, and locations',
        'Identify witnesses and their contact information',
        'Note the impact on your work and career'
      ],
      createdAt: new Date(),
      updatedAt: new Date(),
    });
  }
  
  if (currentStep <= 3) {
    steps.push({
      id: 'emp-next-3',
      caseId: '',
      stepNumber: 3,
      title: 'Prepare EEOC Complaint',
      description: 'Draft and prepare your discrimination complaint',
      stepType: 'form',
      status: currentStep === 3 ? 'in_progress' : 'pending',
      isCurrent: currentStep === 3,
      isCompleted: false,
      isRequired: true,
      estimatedTime: 60,
      instructions: [
        'Complete EEOC intake questionnaire',
        'Draft detailed complaint description',
        'Attach supporting documentation',
        'Review and submit complaint'
      ],
      createdAt: new Date(),
      updatedAt: new Date(),
    });
  }
  
  return steps;
};

/**
 * Housing case next steps
 */
const getHousingNextSteps = (currentStep: number): CaseStep[] => {
  const steps: CaseStep[] = [];
  
  if (currentStep === 1) {
    steps.push({
      id: 'housing-next-1',
      caseId: '',
      stepNumber: 1,
      title: 'Document Property Condition',
      description: 'Take photos and document the current state of the property',
      stepType: 'document',
      status: 'in_progress',
      isCurrent: true,
      isCompleted: false,
      isRequired: true,
      estimatedTime: 30,
      instructions: [
        'Take photos of all rooms and common areas',
        'Document any existing damage or issues',
        'Record move-in and move-out dates',
        'Save photos with timestamps'
      ],
      createdAt: new Date(),
      updatedAt: new Date(),
    });
  }
  
  if (currentStep <= 2) {
    steps.push({
      id: 'housing-next-2',
      caseId: '',
      stepNumber: 2,
      title: 'Gather Lease Documents',
      description: 'Collect lease agreement, amendments, and communication records',
      stepType: 'document',
      status: currentStep === 2 ? 'in_progress' : 'pending',
      isCurrent: currentStep === 2,
      isCompleted: false,
      isRequired: true,
      estimatedTime: 20,
      instructions: [
        'Locate original lease agreement',
        'Find any lease amendments or addendums',
        'Print all email communications with landlord',
        'Save text messages and phone call records'
      ],
      createdAt: new Date(),
      updatedAt: new Date(),
    });
  }
  
  return steps;
};

/**
 * Consumer case next steps
 */
const getConsumerNextSteps = (currentStep: number): CaseStep[] => {
  const steps: CaseStep[] = [];
  
  if (currentStep === 1) {
    steps.push({
      id: 'consumer-next-1',
      caseId: '',
      stepNumber: 1,
      title: 'Gather Purchase Records',
      description: 'Collect receipts, contracts, and warranty information',
      stepType: 'document',
      status: 'in_progress',
      isCurrent: true,
      isCompleted: false,
      isRequired: true,
      estimatedTime: 25,
      instructions: [
        'Find original purchase receipt or invoice',
        'Locate product warranty and return policy',
        'Save all communication with the company',
        'Document the specific problem or defect'
      ],
      createdAt: new Date(),
      updatedAt: new Date(),
    });
  }
  
  if (currentStep <= 2) {
    steps.push({
      id: 'consumer-next-2',
      caseId: '',
      stepNumber: 2,
      title: 'Contact Company Customer Service',
      description: 'Attempt to resolve the issue directly with the company',
      stepType: 'communication',
      status: currentStep === 2 ? 'in_progress' : 'pending',
      isCurrent: currentStep === 2,
      isCompleted: false,
      isRequired: true,
      estimatedTime: 30,
      instructions: [
        'Call customer service and explain the issue',
        'Request specific resolution (refund, replacement, repair)',
        'Document the conversation and any promises made',
        'Follow up in writing if needed'
      ],
      createdAt: new Date(),
      updatedAt: new Date(),
    });
  }
  
  return steps;
};

/**
 * Small claims case next steps
 */
const getSmallClaimsNextSteps = (currentStep: number): CaseStep[] => {
  const steps: CaseStep[] = [];
  
  if (currentStep === 1) {
    steps.push({
      id: 'small-next-1',
      caseId: '',
      stepNumber: 1,
      title: 'Send Demand Letter',
      description: 'Send formal demand letter to the defendant',
      stepType: 'document',
      status: 'in_progress',
      isCurrent: true,
      isCompleted: false,
      isRequired: true,
      estimatedTime: 30,
      instructions: [
        'Draft formal demand letter stating your claim',
        'Include specific amount owed and payment deadline',
        'Send via certified mail with return receipt',
        'Keep copies of all correspondence'
      ],
      createdAt: new Date(),
      updatedAt: new Date(),
    });
  }
  
  if (currentStep <= 2) {
    steps.push({
      id: 'small-next-2',
      caseId: '',
      stepNumber: 2,
      title: 'Gather Evidence',
      description: 'Collect all documents and evidence to support your claim',
      stepType: 'document',
      status: currentStep === 2 ? 'in_progress' : 'pending',
      isCurrent: currentStep === 2,
      isCompleted: false,
      isRequired: true,
      estimatedTime: 45,
      instructions: [
        'Collect contracts, invoices, and receipts',
        'Gather witness statements if applicable',
        'Take photos of damages or evidence',
        'Organize all documents chronologically'
      ],
      createdAt: new Date(),
      updatedAt: new Date(),
    });
  }
  
  return steps;
};

/**
 * Contract dispute next steps
 */
const getContractNextSteps = (currentStep: number): CaseStep[] => {
  const steps: CaseStep[] = [];
  
  if (currentStep === 1) {
    steps.push({
      id: 'contract-next-1',
      caseId: '',
      stepNumber: 1,
      title: 'Review Contract Terms',
      description: 'Carefully review the contract to identify the breach',
      stepType: 'form',
      status: 'in_progress',
      isCurrent: true,
      isCompleted: false,
      isRequired: true,
      estimatedTime: 30,
      instructions: [
        'Read through the entire contract carefully',
        'Identify specific terms that were breached',
        'Document how the breach caused damages',
        'Calculate monetary damages if applicable'
      ],
      createdAt: new Date(),
      updatedAt: new Date(),
    });
  }
  
  if (currentStep <= 2) {
    steps.push({
      id: 'contract-next-2',
      caseId: '',
      stepNumber: 2,
      title: 'Send Notice of Breach',
      description: 'Send formal notice of contract breach to the other party',
      stepType: 'document',
      status: currentStep === 2 ? 'in_progress' : 'pending',
      isCurrent: currentStep === 2,
      isCompleted: false,
      isRequired: true,
      estimatedTime: 30,
      instructions: [
        'Draft formal notice of breach letter',
        'Specify the breach and required cure',
        'Set reasonable deadline for response',
        'Send via certified mail with return receipt'
      ],
      createdAt: new Date(),
      updatedAt: new Date(),
    });
  }
  
  return steps;
};

/**
 * Discrimination case next steps
 */
const getDiscriminationNextSteps = (currentStep: number): CaseStep[] => {
  const steps: CaseStep[] = [];
  
  if (currentStep === 1) {
    steps.push({
      id: 'discrim-next-1',
      caseId: '',
      stepNumber: 1,
      title: 'Document Discrimination Incidents',
      description: 'Record specific incidents with dates, witnesses, and details',
      stepType: 'form',
      status: 'in_progress',
      isCurrent: true,
      isCompleted: false,
      isRequired: true,
      estimatedTime: 45,
      instructions: [
        'Write detailed descriptions of each incident',
        'Record dates, times, and locations',
        'Identify witnesses and their contact information',
        'Note the impact on your life and opportunities'
      ],
      createdAt: new Date(),
      updatedAt: new Date(),
    });
  }
  
  if (currentStep <= 2) {
    steps.push({
      id: 'discrim-next-2',
      caseId: '',
      stepNumber: 2,
      title: 'Gather Supporting Evidence',
      description: 'Collect documents and evidence to support your discrimination claim',
      stepType: 'document',
      status: currentStep === 2 ? 'in_progress' : 'pending',
      isCurrent: currentStep === 2,
      isCompleted: false,
      isRequired: true,
      estimatedTime: 30,
      instructions: [
        'Collect any written communications',
        'Gather witness statements',
        'Save photos or videos if applicable',
        'Document any previous complaints or reports'
      ],
      createdAt: new Date(),
      updatedAt: new Date(),
    });
  }
  
  return steps;
};
