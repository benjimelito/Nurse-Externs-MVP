import React from 'react';
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogFooter } from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Textarea } from '@/components/ui/textarea';
import { useToast } from '@/hooks/use-toast';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { Extern } from '@/data/externTypes';

const sendOfferSchema = z.object({
  unit: z.string().min(1, 'Unit is required'),
  facility: z.string().min(1, 'Facility is required'),
  startDate: z.string().min(1, 'Start date is required'),
  salary: z.string().min(1, 'Salary is required'),
  shiftType: z.string().min(1, 'Shift type is required'),
  benefits: z.string().trim().max(1000, 'Benefits description too long'),
  responseDeadline: z.string().min(1, 'Response deadline is required'),
});

type SendOfferFormData = z.infer<typeof sendOfferSchema>;

interface SendOfferModalProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  extern: Extern;
}

export const SendOfferModal = ({ open, onOpenChange, extern }: SendOfferModalProps) => {
  const { toast } = useToast();
  const { register, handleSubmit, formState: { errors }, reset, setValue } = useForm<SendOfferFormData>({
    resolver: zodResolver(sendOfferSchema),
    defaultValues: {
      unit: extern.currentUnit,
      facility: extern.facility,
    },
  });

  const onSubmit = (data: SendOfferFormData) => {
    console.log('Sending offer:', { externId: extern.id, ...data });
    
    toast({
      title: 'Offer Letter Sent',
      description: `Offer has been sent to ${extern.name} for ${data.unit} position`,
    });
    
    reset();
    onOpenChange(false);
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle className="text-2xl">Send Job Offer</DialogTitle>
          <DialogDescription>
            Send a formal offer letter to {extern.name}
          </DialogDescription>
        </DialogHeader>

        <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
          <div className="p-4 bg-blue-0 rounded-lg border border-blue-20">
            <div className="flex items-center gap-4">
              <div className="h-16 w-16 rounded-full bg-blue-60 flex items-center justify-center text-plain-0 text-xl font-bold">
                {extern.name.split(' ').map(n => n[0]).join('')}
              </div>
              <div>
                <p className="font-semibold text-plain-100 text-lg">{extern.name}</p>
                <p className="text-sm text-gray-60">{extern.email}</p>
                <p className="text-sm text-gray-60">Readiness Score: {extern.readinessScore}/10</p>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="facility">Facility *</Label>
              <Select defaultValue={extern.facility} onValueChange={(value) => setValue('facility', value)}>
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="HCA Memorial Hospital">HCA Memorial Hospital</SelectItem>
                  <SelectItem value="Regional Medical Center">Regional Medical Center</SelectItem>
                  <SelectItem value="Central Hospital">Central Hospital</SelectItem>
                  <SelectItem value="Westside Medical">Westside Medical</SelectItem>
                </SelectContent>
              </Select>
              {errors.facility && (
                <p className="text-sm text-red-60">{errors.facility.message}</p>
              )}
            </div>

            <div className="space-y-2">
              <Label htmlFor="unit">Unit *</Label>
              <Select defaultValue={extern.currentUnit} onValueChange={(value) => setValue('unit', value)}>
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="Emergency Department">Emergency Department</SelectItem>
                  <SelectItem value="ICU">ICU</SelectItem>
                  <SelectItem value="Medical-Surgical">Medical-Surgical</SelectItem>
                  <SelectItem value="Pediatrics">Pediatrics</SelectItem>
                  <SelectItem value="Labor & Delivery">Labor & Delivery</SelectItem>
                  <SelectItem value="Oncology">Oncology</SelectItem>
                </SelectContent>
              </Select>
              {errors.unit && (
                <p className="text-sm text-red-60">{errors.unit.message}</p>
              )}
            </div>

            <div className="space-y-2">
              <Label htmlFor="startDate">Start Date *</Label>
              <Input
                id="startDate"
                type="date"
                {...register('startDate')}
              />
              {errors.startDate && (
                <p className="text-sm text-red-60">{errors.startDate.message}</p>
              )}
            </div>

            <div className="space-y-2">
              <Label htmlFor="responseDeadline">Response Deadline *</Label>
              <Input
                id="responseDeadline"
                type="date"
                {...register('responseDeadline')}
              />
              {errors.responseDeadline && (
                <p className="text-sm text-red-60">{errors.responseDeadline.message}</p>
              )}
            </div>

            <div className="space-y-2">
              <Label htmlFor="salary">Annual Salary *</Label>
              <Input
                id="salary"
                {...register('salary')}
                placeholder="$65,000"
              />
              {errors.salary && (
                <p className="text-sm text-red-60">{errors.salary.message}</p>
              )}
            </div>

            <div className="space-y-2">
              <Label htmlFor="shiftType">Shift Type *</Label>
              <Select onValueChange={(value) => setValue('shiftType', value)}>
                <SelectTrigger>
                  <SelectValue placeholder="Select shift" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="Day Shift (7a-7p)">Day Shift (7a-7p)</SelectItem>
                  <SelectItem value="Night Shift (7p-7a)">Night Shift (7p-7a)</SelectItem>
                  <SelectItem value="Rotating">Rotating</SelectItem>
                  <SelectItem value="PRN">PRN</SelectItem>
                </SelectContent>
              </Select>
              {errors.shiftType && (
                <p className="text-sm text-red-60">{errors.shiftType.message}</p>
              )}
            </div>
          </div>

          <div className="space-y-2">
            <Label htmlFor="benefits">Benefits Package</Label>
            <Textarea
              id="benefits"
              {...register('benefits')}
              placeholder="Health insurance, 401k matching, PTO, continuing education support..."
              rows={4}
            />
            {errors.benefits && (
              <p className="text-sm text-red-60">{errors.benefits.message}</p>
            )}
          </div>

          <DialogFooter>
            <Button type="button" variant="outline" onClick={() => onOpenChange(false)}>
              Cancel
            </Button>
            <Button type="submit" className="bg-green-60 hover:bg-green-70">
              Generate & Send Offer
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
};
