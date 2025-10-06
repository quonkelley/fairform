/**
 * Case Details page - shows case journey and next steps
 */

import React, { useState, useEffect } from 'react';
import { useLocation, useRoute } from 'wouter';
import { useQuery } from '@tanstack/react-query';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Progress } from '@/components/ui/progress';
import { CheckCircle, Circle, ArrowRight, FileText, Clock, CheckSquare, ArrowLeft, Calendar, User } from 'lucide-react';
import { mockApi } from '@/lib/mockApi';
import { generateNextSteps } from '@/lib/caseJourneys';
import { useToast } from '@/hooks/use-toast';
import type { Case, CaseStep } from '@/types';

const CaseDetails: React.FC = () => {
  const [, setLocation] = useLocation();
  const { toast } = useToast();
  const [caseId, setCaseId] = useState<string>('');

  // Extract case ID from URL
  useEffect(() => {
    const pathname = window.location.pathname;
    const match = pathname.match(/\/cases\/([^\/]+)/);
    if (match && match[1]) {
      setCaseId(match[1]);
      console.log('CaseDetails - Extracted caseId from URL:', match[1]);
    } else {
      console.log('CaseDetails - No case ID found in URL:', pathname);
    }
  }, []);

  console.log('CaseDetails - caseId:', caseId);
  console.log('CaseDetails - window.location.pathname:', window.location.pathname);

  // Get case details
  const { data: case_, isLoading: isCaseLoading, error: caseError } = useQuery({
    queryKey: ['case', caseId],
    queryFn: async () => {
      console.log('Fetching case with ID:', caseId);
      const result = await mockApi.cases.getCaseById(caseId || '');
      console.log('Case fetch result:', result);
      return result;
    },
    enabled: !!caseId,
  });

  // Get case steps
  const { data: steps = [], isLoading: isStepsLoading } = useQuery({
    queryKey: ['caseSteps', caseId],
    queryFn: async () => {
      console.log('Fetching steps for case:', caseId);
      const result = await mockApi.steps.getCaseSteps(caseId || '');
      console.log('Steps fetch result:', result);
      return result;
    },
    enabled: !!caseId,
  });

  const getStepIcon = (step: CaseStep) => {
    if (step.isCompleted) {
      return <CheckCircle className="w-5 h-5 text-green-600" />;
    } else if (step.isCurrent) {
      return <Circle className="w-5 h-5 text-blue-600" />;
    } else {
      return <Circle className="w-5 h-5 text-gray-400" />;
    }
  };

  const getStepStatusColor = (status: string) => {
    switch (status) {
      case 'completed':
        return 'text-green-600';
      case 'in_progress':
        return 'text-blue-600';
      case 'pending':
        return 'text-gray-400';
      default:
        return 'text-gray-400';
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'completed':
        return 'bg-green-100 text-green-800 border-green-200';
      case 'in_progress':
        return 'bg-blue-100 text-blue-800 border-blue-200';
      case 'draft':
        return 'bg-gray-100 text-gray-800 border-gray-200';
      default:
        return 'bg-gray-100 text-gray-800 border-gray-200';
    }
  };

  const getStatusLabel = (status: string) => {
    switch (status) {
      case 'completed':
        return 'Completed';
      case 'in_progress':
        return 'In Progress';
      case 'draft':
        return 'Draft';
      default:
        return status;
    }
  };

  const getCaseTypeLabel = (caseType: string) => {
    switch (caseType) {
      case 'employment':
        return 'Employment';
      case 'housing':
        return 'Housing';
      case 'consumer':
        return 'Consumer Rights';
      case 'small_claims':
        return 'Small Claims';
      case 'contract':
        return 'Contract Dispute';
      case 'discrimination':
        return 'Discrimination';
      default:
        return 'Other';
    }
  };

  const formatDate = (date: Date | string) => {
    const dateObj = typeof date === 'string' ? new Date(date) : date;
    return new Intl.DateTimeFormat('en-US', {
      month: 'short',
      day: 'numeric',
      year: 'numeric',
    }).format(dateObj);
  };

  const handleContinueStep = () => {
    if (case_) {
      setLocation(`/cases/${case_.id}/form`);
    }
  };

  const handleBackToDashboard = () => {
    setLocation('/dashboard');
  };

  // Show loading state
  if (isCaseLoading || isStepsLoading) {
    return (
      <div className="min-h-screen bg-[#f6fbff] flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600 mx-auto mb-4"></div>
          <p className="text-gray-600">Loading case details...</p>
        </div>
      </div>
    );
  }

  // Show error state
  if (caseError || !case_) {
    console.log('Case error or not found:', { caseError, case_ });
    return (
      <div className="min-h-screen bg-[#f6fbff] flex items-center justify-center">
        <div className="text-center">
          <FileText className="w-12 h-12 text-red-500 mx-auto mb-4" />
          <h2 className="text-xl font-semibold text-gray-900 mb-2">Case not found</h2>
          <p className="text-gray-600 mb-4">The case you're looking for doesn't exist or has been removed.</p>
          <div className="mb-4">
            <p className="text-sm text-gray-500">Case ID: {caseId}</p>
            <p className="text-sm text-gray-500">Error: {caseError?.message || 'No case data'}</p>
          </div>
          <Button onClick={handleBackToDashboard}>
            <ArrowLeft className="w-4 h-4 mr-2" />
            Back to Dashboard
          </Button>
        </div>
      </div>
    );
  }

  // Get next steps (current step and upcoming steps)
  const currentStep = steps.find(step => step.isCurrent);
  
  // Generate realistic next steps based on case type and current progress
  const nextSteps = case_ ? generateNextSteps(case_.caseType, case_.currentStep) : [];
  
  // Simplified Case Journey: Show completed steps, current step, and next 2-3 steps
  const completedSteps = steps.filter(step => step.status === 'completed');
  const currentStepInJourney = steps.find(step => step.isCurrent);
  const upcomingSteps = steps.filter(step => step.status === 'pending').slice(0, 3); // Show next 3 steps max
  
  const journeySteps = [
    ...completedSteps,
    ...(currentStepInJourney ? [currentStepInJourney] : []),
    ...upcomingSteps
  ];

  return (
    <div className="min-h-screen bg-[#f6fbff]">
      {/* Header */}
      <header className="bg-white border-b border-[#dcebf8] px-4 py-4">
        <div className="max-w-6xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-4">
            <Button
              variant="ghost"
              size="sm"
              onClick={handleBackToDashboard}
              className="text-gray-600 hover:text-gray-900"
            >
              <ArrowLeft className="w-4 h-4 mr-2" />
              Back to Dashboard
            </Button>
            <div>
              <h1 className="text-2xl font-semibold text-[#0f1724]">{case_.title}</h1>
              <p className="text-gray-600 text-sm mt-1">
                {getCaseTypeLabel(case_.caseType)} • Created {formatDate(case_.createdAt)}
              </p>
            </div>
          </div>
          
          <div className="flex items-center gap-3">
            <Badge className={`${getStatusColor(case_.status)} flex items-center gap-1`}>
              {getStatusLabel(case_.status)}
            </Badge>
            <Button 
              onClick={handleContinueStep}
              className="bg-blue-600 hover:bg-blue-700 text-white"
            >
              <ArrowRight className="w-4 h-4 mr-2" />
              Continue Case
            </Button>
          </div>
        </div>
      </header>

      <main className="max-w-6xl mx-auto px-4 py-8">
        {/* Progress Overview */}
        <Card className="mb-8 border-[#dcebf8] bg-white">
          <CardContent className="pt-6">
            <div className="flex items-center justify-between mb-4">
              <div>
                <h3 className="text-lg font-semibold text-[#0f1724]">Case Progress</h3>
                <p className="text-gray-600 text-sm">Track your journey through the legal process</p>
              </div>
              <div className="text-right">
                <div className="text-2xl font-bold text-blue-600">{case_.progressPercentage}%</div>
                <div className="text-sm text-gray-600">Complete</div>
              </div>
            </div>
            <Progress value={case_.progressPercentage} className="mb-4" />
            <div className="flex justify-between text-sm text-gray-600">
              <span>Step {case_.currentStep} of {case_.totalSteps}</span>
              <span>Last updated {formatDate(case_.updatedAt)}</span>
            </div>
          </CardContent>
        </Card>

        <div className="grid gap-8 lg:grid-cols-2">
          {/* Case Journey */}
          <Card className="border-[#dcebf8] bg-white">
            <CardHeader>
              <CardTitle className="flex items-center text-[#0f1724]">
                <FileText className="w-5 h-5 mr-2 text-blue-600" />
                Case Journey
              </CardTitle>
              <CardDescription>
                Your progress through the legal process - showing completed, current, and upcoming steps
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-6">
                {journeySteps.map((step, index) => (
                  <div key={step.id} className="relative">
                    <div className="flex items-start space-x-4">
                      <div className="flex-shrink-0 mt-1">
                        {getStepIcon(step)}
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center justify-between mb-2">
                          <h4 className={`text-sm font-semibold ${getStepStatusColor(step.status)}`}>
                            {step.title}
                          </h4>
                          {step.isCurrent && (
                            <Badge variant="outline" className="text-blue-600 border-blue-600 text-xs">
                              Current
                            </Badge>
                          )}
                          {step.status === 'completed' && (
                            <Badge variant="outline" className="text-green-600 border-green-600 text-xs">
                              Complete
                            </Badge>
                          )}
                        </div>
                        <p className="text-sm text-gray-600 mb-2">{step.description}</p>
                        {step.estimatedTime && (
                          <div className="flex items-center text-xs text-gray-500">
                            <Clock className="w-3 h-3 mr-1" />
                            {step.estimatedTime}
                          </div>
                        )}
                      </div>
                    </div>
                    {/* Connecting line */}
                    {index < journeySteps.length - 1 && (
                      <div className="absolute left-6 top-8 w-px h-6 bg-gray-200" />
                    )}
                  </div>
                ))}
                
                {/* Show total progress if there are more steps */}
                {steps.length > journeySteps.length && (
                  <div className="pt-4 border-t border-gray-200">
                    <div className="flex items-center justify-center text-sm text-gray-500">
                      <span>+{steps.length - journeySteps.length} more steps in your legal process</span>
                    </div>
                  </div>
                )}
              </div>
            </CardContent>
          </Card>

          {/* Next Steps */}
          <Card className="border-[#dcebf8] bg-white">
            <CardHeader>
              <CardTitle className="flex items-center text-[#0f1724]">
                <CheckSquare className="w-5 h-5 mr-2 text-blue-600" />
                Your Next Steps
              </CardTitle>
              <CardDescription>
                Actionable tasks to move your case forward
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {nextSteps.length > 0 ? (
                  nextSteps.map((step) => (
                    <div key={step.id} className="flex items-start space-x-3 p-4 rounded-xl border border-gray-200 hover:border-blue-200 hover:bg-blue-50 transition-all duration-200">
                      <div className="flex-shrink-0 mt-1">
                        <Circle className="w-4 h-4 text-gray-400" />
                      </div>
                      <div className="flex-1 min-w-0">
                        <h4 className="text-sm font-semibold text-[#0f1724]">{step.title}</h4>
                        <p className="text-sm text-gray-600 mt-1">{step.description}</p>
                        {step.estimatedTime && (
                          <div className="flex items-center mt-2 text-xs text-gray-500">
                            <Clock className="w-3 h-3 mr-1" />
                            {step.estimatedTime}
                          </div>
                        )}
                      </div>
                      <Button 
                        variant="outline" 
                        size="sm"
                        className="text-blue-600 border-blue-200 hover:bg-blue-50"
                        onClick={() => setLocation(`/cases/${case_.id}/form`)}
                      >
                        Start
                      </Button>
                    </div>
                  ))
                ) : (
                  <div className="text-center py-8">
                    <CheckCircle className="w-12 h-12 text-green-500 mx-auto mb-4" />
                    <h3 className="text-lg font-semibold text-[#0f1724] mb-2">All Steps Complete!</h3>
                    <p className="text-gray-600">Your case has been processed successfully.</p>
                  </div>
                )}
              </div>
              
              {nextSteps.length > 0 && (
                <div className="mt-6 pt-4 border-t border-gray-200">
                  <Button 
                    onClick={handleContinueStep}
                    className="w-full bg-blue-600 hover:bg-blue-700 text-white"
                  >
                    <ArrowRight className="w-4 h-4 mr-2" />
                    Continue with Current Step
                  </Button>
                </div>
              )}
            </CardContent>
          </Card>
        </div>

        {/* Case Information */}
        {case_.description && (
          <Card className="mt-8 border-[#dcebf8] bg-white">
            <CardHeader>
              <CardTitle className="text-[#0f1724]">Case Information</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-gray-700 leading-relaxed">{case_.description}</p>
            </CardContent>
          </Card>
        )}
      </main>
    </div>
  );
};

export default CaseDetails;