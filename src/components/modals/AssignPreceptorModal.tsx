import React, { useState } from 'react';
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogFooter } from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Textarea } from '@/components/ui/textarea';
import { Badge } from '@/components/ui/badge';
import { useToast } from '@/hooks/use-toast';
import { Extern } from '@/data/externTypes';
import { Star, Users } from 'lucide-react';

interface AssignPreceptorModalProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  extern: Extern;
}

const mockPreceptors = [
  {
    id: '1',
    name: 'Dr. Emily Chen',
    unit: 'Emergency Department',
    activeExterns: 2,
    maxCapacity: 3,
    satisfactionScore: 4.8,
    conversionRate: 92,
  },
  {
    id: '2',
    name: 'Lisa Martinez, RN',
    unit: 'ICU',
    activeExterns: 1,
    maxCapacity: 3,
    satisfactionScore: 4.6,
    conversionRate: 88,
  },
  {
    id: '3',
    name: 'Dr. James Anderson',
    unit: 'Emergency Department',
    activeExterns: 3,
    maxCapacity: 3,
    satisfactionScore: 4.5,
    conversionRate: 85,
  },
  {
    id: '4',
    name: 'Sarah Johnson, RN',
    unit: 'Medical-Surgical',
    activeExterns: 1,
    maxCapacity: 4,
    satisfactionScore: 4.9,
    conversionRate: 95,
  },
];

export const AssignPreceptorModal = ({ open, onOpenChange, extern }: AssignPreceptorModalProps) => {
  const { toast } = useToast();
  const [selectedPreceptor, setSelectedPreceptor] = useState('');
  const [notes, setNotes] = useState('');

  const handleAssign = () => {
    const preceptor = mockPreceptors.find(p => p.id === selectedPreceptor);
    
    if (!preceptor) {
      toast({
        title: 'Error',
        description: 'Please select a preceptor',
        variant: 'destructive',
      });
      return;
    }

    console.log('Assigning preceptor:', { externId: extern.id, preceptorId: selectedPreceptor, notes });
    
    toast({
      title: 'Preceptor Assigned',
      description: `${preceptor.name} has been assigned to ${extern.name}`,
    });
    
    onOpenChange(false);
  };

  const selectedPreceptorData = mockPreceptors.find(p => p.id === selectedPreceptor);

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-2xl">
        <DialogHeader>
          <DialogTitle className="text-2xl">Assign Preceptor</DialogTitle>
          <DialogDescription>
            Assign a preceptor to mentor {extern.name}
          </DialogDescription>
        </DialogHeader>

        <div className="space-y-6">
          <div className="p-4 bg-blue-0 rounded-lg border border-blue-20">
            <p className="text-sm text-gray-60 mb-1">Assigning to</p>
            <p className="font-semibold text-plain-100">{extern.name}</p>
            <p className="text-sm text-gray-60">{extern.currentUnit} • {extern.facility}</p>
          </div>

          <div className="space-y-2">
            <Label>Select Preceptor</Label>
            <Select value={selectedPreceptor} onValueChange={setSelectedPreceptor}>
              <SelectTrigger>
                <SelectValue placeholder="Choose a preceptor" />
              </SelectTrigger>
              <SelectContent>
                {mockPreceptors.map((preceptor) => (
                  <SelectItem key={preceptor.id} value={preceptor.id}>
                    <div className="flex items-center justify-between w-full">
                      <span>{preceptor.name}</span>
                      <span className="text-xs text-gray-60 ml-4">
                        {preceptor.activeExterns}/{preceptor.maxCapacity} externs
                      </span>
                    </div>
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          {selectedPreceptorData && (
            <div className="p-4 bg-green-0 rounded-lg border border-green-20">
              <div className="flex items-start justify-between mb-3">
                <div>
                  <p className="font-semibold text-plain-100">{selectedPreceptorData.name}</p>
                  <p className="text-sm text-gray-60">{selectedPreceptorData.unit}</p>
                </div>
                <Badge 
                  variant={selectedPreceptorData.activeExterns >= selectedPreceptorData.maxCapacity ? 'secondary' : 'default'}
                  className={selectedPreceptorData.activeExterns >= selectedPreceptorData.maxCapacity ? 'bg-yellow-10 text-yellow-70' : 'bg-green-60 text-plain-0'}
                >
                  {selectedPreceptorData.activeExterns >= selectedPreceptorData.maxCapacity ? 'At Capacity' : 'Available'}
                </Badge>
              </div>
              
              <div className="grid grid-cols-3 gap-4">
                <div>
                  <div className="flex items-center gap-1 mb-1">
                    <Users className="h-4 w-4 text-blue-60" />
                    <p className="text-xs text-gray-60">Capacity</p>
                  </div>
                  <p className="text-lg font-semibold text-plain-100">
                    {selectedPreceptorData.activeExterns}/{selectedPreceptorData.maxCapacity}
                  </p>
                </div>
                
                <div>
                  <div className="flex items-center gap-1 mb-1">
                    <Star className="h-4 w-4 text-yellow-60" />
                    <p className="text-xs text-gray-60">Rating</p>
                  </div>
                  <p className="text-lg font-semibold text-plain-100">
                    {selectedPreceptorData.satisfactionScore}/5.0
                  </p>
                </div>
                
                <div>
                  <p className="text-xs text-gray-60 mb-1">Conversion Rate</p>
                  <p className="text-lg font-semibold text-green-60">
                    {selectedPreceptorData.conversionRate}%
                  </p>
                </div>
              </div>
            </div>
          )}

          <div className="space-y-2">
            <Label htmlFor="notes">Assignment Notes (Optional)</Label>
            <Textarea
              id="notes"
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              placeholder="Add any notes about this preceptor assignment..."
              rows={3}
              maxLength={500}
            />
            <p className="text-xs text-gray-60">{notes.length}/500 characters</p>
          </div>
        </div>

        <DialogFooter>
          <Button type="button" variant="outline" onClick={() => onOpenChange(false)}>
            Cancel
          </Button>
          <Button 
            onClick={handleAssign} 
            className="bg-blue-60 hover:bg-blue-70"
            disabled={!selectedPreceptor}
          >
            Assign Preceptor
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
};
