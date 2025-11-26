import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { DashboardLayout } from '@/components/layout/DashboardLayout';
import { MetricCard } from '@/components/extern/MetricCard';
import { ExternTable } from '@/components/extern/ExternTable';
import { ConversionPipeline } from '@/components/extern/ConversionPipeline';
import { Extern } from '@/data/externTypes';
import { Users, UserCheck, Clock, TrendingUp, Building, GraduationCap, FileText, Calendar } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { AddExternModal } from '@/components/modals/AddExternModal';
import { supabase } from '@/integrations/supabase/client';
import { useToast } from '@/hooks/use-toast';

export const ExternDashboard = () => {
  const navigate = useNavigate();
  const { toast } = useToast();
  const [isAddExternModalOpen, setIsAddExternModalOpen] = useState(false);
  const [externs, setExterns] = useState<Extern[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchExterns = async () => {
      try {
        const { data, error } = await supabase
          .from('externs')
          .select('*')
          .order('name');

        if (error) throw error;

        // Transform database format to Extern type
        const transformedExterns: Extern[] = (data || []).map((item: any) => ({
          id: item.id,
          name: item.name,
          email: item.email,
          phone: item.phone,
          photo: item.photo,
          school: item.school,
          program: item.program,
          expectedGraduation: item.expected_graduation,
          status: item.status,
          currentUnit: item.current_unit,
          facility: item.facility,
          hoursCompleted: item.hours_completed,
          hoursRequired: item.hours_required,
          readinessScore: item.readiness_score,
          readinessLevel: item.readiness_level,
          startDate: item.start_date,
          lastCheckIn: item.last_check_in,
          preceptor: item.preceptor,
          manager: item.manager,
          performanceRating: item.performance_rating,
          skillsCompleted: item.skills_completed,
          skillsRequired: item.skills_required,
          isConversionEligible: item.is_conversion_eligible,
          interviewDate: item.interview_date,
          offerDate: item.offer_date,
          hireDate: item.hire_date,
        }));

        setExterns(transformedExterns);
      } catch (error) {
        console.error('Error fetching externs:', error);
        toast({
          title: 'Error',
          description: 'Failed to load externs data',
          variant: 'destructive',
        });
      } finally {
        setLoading(false);
      }
    };

    fetchExterns();
  }, [toast]);

  // Calculate metrics from actual data
  const activeExterns = externs.filter(e => e.status === 'Active').length;
  const conversionEligible = externs.filter(e => e.isConversionEligible).length;
  const offerExtended = externs.filter(e => e.status === 'Offer Extended').length;
  const hired = externs.filter(e => e.status === 'Hired').length;
  const conversionRate = externs.length > 0 ? Math.round((hired / externs.length) * 100) : 0;

  const pipelineStages = [
    { name: 'Active Externs', count: activeExterns, percentage: 100 },
    { name: 'Conversion Eligible', count: conversionEligible, percentage: externs.length > 0 ? Math.round((conversionEligible / externs.length) * 100) : 0 },
    { name: 'Offer Extended', count: offerExtended, percentage: externs.length > 0 ? Math.round((offerExtended / externs.length) * 100) : 0 },
    { name: 'Hired', count: hired, percentage: externs.length > 0 ? Math.round((hired / externs.length) * 100) : 0 },
  ];

  const handleViewDetails = (extern: Extern) => {
    navigate(`/extern/${extern.id}`);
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
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-4xl font-bold text-plain-100">Executive Dashboard</h1>
            <p className="text-gray-60 mt-1">Nurse Extern Placement Program Overview</p>
          </div>
          <div className="flex gap-2">
            <Button variant="outline" className="gap-2">
              <FileText className="h-4 w-4" />
              Export Report
            </Button>
            <Button 
              className="gap-2 bg-blue-60 hover:bg-blue-70 text-plain-0"
              onClick={() => setIsAddExternModalOpen(true)}
            >
              <Users className="h-4 w-4" />
              Add Extern
            </Button>
          </div>
        </div>

        {/* Key Metrics */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          <MetricCard
            title="Total Active Externs"
            value={externs.length}
            icon={Users}
            iconColor="text-blue-60"
            iconBgColor="bg-blue-10"
          />
          <MetricCard
            title="Conversion Rate (YTD)"
            value={`${conversionRate}%`}
            change={2.3}
            icon={TrendingUp}
            iconColor="text-green-60"
            iconBgColor="bg-green-10"
          />
          <MetricCard
            title="Conversion Eligible"
            value={conversionEligible}
            icon={UserCheck}
            iconColor="text-purple-60"
            iconBgColor="bg-purple-10"
          />
          <MetricCard
            title="Avg. Days to Convert"
            value={45}
            change={-3}
            icon={Clock}
            iconColor="text-orange-60"
            iconBgColor="bg-orange-10"
          />
        </div>

        {/* Pipeline and Key Insights */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="lg:col-span-2">
            <ConversionPipeline stages={pipelineStages} />
          </div>
          
          <Card>
            <CardHeader>
              <CardTitle className="text-lg font-semibold text-plain-100">Key Insights</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div className="flex items-start gap-3 p-3 bg-green-0 rounded-lg border border-green-20">
                  <div className="p-2 bg-green-60 rounded-full">
                    <TrendingUp className="h-4 w-4 text-plain-0" />
                  </div>
                  <div>
                    <p className="text-sm font-medium text-green-80">Strong Pipeline</p>
                    <p className="text-xs text-green-70 mt-1">
                      32 externs are conversion-eligible - highest in 6 months
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3 p-3 bg-yellow-0 rounded-lg border border-yellow-20">
                  <div className="p-2 bg-yellow-60 rounded-full">
                    <Calendar className="h-4 w-4 text-plain-0" />
                  </div>
                  <div>
                    <p className="text-sm font-medium text-yellow-80">Check-ins Due</p>
                    <p className="text-xs text-yellow-70 mt-1">
                      15 externs need check-ins within 7 days
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3 p-3 bg-blue-0 rounded-lg border border-blue-20">
                  <div className="p-2 bg-blue-60 rounded-full">
                    <Building className="h-4 w-4 text-plain-0" />
                  </div>
                  <div>
                    <p className="text-sm font-medium text-blue-80">Top Facility</p>
                    <p className="text-xs text-blue-70 mt-1">
                      Memorial Hospital: 88% conversion rate
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3 p-3 bg-purple-0 rounded-lg border border-purple-20">
                  <div className="p-2 bg-purple-60 rounded-full">
                    <GraduationCap className="h-4 w-4 text-plain-0" />
                  </div>
                  <div>
                    <p className="text-sm font-medium text-purple-80">Top School</p>
                    <p className="text-xs text-purple-70 mt-1">
                      ABC University: 4.5 avg. performance rating
                    </p>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Extern Registry */}
        <Card>
          <CardHeader>
            <div className="flex items-center justify-between">
              <CardTitle className="text-xl font-semibold text-plain-100">Extern Registry</CardTitle>
              <Tabs defaultValue="all" className="w-auto">
                <TabsList>
                  <TabsTrigger value="all">All ({externs.length})</TabsTrigger>
                  <TabsTrigger value="active">
                    Active ({activeExterns})
                  </TabsTrigger>
                  <TabsTrigger value="eligible">
                    Eligible ({conversionEligible})
                  </TabsTrigger>
                </TabsList>
              </Tabs>
            </div>
          </CardHeader>
          <CardContent>
            {loading ? (
              <div className="text-center py-8 text-gray-60">Loading externs...</div>
            ) : (
              <ExternTable externs={externs} onViewDetails={handleViewDetails} />
            )}
          </CardContent>
        </Card>
      </div>

      <AddExternModal
        open={isAddExternModalOpen}
        onOpenChange={setIsAddExternModalOpen}
      />
    </DashboardLayout>
  );
};
