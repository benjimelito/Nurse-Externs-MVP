import React from 'react';
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogFooter } from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { useToast } from '@/hooks/use-toast';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';

const addExternSchema = z.object({
  name: z.string().trim().min(2, 'Name must be at least 2 characters').max(100, 'Name must be less than 100 characters'),
  email: z.string().trim().email('Invalid email address').max(255, 'Email must be less than 255 characters'),
  phone: z.string().trim().min(10, 'Phone must be at least 10 characters').max(20, 'Phone must be less than 20 characters'),
  school: z.string().trim().min(2, 'School is required').max(200, 'School name too long'),
  program: z.string().trim().min(2, 'Program is required').max(200, 'Program name too long'),
  expectedGraduation: z.string().min(1, 'Graduation date is required'),
  facility: z.string().min(1, 'Facility is required'),
  unit: z.string().min(1, 'Unit is required'),
  preceptor: z.string().optional(),
  hoursRequired: z.string().min(1, 'Required hours must be specified'),
});

type AddExternFormData = z.infer<typeof addExternSchema>;

interface AddExternModalProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

export const AddExternModal = ({ open, onOpenChange }: AddExternModalProps) => {
  const { toast } = useToast();
  const { register, handleSubmit, formState: { errors }, reset, setValue } = useForm<AddExternFormData>({
    resolver: zodResolver(addExternSchema),
  });

  const onSubmit = (data: AddExternFormData) => {
    console.log('Adding extern:', data);
    
    toast({
      title: 'Extern Added Successfully',
      description: `${data.name} has been added to ${data.unit} at ${data.facility}`,
    });
    
    reset();
    onOpenChange(false);
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle className="text-2xl">Add New Extern</DialogTitle>
          <DialogDescription>
            Enter extern information and assign to a unit and preceptor
          </DialogDescription>
        </DialogHeader>

        <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="name">Full Name *</Label>
              <Input
                id="name"
                {...register('name')}
                placeholder="Enter full name"
              />
              {errors.name && (
                <p className="text-sm text-red-60">{errors.name.message}</p>
              )}
            </div>

            <div className="space-y-2">
              <Label htmlFor="email">Email *</Label>
              <Input
                id="email"
                type="email"
                {...register('email')}
                placeholder="email@example.com"
              />
              {errors.email && (
                <p className="text-sm text-red-60">{errors.email.message}</p>
              )}
            </div>

            <div className="space-y-2">
              <Label htmlFor="phone">Phone Number *</Label>
              <Input
                id="phone"
                {...register('phone')}
                placeholder="(555) 123-4567"
              />
              {errors.phone && (
                <p className="text-sm text-red-60">{errors.phone.message}</p>
              )}
            </div>

            <div className="space-y-2">
              <Label htmlFor="expectedGraduation">Expected Graduation *</Label>
              <Input
                id="expectedGraduation"
                type="date"
                {...register('expectedGraduation')}
              />
              {errors.expectedGraduation && (
                <p className="text-sm text-red-60">{errors.expectedGraduation.message}</p>
              )}
            </div>

            <div className="space-y-2">
              <Label htmlFor="school">School *</Label>
              <Input
                id="school"
                {...register('school')}
                placeholder="University name"
              />
              {errors.school && (
                <p className="text-sm text-red-60">{errors.school.message}</p>
              )}
            </div>

            <div className="space-y-2">
              <Label htmlFor="program">Program *</Label>
              <Select onValueChange={(value) => setValue('program', value)}>
                <SelectTrigger>
                  <SelectValue placeholder="Select program" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="BSN">BSN</SelectItem>
                  <SelectItem value="ADN">ADN</SelectItem>
                  <SelectItem value="MSN">MSN</SelectItem>
                  <SelectItem value="Accelerated BSN">Accelerated BSN</SelectItem>
                </SelectContent>
              </Select>
              {errors.program && (
                <p className="text-sm text-red-60">{errors.program.message}</p>
              )}
            </div>

            <div className="space-y-2">
              <Label htmlFor="facility">Facility *</Label>
              <Select onValueChange={(value) => setValue('facility', value)}>
                <SelectTrigger>
                  <SelectValue placeholder="Select facility" />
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
              <Select onValueChange={(value) => setValue('unit', value)}>
                <SelectTrigger>
                  <SelectValue placeholder="Select unit" />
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
              <Label htmlFor="hoursRequired">Required Hours *</Label>
              <Select onValueChange={(value) => setValue('hoursRequired', value)}>
                <SelectTrigger>
                  <SelectValue placeholder="Select hours" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="120">120 hours</SelectItem>
                  <SelectItem value="200">200 hours</SelectItem>
                  <SelectItem value="250">250 hours</SelectItem>
                  <SelectItem value="300">300 hours</SelectItem>
                </SelectContent>
              </Select>
              {errors.hoursRequired && (
                <p className="text-sm text-red-60">{errors.hoursRequired.message}</p>
              )}
            </div>

            <div className="space-y-2">
              <Label htmlFor="preceptor">Assign Preceptor (Optional)</Label>
              <Select onValueChange={(value) => setValue('preceptor', value)}>
                <SelectTrigger>
                  <SelectValue placeholder="Select preceptor" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="Dr. Emily Chen">Dr. Emily Chen</SelectItem>
                  <SelectItem value="Lisa Martinez, RN">Lisa Martinez, RN</SelectItem>
                  <SelectItem value="Dr. James Anderson">Dr. James Anderson</SelectItem>
                  <SelectItem value="Sarah Johnson, RN">Sarah Johnson, RN</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>

          <DialogFooter>
            <Button type="button" variant="outline" onClick={() => onOpenChange(false)}>
              Cancel
            </Button>
            <Button type="submit" className="bg-blue-60 hover:bg-blue-70">
              Add Extern
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
};
