import React, { useState } from 'react';
import { DashboardLayout } from '@/components/layout/DashboardLayout';
import { FeedbackSubmissionForm } from '@/components/feedback/FeedbackSubmissionForm';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { mockExterns } from '@/data/mockExternData';

export const FeedbackPage = () => {
  const [selectedExtern, setSelectedExtern] = useState('');
  const [submissionType, setSubmissionType] = useState<'check_in' | 'preceptor_evaluation' | 'manager_assessment'>('check_in');

  const selectedExternData = mockExterns.find(e => e.id === selectedExtern);

  return (
    <DashboardLayout
      appName="Nurse Extern Management"
      username="Sarah Mitchell"
      userAvatar="https://api.builder.io/api/v1/image/assets/TEMP/fb0fb83e9b9fce20ba0d38996db76bdb8cc08920?width=64"
      notificationCount={5}
    >
      <div className="w-full space-y-6">
        <div>
          <h1 className="text-4xl font-bold text-plain-100">Submit Feedback</h1>
          <p className="text-gray-60 mt-1">Provide evaluations and check-ins for externs</p>
        </div>

        <Card>
          <CardHeader>
            <CardTitle className="text-lg">Select Extern and Feedback Type</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="text-sm font-medium text-plain-100 mb-2 block">
                  Select Extern
                </label>
                <Select value={selectedExtern} onValueChange={setSelectedExtern}>
                  <SelectTrigger>
                    <SelectValue placeholder="Choose an extern..." />
                  </SelectTrigger>
                  <SelectContent>
                    {mockExterns.map((extern) => (
                      <SelectItem key={extern.id} value={extern.id}>
                        {extern.name} - {extern.currentUnit}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              <div>
                <label className="text-sm font-medium text-plain-100 mb-2 block">
                  Feedback Type
                </label>
                <Select value={submissionType} onValueChange={(value: any) => setSubmissionType(value)}>
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="check_in">Weekly Check-in</SelectItem>
                    <SelectItem value="preceptor_evaluation">Preceptor Evaluation</SelectItem>
                    <SelectItem value="manager_assessment">Manager Assessment</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>
          </CardContent>
        </Card>

        {selectedExtern && selectedExternData && (
          <FeedbackSubmissionForm
            externId={selectedExtern}
            externName={selectedExternData.name}
            submissionType={submissionType}
          />
        )}
      </div>
    </DashboardLayout>
  );
};
