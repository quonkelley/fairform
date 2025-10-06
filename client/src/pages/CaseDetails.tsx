/**
 * Case Details page - shows case journey and next steps
 */

import React from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Progress } from '@/components/ui/progress';
import { CheckCircle, Circle, ArrowRight, FileText, Clock, CheckSquare } from 'lucide-react';

const CaseDetails: React.FC = () => {
  // Mock data for now - will be replaced with React Query hooks
  const case_ = {
    id: 'case-1',
    title: 'Employment Discrimination Case',
    description: 'Seeking legal assistance for workplace discrimination based on gender and age.',
    status: 'in_progress',
    currentStep: 3,
    totalSteps: 5,
    progressPercentage: 60,
    createdAt: new Date('2024-01-15T11:00:00Z'),
    updatedAt: new Date('2024-01-20T16:30:00Z'),
  };

  const steps = [
    {
      id: 'step-1',
      title: 'Initial Information Gathering',
      description: 'Provide basic information about your employment situation',
      status: 'completed',
      isCurrent: false,
      isCompleted: true,
    },
    {
      id: 'step-2',
      title: 'Document Collection',
      description: 'Gather relevant documents and evidence',
      status: 'completed',
      isCurrent: false,
      isCompleted: true,
    },
    {
      id: 'step-3',
      title: 'Detailed Interview',
      description: 'Comprehensive interview about your discrimination experience',
      status: 'in_progress',
      isCurrent: true,
      isCompleted: false,
    },
    {
      id: 'step-4',
      title: 'Legal Review',
      description: 'Attorney review of your case and legal options',
      status: 'pending',
      isCurrent: false,
      isCompleted: false,
    },
    {
      id: 'step-5',
      title: 'Case Filing',
      description: 'File formal complaint or lawsuit if recommended',
      status: 'pending',
      isCurrent: false,
      isCompleted: false,
    },
  ];

  const nextSteps = [
    {
      id: 'next-1',
      title: 'Complete the detailed interview',
      description: 'Answer questions about your discrimination experience',
      isCompleted: false,
      estimatedTime: '15 minutes',
    },
    {
      id: 'next-2',
      title: 'Upload additional documents',
      description: 'Provide any performance reviews or communications',
      isCompleted: false,
      estimatedTime: '10 minutes',
    },
    {
      id: 'next-3',
      title: 'Review your case summary',
      description: 'Check that all information is accurate and complete',
      isCompleted: false,
      estimatedTime: '5 minutes',
    },
  ];

  const getStepIcon = (step: any) => {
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

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="container mx-auto px-4 py-8">
        {/* Header */}
        <div className="mb-8">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h1 className="text-3xl font-bold text-gray-900">{case_.title}</h1>
              <p className="text-gray-600 mt-2">{case_.description}</p>
            </div>
            <Badge className="bg-blue-100 text-blue-800">
              {case_.status === 'in_progress' ? 'In Progress' : case_.status}
            </Badge>
          </div>
          
          {/* Progress Overview */}
          <Card>
            <CardContent className="pt-6">
              <div className="flex items-center justify-between mb-4">
                <span className="text-sm font-medium text-gray-700">Overall Progress</span>
                <span className="text-sm text-gray-600">{case_.progressPercentage}%</span>
              </div>
              <Progress value={case_.progressPercentage} className="mb-2" />
              <div className="flex justify-between text-xs text-gray-500">
                <span>Step {case_.currentStep} of {case_.totalSteps}</span>
                <span>Updated {case_.updatedAt.toLocaleDateString()}</span>
              </div>
            </CardContent>
          </Card>
        </div>

        <div className="grid gap-8 lg:grid-cols-2">
          {/* Case Journey */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center">
                <FileText className="w-5 h-5 mr-2" />
                Case Journey
              </CardTitle>
              <CardDescription>
                Track your progress through each step of the legal process
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {steps.map((step, index) => (
                  <div key={step.id} className="flex items-start space-x-4">
                    <div className="flex-shrink-0 mt-1">
                      {getStepIcon(step)}
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center justify-between">
                        <h4 className={`text-sm font-medium ${getStepStatusColor(step.status)}`}>
                          {step.title}
                        </h4>
                        {step.isCurrent && (
                          <Badge variant="outline" className="text-blue-600 border-blue-600">
                            Current
                          </Badge>
                        )}
                      </div>
                      <p className="text-sm text-gray-600 mt-1">{step.description}</p>
                    </div>
                    {index < steps.length - 1 && (
                      <div className="absolute left-6 top-8 w-px h-8 bg-gray-200" />
                    )}
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Next Steps */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center">
                <CheckSquare className="w-5 h-5 mr-2" />
                Your Next Steps
              </CardTitle>
              <CardDescription>
                Actionable tasks to move your case forward
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {nextSteps.map((step) => (
                  <div key={step.id} className="flex items-start space-x-3 p-3 rounded-lg border border-gray-200 hover:border-gray-300 transition-colors">
                    <div className="flex-shrink-0 mt-1">
                      <Circle className="w-4 h-4 text-gray-400" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <h4 className="text-sm font-medium text-gray-900">{step.title}</h4>
                      <p className="text-sm text-gray-600 mt-1">{step.description}</p>
                      <div className="flex items-center mt-2 text-xs text-gray-500">
                        <Clock className="w-3 h-3 mr-1" />
                        {step.estimatedTime}
                      </div>
                    </div>
                    <Button variant="outline" size="sm">
                      Start
                    </Button>
                  </div>
                ))}
              </div>
              
              <div className="mt-6 pt-4 border-t border-gray-200">
                <Button className="w-full bg-primary hover:bg-primary-600 text-white">
                  <ArrowRight className="w-4 h-4 mr-2" />
                  Continue with Current Step
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
};

export default CaseDetails;
