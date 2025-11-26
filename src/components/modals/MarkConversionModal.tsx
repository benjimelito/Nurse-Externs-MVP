import React, { useState } from 'react';
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogFooter } from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Textarea } from '@/components/ui/textarea';
import { Badge } from '@/components/ui/badge';
import { useToast } from '@/hooks/use-toast';
import { Extern } from '@/data/externTypes';
import { CheckCircle, AlertCircle, Clock } from 'lucide-react';

interface MarkConversionModalProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  extern: Extern;
}

export const MarkConversionModal = ({ open, onOpenChange, extern }: MarkConversionModalProps) => {
  const { toast } = useToast();
  const [conversionStatus, setConversionStatus] = useState('');
  const [approvalLevel, setApprovalLevel] = useState('');
  const [notes, setNotes] = useState('');

  const handleSubmit = () => {
    if (!conversionStatus || !approvalLevel) {
      toast({
        title: 'Missing Information',
        description: 'Please select conversion status and approval level',
        variant: 'destructive',
      });
      return;
    }

    console.log('Marking conversion:', { 
      externId: extern.id, 
      conversionStatus, 
      approvalLevel, 
      notes 
    });
    
    toast({
      title: 'Conversion Status Updated',
      description: `${extern.name} marked as ${conversionStatus}. Routed to ${approvalLevel} for approval.`,
    });
    
    onOpenChange(false);
  };

  const getReadinessColor = () => {
    if (extern.readinessScore >= 8) return 'text-green-60';
    if (extern.readinessScore >= 6) return 'text-yellow-60';
    return 'text-red-60';
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-2xl">
        <DialogHeader>
          <DialogTitle className="text-2xl">Mark Conversion Status</DialogTitle>
          <DialogDescription>
            Update conversion readiness and initiate approval workflow
          </DialogDescription>
        </DialogHeader>

        <div className="space-y-6">
          {/* Extern Summary */}
          <div className="p-4 bg-blue-0 rounded-lg border border-blue-20">
            <div className="flex items-start justify-between">
              <div>
                <p className="font-semibold text-plain-100 text-lg">{extern.name}</p>
                <p className="text-sm text-gray-60">{extern.currentUnit} • {extern.facility}</p>
                <p className="text-sm text-gray-60 mt-1">
                  {extern.school} - Expected Grad: {new Date(extern.expectedGraduation).toLocaleDateString()}
                </p>
              </div>
              <div className="text-right">
                <p className="text-sm text-gray-60">Readiness Score</p>
                <p className={`text-3xl font-bold ${getReadinessColor()}`}>
                  {extern.readinessScore}/10
                </p>
              </div>
            </div>

            <div className="grid grid-cols-3 gap-4 mt-4 pt-4 border-t border-blue-20">
              <div>
                <p className="text-xs text-gray-60">Hours</p>
                <p className="text-sm font-semibold text-plain-100">
                  {extern.hoursCompleted}/{extern.hoursRequired}
                </p>
              </div>
              <div>
                <p className="text-xs text-gray-60">Skills</p>
                <p className="text-sm font-semibold text-plain-100">
                  {extern.skillsCompleted}/{extern.skillsRequired}
                </p>
              </div>
              <div>
                <p className="text-xs text-gray-60">Performance</p>
                <p className="text-sm font-semibold text-plain-100">
                  {extern.performanceRating}/5.0
                </p>
              </div>
            </div>
          </div>

          {/* Readiness Check */}
          <div className="space-y-3">
            <Label>Readiness Criteria</Label>
            <div className="space-y-2">
              <div className="flex items-center justify-between p-3 bg-gray-0 rounded-lg">
                <span className="text-sm text-gray-80">Hours Requirement Met</span>
                {extern.hoursCompleted >= extern.hoursRequired ? (
                  <CheckCircle className="h-5 w-5 text-green-60" />
                ) : (
                  <AlertCircle className="h-5 w-5 text-orange-60" />
                )}
              </div>
              <div className="flex items-center justify-between p-3 bg-gray-0 rounded-lg">
                <span className="text-sm text-gray-80">Skills Completed</span>
                {extern.skillsCompleted >= extern.skillsRequired ? (
                  <CheckCircle className="h-5 w-5 text-green-60" />
                ) : (
                  <AlertCircle className="h-5 w-5 text-orange-60" />
                )}
              </div>
              <div className="flex items-center justify-between p-3 bg-gray-0 rounded-lg">
                <span className="text-sm text-gray-80">Performance Standard</span>
                {extern.performanceRating >= 4.0 ? (
                  <CheckCircle className="h-5 w-5 text-green-60" />
                ) : (
                  <AlertCircle className="h-5 w-5 text-orange-60" />
                )}
              </div>
            </div>
          </div>

          {/* Conversion Status */}
          <div className="space-y-2">
            <Label>Conversion Status *</Label>
            <Select value={conversionStatus} onValueChange={setConversionStatus}>
              <SelectTrigger>
                <SelectValue placeholder="Select conversion status" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="Ready for Offer">
                  <div className="flex items-center gap-2">
                    <CheckCircle className="h-4 w-4 text-green-60" />
                    <span>Ready for Offer</span>
                  </div>
                </SelectItem>
                <SelectItem value="Needs Review">
                  <div className="flex items-center gap-2">
                    <Clock className="h-4 w-4 text-yellow-60" />
                    <span>Needs Review</span>
                  </div>
                </SelectItem>
                <SelectItem value="Not Recommended">
                  <div className="flex items-center gap-2">
                    <AlertCircle className="h-4 w-4 text-red-60" />
                    <span>Not Recommended</span>
                  </div>
                </SelectItem>
              </SelectContent>
            </Select>
          </div>

          {/* Approval Level */}
          <div className="space-y-2">
            <Label>Route for Approval *</Label>
            <Select value={approvalLevel} onValueChange={setApprovalLevel}>
              <SelectTrigger>
                <SelectValue placeholder="Select approval level" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="Unit Manager">Unit Manager</SelectItem>
                <SelectItem value="Facility Manager">Facility Manager</SelectItem>
                <SelectItem value="Division Leader">Division Leader</SelectItem>
                <SelectItem value="CNO">Chief Nursing Officer</SelectItem>
              </SelectContent>
            </Select>
          </div>

          {/* Notes */}
          <div className="space-y-2">
            <Label htmlFor="notes">Assessment Notes</Label>
            <Textarea
              id="notes"
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              placeholder="Add notes about conversion readiness, strengths, areas for development..."
              rows={4}
              maxLength={1000}
            />
            <p className="text-xs text-gray-60">{notes.length}/1000 characters</p>
          </div>
        </div>

        <DialogFooter>
          <Button type="button" variant="outline" onClick={() => onOpenChange(false)}>
            Cancel
          </Button>
          <Button 
            onClick={handleSubmit} 
            className="bg-purple-60 hover:bg-purple-70"
            disabled={!conversionStatus || !approvalLevel}
          >
            Submit for Approval
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
};
