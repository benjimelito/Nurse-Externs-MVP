import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Checkbox } from '@/components/ui/checkbox';
import { Star, Send } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';

interface FeedbackSubmissionFormProps {
  externId: string;
  externName: string;
  submissionType: 'check_in' | 'preceptor_evaluation' | 'manager_assessment';
  onClose?: () => void;
}

export const FeedbackSubmissionForm: React.FC<FeedbackSubmissionFormProps> = ({
  externId,
  externName,
  submissionType,
  onClose
}) => {
  const { toast } = useToast();
  const [rating, setRating] = useState(0);
  const [hoverRating, setHoverRating] = useState(0);
  const [formData, setFormData] = useState({
    feedbackText: '',
    areasOfStrength: '',
    areasForImprovement: '',
    skills: {
      clinicalSkills: false,
      communication: false,
      teamwork: false,
      criticalThinking: false,
      timeManagement: false,
      professionalism: false
    }
  });

  const getFormTitle = () => {
    switch (submissionType) {
      case 'check_in':
        return 'Weekly Check-in';
      case 'preceptor_evaluation':
        return 'Preceptor Evaluation';
      case 'manager_assessment':
        return 'Manager Assessment';
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    // Here you would normally send to backend
    console.log('Submitting feedback:', {
      externId,
      submissionType,
      rating,
      ...formData
    });

    toast({
      title: "Feedback Submitted",
      description: `Your ${getFormTitle().toLowerCase()} for ${externName} has been successfully submitted.`,
    });

    if (onClose) {
      onClose();
    }
  };

  const handleSkillToggle = (skill: string) => {
    setFormData(prev => ({
      ...prev,
      skills: {
        ...prev.skills,
        [skill]: !prev.skills[skill as keyof typeof prev.skills]
      }
    }));
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle className="text-xl font-semibold text-plain-100">
          {getFormTitle()} - {externName}
        </CardTitle>
        <p className="text-sm text-gray-60">Provide feedback on extern's progress and performance</p>
      </CardHeader>
      <CardContent>
        <form onSubmit={handleSubmit} className="space-y-6">
          {/* Overall Rating */}
          <div>
            <Label className="text-sm font-medium text-plain-100 mb-2 block">
              Overall Performance Rating *
            </Label>
            <div className="flex items-center gap-2">
              {[1, 2, 3, 4, 5].map((star) => (
                <button
                  key={star}
                  type="button"
                  onClick={() => setRating(star)}
                  onMouseEnter={() => setHoverRating(star)}
                  onMouseLeave={() => setHoverRating(0)}
                  className="transition-transform hover:scale-110"
                >
                  <Star
                    className={`h-8 w-8 ${
                      star <= (hoverRating || rating)
                        ? 'fill-yellow-60 text-yellow-60'
                        : 'text-gray-30'
                    }`}
                  />
                </button>
              ))}
              <span className="ml-3 text-sm font-medium text-gray-80">
                {rating > 0 && `${rating}/5`}
              </span>
            </div>
          </div>

          {/* General Feedback */}
          <div>
            <Label htmlFor="feedbackText" className="text-sm font-medium text-plain-100 mb-2 block">
              General Feedback *
            </Label>
            <Textarea
              id="feedbackText"
              value={formData.feedbackText}
              onChange={(e) => setFormData(prev => ({ ...prev, feedbackText: e.target.value }))}
              placeholder="Provide detailed feedback on the extern's performance, progress, and any notable observations..."
              rows={4}
              required
              className="resize-none"
            />
          </div>

          {/* Skills Assessment */}
          {submissionType === 'preceptor_evaluation' && (
            <div>
              <Label className="text-sm font-medium text-plain-100 mb-3 block">
                Skills Demonstrated
              </Label>
              <div className="grid grid-cols-2 gap-3">
                {Object.entries({
                  clinicalSkills: 'Clinical Skills',
                  communication: 'Patient Communication',
                  teamwork: 'Team Collaboration',
                  criticalThinking: 'Critical Thinking',
                  timeManagement: 'Time Management',
                  professionalism: 'Professionalism'
                }).map(([key, label]) => (
                  <div key={key} className="flex items-center space-x-2">
                    <Checkbox
                      id={key}
                      checked={formData.skills[key as keyof typeof formData.skills]}
                      onCheckedChange={() => handleSkillToggle(key)}
                    />
                    <label
                      htmlFor={key}
                      className="text-sm text-gray-80 cursor-pointer"
                    >
                      {label}
                    </label>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Areas of Strength */}
          <div>
            <Label htmlFor="areasOfStrength" className="text-sm font-medium text-plain-100 mb-2 block">
              Areas of Strength
            </Label>
            <Textarea
              id="areasOfStrength"
              value={formData.areasOfStrength}
              onChange={(e) => setFormData(prev => ({ ...prev, areasOfStrength: e.target.value }))}
              placeholder="List specific strengths and positive observations..."
              rows={3}
              className="resize-none"
            />
          </div>

          {/* Areas for Improvement */}
          <div>
            <Label htmlFor="areasForImprovement" className="text-sm font-medium text-plain-100 mb-2 block">
              Areas for Improvement
            </Label>
            <Textarea
              id="areasForImprovement"
              value={formData.areasForImprovement}
              onChange={(e) => setFormData(prev => ({ ...prev, areasForImprovement: e.target.value }))}
              placeholder="Identify areas where the extern can grow and specific recommendations..."
              rows={3}
              className="resize-none"
            />
          </div>

          {/* Action Buttons */}
          <div className="flex items-center justify-end gap-3 pt-4 border-t border-gray-20">
            {onClose && (
              <Button type="button" variant="outline" onClick={onClose}>
                Cancel
              </Button>
            )}
            <Button 
              type="submit" 
              className="gap-2 bg-blue-60 hover:bg-blue-70"
              disabled={!rating || !formData.feedbackText}
            >
              <Send className="h-4 w-4" />
              Submit Feedback
            </Button>
          </div>
        </form>
      </CardContent>
    </Card>
  );
};
