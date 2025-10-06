/**
 * Dashboard page - displays user's cases and provides navigation
 */

import React from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Plus, FileText, Calendar, Clock } from 'lucide-react';

const Dashboard: React.FC = () => {
  // Mock data for now - will be replaced with React Query hooks
  const cases = [
    {
      id: 'case-1',
      title: 'Employment Discrimination Case',
      status: 'in_progress',
      updatedAt: new Date('2024-01-20T16:30:00Z'),
      progressPercentage: 60,
    },
    {
      id: 'case-2',
      title: 'Housing Dispute Resolution',
      status: 'draft',
      updatedAt: new Date('2024-01-18T14:20:00Z'),
      progressPercentage: 25,
    },
  ];

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'completed':
        return 'bg-green-100 text-green-800';
      case 'in_progress':
        return 'bg-blue-100 text-blue-800';
      case 'draft':
        return 'bg-gray-100 text-gray-800';
      default:
        return 'bg-gray-100 text-gray-800';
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

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="container mx-auto px-4 py-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900">My Cases</h1>
          <p className="text-gray-600 mt-2">Manage your legal cases and track progress</p>
        </div>

        {/* Actions */}
        <div className="mb-8">
          <Button className="bg-primary hover:bg-primary-600 text-white">
            <Plus className="w-4 h-4 mr-2" />
            Start New Case
          </Button>
        </div>

        {/* Cases List */}
        {cases.length > 0 ? (
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {cases.map((case_) => (
              <Card key={case_.id} className="hover:shadow-lg transition-shadow cursor-pointer">
                <CardHeader>
                  <div className="flex items-start justify-between">
                    <CardTitle className="text-lg">{case_.title}</CardTitle>
                    <Badge className={getStatusColor(case_.status)}>
                      {getStatusLabel(case_.status)}
                    </Badge>
                  </div>
                  <CardDescription>
                    Last updated: {case_.updatedAt.toLocaleDateString()}
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {/* Progress Bar */}
                    <div>
                      <div className="flex justify-between text-sm text-gray-600 mb-1">
                        <span>Progress</span>
                        <span>{case_.progressPercentage}%</span>
                      </div>
                      <div className="w-full bg-gray-200 rounded-full h-2">
                        <div
                          className="bg-primary h-2 rounded-full transition-all duration-300"
                          style={{ width: `${case_.progressPercentage}%` }}
                        />
                      </div>
                    </div>

                    {/* Actions */}
                    <div className="flex gap-2">
                      <Button variant="outline" size="sm" className="flex-1">
                        <FileText className="w-4 h-4 mr-2" />
                        View Details
                      </Button>
                      <Button variant="outline" size="sm" className="flex-1">
                        <Clock className="w-4 h-4 mr-2" />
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
          <Card className="text-center py-12">
            <CardContent>
              <FileText className="w-16 h-16 text-gray-400 mx-auto mb-4" />
              <h3 className="text-xl font-semibold text-gray-900 mb-2">No cases yet</h3>
              <p className="text-gray-600 mb-6">
                Start your first legal case to get personalized guidance and support.
              </p>
              <Button className="bg-primary hover:bg-primary-600 text-white">
                <Plus className="w-4 h-4 mr-2" />
                Start Your First Case
              </Button>
            </CardContent>
          </Card>
        )}
      </div>
    </div>
  );
};

export default Dashboard;
