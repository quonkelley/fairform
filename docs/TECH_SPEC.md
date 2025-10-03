# FairForm Technical Specification

## Overview
Frontend-first MVP implementation using mocked data and local persistence. Designed for easy backend swap later.

## Browser Support
- **Target:** Modern evergreen browsers (Chrome 90+, Firefox 88+, Safari 14+, Edge 90+)
- **Features:** ES2020, CSS Grid, Flexbox, CSS Custom Properties
- **No polyfills** for MVP; graceful degradation acceptable

## Architecture

### Frontend Stack
- **Framework:** React 18 + TypeScript
- **Build:** Vite
- **Styling:** Tailwind CSS + shadcn/ui components
- **Routing:** React Router v6
- **State:** React Query for server state, React state for UI
- **Forms:** React Hook Form + Zod validation

### Project Structure
```
client/src/
├── pages/           # Route components
├── components/      # Reusable UI components
│   ├── ui/         # shadcn/ui primitives
│   └── domain/     # Business logic components
├── lib/            # Utilities and API layer
├── hooks/          # Custom React hooks
└── types/          # TypeScript definitions
```

## Data Models

### Core Types (align with `shared/schema.ts`)
```typescript
interface User {
  id: string;
  email: string;
  name: string;
  createdAt: Date;
}

interface Case {
  id: string;
  userId: string;
  title: string;
  status: 'draft' | 'in_progress' | 'completed';
  caseType: string;
  createdAt: Date;
  updatedAt: Date;
  currentStep: number;
  totalSteps: number;
}

interface CaseStep {
  id: string;
  caseId: string;
  stepNumber: number;
  title: string;
  description: string;
  isCompleted: boolean;
  isCurrent: boolean;
}

interface FormAnswer {
  id: string;
  caseId: string;
  questionId: string;
  answer: string;
  createdAt: Date;
}
```

## Mock API Contract

### Authentication
```typescript
// Mock implementations return Promises
signup(email: string, password: string, name: string): Promise<User>
login(email: string, password: string): Promise<User>
logout(): Promise<void>
getCurrentUser(): Promise<User | null>
```

### Cases
```typescript
getCases(userId: string): Promise<Case[]>
getCaseById(caseId: string): Promise<Case>
createCase(userId: string, caseData: CreateCaseRequest): Promise<Case>
updateCase(caseId: string, updates: Partial<Case>): Promise<Case>
```

### Case Steps
```typescript
getCaseSteps(caseId: string): Promise<CaseStep[]>
updateStepStatus(stepId: string, isCompleted: boolean): Promise<CaseStep>
```

### Form Filling
```typescript
getFormAnswers(caseId: string): Promise<FormAnswer[]>
saveFormAnswer(caseId: string, questionId: string, answer: string): Promise<FormAnswer>
postChatMessage(caseId: string, message: string): Promise<ChatResponse>
```

## Persistence Strategy

### In-Memory Store
- Primary data store during session
- Optimistic updates for immediate UI feedback
- Automatic sync to localStorage on changes

### localStorage Schema
```typescript
interface LocalStorageData {
  user: User | null;
  cases: Case[];
  caseSteps: Record<string, CaseStep[]>;
  formAnswers: Record<string, FormAnswer[]>;
  lastSync: number;
}
```

### Hydration Strategy
1. On app load: hydrate from localStorage
2. On data changes: debounced save to localStorage
3. On page refresh: restore from localStorage
4. Clear localStorage on logout

## Component Architecture

### Page Components
- `Register.tsx` - Sign up/login form
- `Dashboard.tsx` - Cases list + empty state
- `CaseDetails.tsx` - Case journey + next steps
- `FormFill.tsx` - Chat interface for form filling

### Domain Components
- `CaseList` - Displays user cases
- `CaseJourney` - Visual progress tracker
- `NextSteps` - Actionable task list
- `ChatInterface` - Form filling conversation
- `CaseForm` - New case creation

### UI Components
- Reuse existing `components/ui/*` from shadcn
- Extend with domain-specific variants as needed

## State Management

### React Query Configuration
```typescript
// Query keys for consistent caching
const queryKeys = {
  user: ['user'],
  cases: ['cases'],
  case: (id: string) => ['case', id],
  caseSteps: (id: string) => ['caseSteps', id],
  formAnswers: (id: string) => ['formAnswers', id],
};
```

### Optimistic Updates
- Case creation: immediately show in list
- Step completion: update progress bar
- Form answers: save to local state first

## UX Behaviors

### Loading States
- Skeleton loaders for lists
- Spinner for form submissions
- Progressive loading for chat

### Error Handling
- Toast notifications for errors
- Retry mechanisms for failed requests
- Graceful fallbacks for missing data

### Form Validation
- Real-time validation with React Hook Form
- Zod schemas for type safety
- Clear error messages per field

### Empty States
- Dashboard: "Start your first case" CTA
- Case list: "No cases yet" with create button
- Chat: "Ask me anything about your case"

## Responsive Design

### Breakpoints (Tailwind)
- `sm`: 640px (mobile landscape)
- `md`: 768px (tablet)
- `lg`: 1024px (desktop)
- `xl`: 1280px (large desktop)

### Layout Strategy
- Mobile-first approach
- Stack components vertically on small screens
- Sidebar navigation on desktop
- Touch-friendly tap targets (44px minimum)

## Accessibility

### Standards
- WCAG 2.1 AA compliance target
- Keyboard navigation support
- Screen reader compatibility
- Color contrast ratios

### Implementation
- Semantic HTML structure
- ARIA labels and roles
- Focus management
- Skip links for navigation

## Performance

### Code Splitting
- Route-based splitting with React.lazy
- Component-level splitting for large features
- Dynamic imports for heavy dependencies

### Optimization
- Image optimization with next/image
- Bundle analysis and tree shaking
- Memoization for expensive calculations

## Backend Swap Plan

### API Interface Consistency
- Mock functions mirror exact server endpoints
- Same request/response shapes
- Identical error handling patterns
- Authentication header strategy

### Migration Steps
1. Replace mock API imports
2. Add real authentication headers
3. Update error handling for network issues
4. Add retry logic for failed requests
5. Implement proper loading states

### Environment Configuration
```typescript
// Environment-based API selection
const apiClient = process.env.NODE_ENV === 'development' 
  ? mockApi 
  : realApi;
```

## Testing Strategy

### Unit Tests
- Component rendering tests
- Hook behavior tests
- Utility function tests

### Integration Tests
- User flow testing
- API contract validation
- Error scenario handling

### Manual Testing Checklist
- [ ] Register new user
- [ ] Create first case
- [ ] Navigate case details
- [ ] Complete form filling flow
- [ ] Resume saved progress
- [ ] Mobile responsiveness
- [ ] Keyboard navigation

## Security Considerations (Future)

### Authentication
- JWT token storage strategy
- Refresh token rotation
- Secure logout implementation

### Data Protection
- Input sanitization
- XSS prevention
- CSRF protection

### Privacy
- No PII in logs
- Secure data transmission
- Data retention policies

## Deployment Considerations

### Build Optimization
- Production bundle analysis
- Asset optimization
- CDN strategy for static assets

### Environment Variables
```bash
VITE_API_BASE_URL=
VITE_APP_NAME=FairForm
VITE_APP_VERSION=
```

## Future Enhancements

### Phase 2 Features
- Real authentication backend
- Database persistence
- AI chat integration
- File upload support
- Email notifications

### Scalability
- API rate limiting
- Caching strategies
- Performance monitoring
- Error tracking
