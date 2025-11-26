import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { DashboardLayout } from '@/components/layout/DashboardLayout';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Progress } from '@/components/ui/progress';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { supabase } from '@/integrations/supabase/client';
import type { Extern } from '@/data/externTypes';
import { 
  ArrowLeft, Mail, Phone, GraduationCap, Building, Calendar, 
  Clock, TrendingUp, Award, FileText, UserPlus, CheckCircle,
  AlertCircle, Star, Users, Target
} from 'lucide-react';
import { useToast } from '@/hooks/use-toast';
import { AssignPreceptorModal } from '@/components/modals/AssignPreceptorModal';
import { SendOfferModal } from '@/components/modals/SendOfferModal';
import { MarkConversionModal } from '@/components/modals/MarkConversionModal';

export const ExternProfileDetail = () => {
  const { externId } = useParams();
  const navigate = useNavigate();
  const { toast } = useToast();
  
  // Modal states
  const [assignPreceptorModalOpen, setAssignPreceptorModalOpen] = useState(false);
  const [sendOfferModalOpen, setSendOfferModalOpen] = useState(false);
  const [markConversionModalOpen, setMarkConversionModalOpen] = useState(false);
  
  // Data states
  const [extern, setExtern] = useState<Extern | null>(null);
  const [loading, setLoading] = useState(true);
  
  // Fetch extern data from Supabase
  useEffect(() => {
    const fetchExtern = async () => {
      try {
        const { data, error } = await supabase
          .from('externs')
          .select('*')
          .eq('id', externId)
          .maybeSingle();
        
        if (error) throw error;
        
        if (data) {
          // Transform database field names to match Extern type
          const transformedExtern: Extern = {
            id: data.id,
            name: data.name,
            email: data.email,
            phone: data.phone,
            photo: data.photo,
            school: data.school,
            program: data.program,
            expectedGraduation: data.expected_graduation,
            status: data.status as Extern['status'],
            currentUnit: data.current_unit,
            facility: data.facility,
            hoursCompleted: data.hours_completed,
            hoursRequired: data.hours_required,
            readinessScore: Number(data.readiness_score),
            readinessLevel: data.readiness_level as Extern['readinessLevel'],
            startDate: data.start_date,
            lastCheckIn: data.last_check_in,
            preceptor: data.preceptor,
            manager: data.manager,
            performanceRating: Number(data.performance_rating),
            skillsCompleted: data.skills_completed,
            skillsRequired: data.skills_required,
            isConversionEligible: data.is_conversion_eligible,
            interviewDate: data.interview_date,
            offerDate: data.offer_date,
            hireDate: data.hire_date,
          };
          setExtern(transformedExtern);
        }
      } catch (error) {
        console.error('Error fetching extern:', error);
        toast({
          title: "Error",
          description: "Failed to load extern data.",
          variant: "destructive",
        });
      } finally {
        setLoading(false);
      }
    };
    
    if (externId) {
      fetchExtern();
    }
  }, [externId, toast]);

  if (loading) {
    return (
      <DashboardLayout
        appName="Nurse Extern Management"
        username="Sarah Mitchell"
        userAvatar="https://api.builder.io/api/v1/image/assets/TEMP/fb0fb83e9b9fce20ba0d38996db76bdb8cc08920?width=64"
        notificationCount={5}
      >
        <div className="flex items-center justify-center h-96">
          <div className="text-center">
            <p className="text-lg text-gray-60">Loading extern details...</p>
          </div>
        </div>
      </DashboardLayout>
    );
  }

  if (!extern) {
    return (
      <DashboardLayout
        appName="Nurse Extern Management"
        username="Sarah Mitchell"
        userAvatar="https://api.builder.io/api/v1/image/assets/TEMP/fb0fb83e9b9fce20ba0d38996db76bdb8cc08920?width=64"
        notificationCount={5}
      >
        <div className="flex items-center justify-center h-96">
          <div className="text-center">
            <h2 className="text-2xl font-bold text-plain-100 mb-2">Extern Not Found</h2>
            <Button onClick={() => navigate('/registry')} className="mt-4">
              Back to Registry
            </Button>
          </div>
        </div>
      </DashboardLayout>
    );
  }

  const hoursProgress = (extern.hoursCompleted / extern.hoursRequired) * 100;
  const skillsProgress = (extern.skillsCompleted / extern.skillsRequired) * 100;

  // Mock data for milestones and feedback
  const milestones = [
    { name: 'Orientation Completed', date: '2024-09-05', status: 'completed' },
    { name: 'First Clinical Rotation', date: '2024-09-15', status: 'completed' },
    { name: 'Mid-Program Assessment', date: '2024-11-20', status: 'completed' },
    { name: 'Specialty Rotation', date: '2025-01-10', status: 'in-progress' },
    { name: 'Final Evaluation', date: '2025-03-15', status: 'upcoming' },
  ];

  const feedback = [
    {
      date: '2025-01-03',
      by: 'Dr. Emily Chen',
      rating: 4.5,
      comment: 'Excellent patient communication skills. Shows strong initiative in learning new procedures.',
    },
    {
      date: '2024-12-15',
      by: 'Lisa Martinez',
      rating: 4.2,
      comment: 'Great team player. Needs improvement in time management during busy shifts.',
    },
    {
      date: '2024-11-20',
      by: 'Dr. James Anderson',
      rating: 4.0,
      comment: 'Solid clinical skills. Demonstrates good critical thinking under pressure.',
    },
  ];

  const skills = [
    { name: 'IV Insertion', level: 'Proficient', completed: true },
    { name: 'Medication Administration', level: 'Proficient', completed: true },
    { name: 'Wound Care', level: 'Competent', completed: true },
    { name: 'Patient Assessment', level: 'Proficient', completed: true },
    { name: 'EKG Reading', level: 'Competent', completed: true },
    { name: 'Emergency Response', level: 'In Progress', completed: false },
    { name: 'Documentation', level: 'Proficient', completed: true },
    { name: 'Care Planning', level: 'In Progress', completed: false },
  ];

  const handleAssignPreceptor = () => {
    setAssignPreceptorModalOpen(true);
  };

  const handleLogHours = () => {
    toast({
      title: "Log Hours",
      description: "Hours logging form would open here.",
    });
  };

  const handleScheduleCheckIn = () => {
    toast({
      title: "Schedule Check-in",
      description: "Check-in scheduling dialog would open here.",
    });
  };

  const handleMarkReady = () => {
    setMarkConversionModalOpen(true);
  };

  const handleSendOffer = () => {
    setSendOfferModalOpen(true);
  };

  return (
    <DashboardLayout
      appName="Nurse Extern Management"
      username="Sarah Mitchell"
      userAvatar="https://api.builder.io/api/v1/image/assets/TEMP/fb0fb83e9b9fce20ba0d38996db76bdb8cc08920?width=64"
      notificationCount={5}
    >
      <div className="w-full space-y-6">
        {/* Header */}
        <div className="flex items-center gap-4">
          <Button variant="ghost" onClick={() => navigate('/registry')} className="gap-2">
            <ArrowLeft className="h-4 w-4" />
            Back to Registry
          </Button>
        </div>

        {/* Profile Header Card */}
        <Card>
          <CardContent className="pt-6">
            <div className="flex items-start justify-between">
              <div className="flex items-start gap-6">
                <div className="h-24 w-24 rounded-full bg-blue-60 flex items-center justify-center text-plain-0 text-3xl font-bold">
                  {extern.name.split(' ').map(n => n[0]).join('')}
                </div>
                <div className="space-y-3">
                  <div>
                    <div className="flex items-center gap-3">
                      <h1 className="text-3xl font-bold text-plain-100">{extern.name}</h1>
                      <Badge variant={extern.status === 'Active' ? 'default' : 'secondary'}>
                        {extern.status}
                      </Badge>
                      {extern.isConversionEligible && (
                        <Badge className="bg-purple-60 text-plain-0">
                          <CheckCircle className="h-3 w-3 mr-1" />
                          Conversion Eligible
                        </Badge>
                      )}
                    </div>
                    <p className="text-gray-60 mt-1">{extern.id}</p>
                  </div>

                  <div className="grid grid-cols-2 gap-x-6 gap-y-2 text-sm">
                    <div className="flex items-center gap-2 text-gray-80">
                      <Mail className="h-4 w-4 text-gray-60" />
                      {extern.email}
                    </div>
                    <div className="flex items-center gap-2 text-gray-80">
                      <Phone className="h-4 w-4 text-gray-60" />
                      {extern.phone}
                    </div>
                    <div className="flex items-center gap-2 text-gray-80">
                      <GraduationCap className="h-4 w-4 text-gray-60" />
                      {extern.school} - {extern.program}
                    </div>
                    <div className="flex items-center gap-2 text-gray-80">
                      <Building className="h-4 w-4 text-gray-60" />
                      {extern.currentUnit}, {extern.facility}
                    </div>
                    <div className="flex items-center gap-2 text-gray-80">
                      <Calendar className="h-4 w-4 text-gray-60" />
                      Expected Grad: {new Date(extern.expectedGraduation).toLocaleDateString()}
                    </div>
                    <div className="flex items-center gap-2 text-gray-80">
                      <Users className="h-4 w-4 text-gray-60" />
                      Manager: {extern.manager}
                    </div>
                  </div>
                </div>
              </div>

              <div className="flex flex-col gap-2">
                <Button onClick={handleScheduleCheckIn} variant="outline" className="gap-2">
                  <Calendar className="h-4 w-4" />
                  Schedule Check-in
                </Button>
                <Button onClick={handleLogHours} variant="outline" className="gap-2">
                  <Clock className="h-4 w-4" />
                  Log Hours
                </Button>
                {extern.isConversionEligible && (
                  <>
                    <Button onClick={handleMarkReady} className="gap-2 bg-purple-60 hover:bg-purple-70">
                      <Target className="h-4 w-4" />
                      Mark Ready
                    </Button>
                    <Button onClick={handleSendOffer} className="gap-2 bg-green-60 hover:bg-green-70">
                      <FileText className="h-4 w-4" />
                      Send Offer
                    </Button>
                  </>
                )}
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Key Metrics */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <Card>
            <CardContent className="pt-6">
              <div className="flex items-center justify-between mb-2">
                <p className="text-sm font-medium text-gray-60">Readiness Score</p>
                <Star className="h-4 w-4 text-yellow-60" />
              </div>
              <div className="flex items-baseline gap-2">
                <p className="text-3xl font-bold text-plain-100">{extern.readinessScore}</p>
                <p className="text-sm text-gray-60">/10</p>
              </div>
              <Badge variant="secondary" className={`mt-2 ${
                extern.readinessLevel === 'High' ? 'bg-green-10 text-green-70' :
                extern.readinessLevel === 'Medium' ? 'bg-yellow-10 text-yellow-70' :
                'bg-red-10 text-red-70'
              }`}>
                {extern.readinessLevel} Readiness
              </Badge>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="pt-6">
              <div className="flex items-center justify-between mb-2">
                <p className="text-sm font-medium text-gray-60">Clinical Hours</p>
                <Clock className="h-4 w-4 text-blue-60" />
              </div>
              <div className="flex items-baseline gap-2">
                <p className="text-3xl font-bold text-plain-100">{extern.hoursCompleted}</p>
                <p className="text-sm text-gray-60">/ {extern.hoursRequired}</p>
              </div>
              <Progress value={hoursProgress} className="mt-2 h-2" />
              <p className="text-xs text-gray-60 mt-1">{hoursProgress.toFixed(0)}% Complete</p>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="pt-6">
              <div className="flex items-center justify-between mb-2">
                <p className="text-sm font-medium text-gray-60">Skills Mastery</p>
                <Award className="h-4 w-4 text-purple-60" />
              </div>
              <div className="flex items-baseline gap-2">
                <p className="text-3xl font-bold text-plain-100">{extern.skillsCompleted}</p>
                <p className="text-sm text-gray-60">/ {extern.skillsRequired}</p>
              </div>
              <Progress value={skillsProgress} className="mt-2 h-2" />
              <p className="text-xs text-gray-60 mt-1">{skillsProgress.toFixed(0)}% Mastered</p>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="pt-6">
              <div className="flex items-center justify-between mb-2">
                <p className="text-sm font-medium text-gray-60">Performance</p>
                <TrendingUp className="h-4 w-4 text-green-60" />
              </div>
              <div className="flex items-baseline gap-2">
                <p className="text-3xl font-bold text-plain-100">{extern.performanceRating}</p>
                <p className="text-sm text-gray-60">/ 5.0</p>
              </div>
              <div className="flex items-center gap-1 mt-2">
                {[1, 2, 3, 4, 5].map((star) => (
                  <Star
                    key={star}
                    className={`h-4 w-4 ${
                      star <= Math.floor(extern.performanceRating)
                        ? 'fill-yellow-60 text-yellow-60'
                        : 'text-gray-30'
                    }`}
                  />
                ))}
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Detailed Tabs */}
        <Tabs defaultValue="overview" className="w-full">
          <TabsList className="grid w-full grid-cols-4">
            <TabsTrigger value="overview">Overview</TabsTrigger>
            <TabsTrigger value="milestones">Milestones & Progress</TabsTrigger>
            <TabsTrigger value="skills">Skills & Competencies</TabsTrigger>
            <TabsTrigger value="feedback">Feedback & Evaluations</TabsTrigger>
          </TabsList>

          <TabsContent value="overview" className="space-y-4">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <Card>
                <CardHeader>
                  <CardTitle className="text-lg">Preceptor Assignment</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="flex items-start justify-between p-4 bg-blue-0 rounded-lg border border-blue-20">
                    <div className="flex-1">
                      <p className="font-semibold text-plain-100">{extern.preceptor}</p>
                      <p className="text-sm text-gray-60 mt-1">Current Preceptor</p>
                      <p className="text-xs text-gray-60 mt-2">
                        Assigned: {extern.startDate}
                      </p>
                    </div>
                    <Button variant="outline" size="sm" onClick={handleAssignPreceptor}>
                      <UserPlus className="h-4 w-4 mr-1" />
                      Change
                    </Button>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle className="text-lg">Recent Activity</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    <div className="flex items-start gap-3">
                      <div className="p-2 bg-green-10 rounded-full">
                        <CheckCircle className="h-4 w-4 text-green-60" />
                      </div>
                      <div className="flex-1">
                        <p className="text-sm font-medium text-plain-100">Check-in Completed</p>
                        <p className="text-xs text-gray-60">{extern.lastCheckIn}</p>
                      </div>
                    </div>
                    <div className="flex items-start gap-3">
                      <div className="p-2 bg-blue-10 rounded-full">
                        <Clock className="h-4 w-4 text-blue-60" />
                      </div>
                      <div className="flex-1">
                        <p className="text-sm font-medium text-plain-100">16 Hours Logged</p>
                        <p className="text-xs text-gray-60">Week of Dec 30</p>
                      </div>
                    </div>
                    <div className="flex items-start gap-3">
                      <div className="p-2 bg-purple-10 rounded-full">
                        <Award className="h-4 w-4 text-purple-60" />
                      </div>
                      <div className="flex-1">
                        <p className="text-sm font-medium text-plain-100">Skill Certified</p>
                        <p className="text-xs text-gray-60">IV Insertion - Proficient</p>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          <TabsContent value="milestones" className="space-y-4">
            <Card>
              <CardHeader>
                <CardTitle className="text-lg">Education Milestones</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {milestones.map((milestone, index) => (
                    <div key={index} className="flex items-start gap-4">
                      <div className="flex flex-col items-center">
                        <div className={`p-2 rounded-full ${
                          milestone.status === 'completed' ? 'bg-green-10' :
                          milestone.status === 'in-progress' ? 'bg-blue-10' :
                          'bg-gray-10'
                        }`}>
                          {milestone.status === 'completed' ? (
                            <CheckCircle className="h-5 w-5 text-green-60" />
                          ) : milestone.status === 'in-progress' ? (
                            <Clock className="h-5 w-5 text-blue-60" />
                          ) : (
                            <AlertCircle className="h-5 w-5 text-gray-60" />
                          )}
                        </div>
                        {index < milestones.length - 1 && (
                          <div className="w-0.5 h-12 bg-gray-20 mt-2" />
                        )}
                      </div>
                      <div className="flex-1 pb-4">
                        <p className="font-semibold text-plain-100">{milestone.name}</p>
                        <p className="text-sm text-gray-60 mt-1">
                          {new Date(milestone.date).toLocaleDateString()}
                        </p>
                        <Badge 
                          variant="secondary" 
                          className={`mt-2 ${
                            milestone.status === 'completed' ? 'bg-green-10 text-green-70' :
                            milestone.status === 'in-progress' ? 'bg-blue-10 text-blue-70' :
                            'bg-gray-10 text-gray-70'
                          }`}
                        >
                          {milestone.status.replace('-', ' ').toUpperCase()}
                        </Badge>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="skills" className="space-y-4">
            <Card>
              <CardHeader>
                <CardTitle className="text-lg">Clinical Competencies</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {skills.map((skill, index) => (
                    <div key={index} className="flex items-center justify-between p-4 border border-gray-20 rounded-lg">
                      <div className="flex-1">
                        <p className="font-medium text-plain-100">{skill.name}</p>
                        <Badge 
                          variant="secondary"
                          className={`mt-1 ${
                            skill.level === 'Proficient' ? 'bg-green-10 text-green-70' :
                            skill.level === 'Competent' ? 'bg-blue-10 text-blue-70' :
                            'bg-yellow-10 text-yellow-70'
                          }`}
                        >
                          {skill.level}
                        </Badge>
                      </div>
                      {skill.completed ? (
                        <CheckCircle className="h-5 w-5 text-green-60" />
                      ) : (
                        <Clock className="h-5 w-5 text-yellow-60" />
                      )}
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="feedback" className="space-y-4">
            <Card>
              <CardHeader>
                <CardTitle className="text-lg">Performance Evaluations</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {feedback.map((item, index) => (
                    <div key={index} className="p-4 border border-gray-20 rounded-lg">
                      <div className="flex items-start justify-between mb-3">
                        <div>
                          <p className="font-semibold text-plain-100">{item.by}</p>
                          <p className="text-sm text-gray-60">{new Date(item.date).toLocaleDateString()}</p>
                        </div>
                        <div className="flex items-center gap-2">
                          <div className="flex items-center gap-1">
                            {[1, 2, 3, 4, 5].map((star) => (
                              <Star
                                key={star}
                                className={`h-4 w-4 ${
                                  star <= Math.floor(item.rating)
                                    ? 'fill-yellow-60 text-yellow-60'
                                    : 'text-gray-30'
                                }`}
                              />
                            ))}
                          </div>
                          <span className="text-sm font-semibold text-plain-100">{item.rating}</span>
                        </div>
                      </div>
                      <p className="text-sm text-gray-80">{item.comment}</p>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>

      {/* Modals */}
      {extern && (
        <>
          <AssignPreceptorModal 
            open={assignPreceptorModalOpen} 
            onOpenChange={setAssignPreceptorModalOpen}
            extern={extern}
          />
          <SendOfferModal 
            open={sendOfferModalOpen} 
            onOpenChange={setSendOfferModalOpen}
            extern={extern}
          />
          <MarkConversionModal 
            open={markConversionModalOpen} 
            onOpenChange={setMarkConversionModalOpen}
            extern={extern}
          />
        </>
      )}
    </DashboardLayout>
  );
};
