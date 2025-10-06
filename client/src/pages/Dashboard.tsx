/**
 * Dashboard page - displays user's cases and provides navigation
 */

import React, { useState, useEffect } from 'react';
import { useLocation } from 'wouter';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Plus, FileText, Calendar, Clock, ArrowRight, CheckCircle, Circle, AlertCircle } from 'lucide-react';
import { mockApi } from '@/lib/mockApi';
import { useToast } from '@/hooks/use-toast';
import type { Case, CreateCaseRequest, CaseType } from '@/types';

const Dashboard: React.FC = () => {
  const [, setLocation] = useLocation();
  const { toast } = useToast();
  const queryClient = useQueryClient();
  const [isCreateCaseOpen, setIsCreateCaseOpen] = useState(false);
  const [newCaseData, setNewCaseData] = useState<CreateCaseRequest>({
    title: '',
    description: '',
    caseType: 'employment',
  });

  // Get current user with loading state
  const { data: currentUser, isLoading: isUserLoading, error: userError } = useQuery({
    queryKey: ['currentUser'],
    queryFn: () => mockApi.auth.getCurrentUser(),
  });

  // Get user's cases (only when user is loaded)
  const { data: cases = [], isLoading: isCasesLoading, error: casesError } = useQuery({
    queryKey: ['cases', currentUser?.id],
    queryFn: () => mockApi.cases.getCases(currentUser?.id || ''),
    enabled: !!currentUser?.id, // Only run when user exists
  });

  // Create new case mutation
  const createCaseMutation = useMutation({
    mutationFn: (data: CreateCaseRequest) => 
      mockApi.cases.createCase(currentUser?.id || '', data),
    onSuccess: (newCase) => {
      console.log('Case created successfully:', newCase);
      queryClient.invalidateQueries({ queryKey: ['cases'] });
      toast({
        title: 'Case created successfully!',
        description: `${newCase.title} has been added to your dashboard.`,
      });
      setIsCreateCaseOpen(false);
      setNewCaseData({ title: '', description: '', caseType: 'employment' });
    },
    onError: (error) => {
      console.error('Failed to create case:', error);
      toast({
        title: 'Failed to create case',
        description: error instanceof Error ? error.message : 'Please try again.',
        variant: 'destructive',
      });
    },
  });

  const handleCreateCase = () => {
    if (!newCaseData.title.trim()) {
      toast({
        title: 'Title required',
        description: 'Please enter a case title.',
        variant: 'destructive',
      });
      return;
    }
    console.log('Creating case with data:', newCaseData);
    createCaseMutation.mutate(newCaseData);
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

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'completed':
        return <CheckCircle className="w-4 h-4" />;
      case 'in_progress':
        return <Clock className="w-4 h-4" />;
      case 'draft':
        return <Circle className="w-4 h-4" />;
      default:
        return <AlertCircle className="w-4 h-4" />;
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

  const getCaseTypeLabel = (caseType: CaseType) => {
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

  // Show loading state while user is being fetched
  if (isUserLoading) {
    return (
      <div className="min-h-screen bg-[#f6fbff] flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600 mx-auto mb-4"></div>
          <p className="text-gray-600">Loading your dashboard...</p>
        </div>
      </div>
    );
  }

  // Show error state if user loading failed
  if (userError) {
    return (
      <div className="min-h-screen bg-[#f6fbff] flex items-center justify-center">
        <div className="text-center">
          <AlertCircle className="w-12 h-12 text-red-500 mx-auto mb-4" />
          <h2 className="text-xl font-semibold text-gray-900 mb-2">Failed to load user data</h2>
          <p className="text-gray-600 mb-4">There was an error loading your account information.</p>
          <Button onClick={() => window.location.reload()}>
            Try Again
          </Button>
        </div>
      </div>
    );
  }

  // Show loading state while cases are being fetched (after user is loaded)
  if (isCasesLoading) {
    return (
      <div className="min-h-screen bg-[#f6fbff]">
        {/* Header */}
        <header className="bg-white border-b border-[#dcebf8] px-4 py-4">
          <div className="max-w-6xl mx-auto flex items-center justify-between">
            <div>
              <h1 className="text-2xl font-semibold text-[#0f1724]">My Cases</h1>
              <p className="text-gray-600 text-sm mt-1">Loading your cases...</p>
            </div>
          </div>
        </header>

        <main className="max-w-6xl mx-auto px-4 py-8">
          <div className="flex items-center justify-center py-16">
            <div className="text-center">
              <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600 mx-auto mb-4"></div>
              <p className="text-gray-600">Loading your cases...</p>
            </div>
          </div>
        </main>
      </div>
    );
  }

  // Show error state if cases loading failed
  if (casesError) {
    return (
      <div className="min-h-screen bg-[#f6fbff]">
        {/* Header */}
        <header className="bg-white border-b border-[#dcebf8] px-4 py-4">
          <div className="max-w-6xl mx-auto flex items-center justify-between">
            <div>
              <h1 className="text-2xl font-semibold text-[#0f1724]">My Cases</h1>
              <p className="text-gray-600 text-sm mt-1">Error loading cases</p>
            </div>
          </div>
        </header>

        <main className="max-w-6xl mx-auto px-4 py-8">
          <div className="flex items-center justify-center py-16">
            <div className="text-center">
              <AlertCircle className="w-12 h-12 text-red-500 mx-auto mb-4" />
              <h2 className="text-xl font-semibold text-gray-900 mb-2">Failed to load cases</h2>
              <p className="text-gray-600 mb-4">There was an error loading your cases.</p>
              <Button onClick={() => window.location.reload()}>
                Try Again
              </Button>
            </div>
          </div>
        </main>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#f6fbff]">
      {/* Header */}
      <header className="bg-white border-b border-[#dcebf8] px-4 py-4">
        <div className="max-w-6xl mx-auto flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-semibold text-[#0f1724]">My Cases</h1>
            <p className="text-gray-600 text-sm mt-1">
              {cases.length > 0 
                ? `${cases.length} case${cases.length === 1 ? '' : 's'} in progress`
                : 'No cases yet'
              }
            </p>
          </div>
          
          {/* Start New Case Button */}
          <Dialog open={isCreateCaseOpen} onOpenChange={setIsCreateCaseOpen}>
            <DialogTrigger asChild>
              <Button className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-2 rounded-xl">
                <Plus className="w-4 h-4 mr-2" />
                Start New Case
              </Button>
            </DialogTrigger>
            <DialogContent className="sm:max-w-md">
              <DialogHeader>
                <DialogTitle>Create New Case</DialogTitle>
                <DialogDescription>
                  Start a new legal case to get personalized guidance and support.
                </DialogDescription>
              </DialogHeader>
              <div className="space-y-4">
                <div>
                  <Label htmlFor="title">Case Title</Label>
                  <Input
                    id="title"
                    placeholder="e.g., Employment Discrimination Case"
                    value={newCaseData.title}
                    onChange={(e) => setNewCaseData({ ...newCaseData, title: e.target.value })}
                  />
                </div>
                <div>
                  <Label htmlFor="caseType">Case Type</Label>
                  <Select 
                    value={newCaseData.caseType} 
                    onValueChange={(value: CaseType) => setNewCaseData({ ...newCaseData, caseType: value })}
                  >
                    <SelectTrigger>
                      <SelectValue placeholder="Select case type" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="employment">Employment</SelectItem>
                      <SelectItem value="housing">Housing</SelectItem>
                      <SelectItem value="consumer">Consumer Rights</SelectItem>
                      <SelectItem value="small_claims">Small Claims</SelectItem>
                      <SelectItem value="contract">Contract Dispute</SelectItem>
                      <SelectItem value="discrimination">Discrimination</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div>
                  <Label htmlFor="description">Description (Optional)</Label>
                  <Textarea
                    id="description"
                    placeholder="Brief description of your case..."
                    value={newCaseData.description}
                    onChange={(e) => setNewCaseData({ ...newCaseData, description: e.target.value })}
                    rows={3}
                  />
                </div>
                <div className="flex gap-2 pt-4">
                  <Button 
                    variant="outline" 
                    onClick={() => setIsCreateCaseOpen(false)}
                    className="flex-1"
                  >
                    Cancel
                  </Button>
                  <Button 
                    onClick={handleCreateCase}
                    disabled={createCaseMutation.isPending}
                    className="flex-1 bg-blue-600 hover:bg-blue-700"
                  >
                    {createCaseMutation.isPending ? 'Creating...' : 'Create Case'}
                  </Button>
                </div>
              </div>
            </DialogContent>
          </Dialog>
        </div>
      </header>

      <main className="max-w-6xl mx-auto px-4 py-8">
        {cases.length > 0 ? (
          /* Cases List */
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {cases.map((case_) => (
              <Card 
                key={case_.id} 
                className="hover:shadow-lg transition-all duration-200 cursor-pointer border-[#dcebf8] bg-white"
                onClick={() => setLocation(`/cases/${case_.id}`)}
              >
                <CardHeader className="pb-3">
                  <div className="flex items-start justify-between">
                    <CardTitle className="text-lg font-semibold text-[#0f1724] line-clamp-2">
                      {case_.title}
                    </CardTitle>
                    <Badge className={`${getStatusColor(case_.status)} flex items-center gap-1`}>
                      {getStatusIcon(case_.status)}
                      {getStatusLabel(case_.status)}
                    </Badge>
                  </div>
                  <CardDescription className="text-sm text-gray-600">
                    {getCaseTypeLabel(case_.caseType)} • Updated {formatDate(case_.updatedAt)}
                  </CardDescription>
                </CardHeader>
                <CardContent className="pt-0">
                  <div className="space-y-4">
                    {/* Progress Bar */}
                    <div>
                      <div className="flex justify-between text-sm text-gray-600 mb-2">
                        <span>Progress</span>
                        <span className="font-medium">{case_.progressPercentage}%</span>
                      </div>
                      <div className="w-full bg-gray-200 rounded-full h-2">
                        <div
                          className="bg-blue-600 h-2 rounded-full transition-all duration-300"
                          style={{ width: `${case_.progressPercentage}%` }}
                        />
                      </div>
                      <div className="text-xs text-gray-500 mt-1">
                        Step {case_.currentStep} of {case_.totalSteps}
                      </div>
                    </div>

                    {/* Actions */}
                    <div className="flex gap-2 pt-2">
                      <Button 
                        variant="outline" 
                        size="sm" 
                        className="flex-1 text-blue-600 border-blue-200 hover:bg-blue-50"
                        onClick={(e) => {
                          e.stopPropagation();
                          setLocation(`/cases/${case_.id}`);
                        }}
                      >
                        <FileText className="w-4 h-4 mr-2" />
                        View Details
                      </Button>
                      <Button 
                        variant="outline" 
                        size="sm" 
                        className="flex-1 text-blue-600 border-blue-200 hover:bg-blue-50"
                        onClick={(e) => {
                          e.stopPropagation();
                          setLocation(`/cases/${case_.id}/form`);
                        }}
                      >
                        <ArrowRight className="w-4 h-4 mr-2" />
                        Continue
                      </Button>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        ) : (
          /* Empty State */
          <div className="flex flex-col items-center justify-center py-16">
            <div className="text-center max-w-md">
              <div className="w-20 h-20 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-6">
                <FileText className="w-10 h-10 text-blue-600" />
              </div>
              <h2 className="text-2xl font-semibold text-[#0f1724] mb-3">
                Start Your First Case
              </h2>
              <p className="text-gray-600 mb-8 leading-relaxed">
                Get personalized legal guidance and support for your case. Our AI assistant will help you through each step of the process.
              </p>
              <Button 
                onClick={() => setIsCreateCaseOpen(true)}
                className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-3 rounded-xl text-lg"
              >
                <Plus className="w-5 h-5 mr-2" />
                Start Your First Case
              </Button>
            </div>
          </div>
        )}
      </main>
    </div>
  );
};

export default Dashboard;