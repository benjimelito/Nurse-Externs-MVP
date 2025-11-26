import React, { useState, useEffect } from 'react';
import { DashboardLayout } from '@/components/layout/DashboardLayout';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Progress } from '@/components/ui/progress';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { mockConversionMetrics } from '@/data/mockExternData';
import { MetricCard } from '@/components/extern/MetricCard';
import { SendOfferModal } from '@/components/modals/SendOfferModal';
import { 
  UserCheck, TrendingUp, Clock, Award, Target, 
  CheckCircle, AlertTriangle, BarChart3, Users, Calendar
} from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { LineChart, Line, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell } from 'recharts';
import { supabase } from '@/integrations/supabase/client';
import { Extern } from '@/data/externTypes';

export const ConversionReadinessDashboard = () => {
  const navigate = useNavigate();
  const [selectedTimeframe, setSelectedTimeframe] = useState('6months');
  const [selectedExternForOffer, setSelectedExternForOffer] = useState<any>(null);
  const [sendOfferModalOpen, setSendOfferModalOpen] = useState(false);
  const [externs, setExterns] = useState<Extern[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchExterns = async () => {
      try {
        const { data, error } = await supabase
          .from('externs')
          .select('*')
          .eq('is_conversion_eligible', true);

        if (error) throw error;

        const transformedData: Extern[] = (data || []).map((extern) => ({
          id: extern.id,
          name: extern.name,
          email: extern.email,
          phone: extern.phone,
          photo: extern.photo || undefined,
          school: extern.school,
          program: extern.program,
          expectedGraduation: extern.expected_graduation,
          status: extern.status as any,
          currentUnit: extern.current_unit,
          facility: extern.facility,
          hoursCompleted: extern.hours_completed,
          hoursRequired: extern.hours_required,
          readinessScore: Number(extern.readiness_score),
          readinessLevel: extern.readiness_level as any,
          startDate: extern.start_date,
          lastCheckIn: extern.last_check_in || undefined,
          preceptor: extern.preceptor || undefined,
          manager: extern.manager,
          performanceRating: Number(extern.performance_rating),
          skillsCompleted: extern.skills_completed,
          skillsRequired: extern.skills_required,
          isConversionEligible: extern.is_conversion_eligible,
          interviewDate: extern.interview_date || undefined,
          offerDate: extern.offer_date || undefined,
          hireDate: extern.hire_date || undefined,
        }));

        setExterns(transformedData);
      } catch (error) {
        console.error('Error fetching externs:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchExterns();
  }, []);

  // Filter conversion-eligible externs
  const eligibleExterns = externs;
  const readyToOffer = eligibleExterns.filter(e => e.readinessScore >= 8);
  const needsReview = eligibleExterns.filter(e => e.readinessScore >= 7 && e.readinessScore < 8);

  // Conversion funnel data
  const funnelData = [
    { stage: 'Active Externs', count: 245, percentage: 100 },
    { stage: 'Hours Completed', count: 85, percentage: 35 },
    { stage: 'Eligible', count: 32, percentage: 13 },
    { stage: 'Ready to Offer', count: 18, percentage: 7 },
    { stage: 'Offers Extended', count: 15, percentage: 6 },
    { stage: 'Hired YTD', count: 12, percentage: 5 },
  ];

  // Readiness distribution
  const readinessDistribution = [
    { name: 'High (8-10)', value: readyToOffer.length, color: '#54A52D' },
    { name: 'Medium (6-7.9)', value: needsReview.length, color: '#FFAA00' },
    { name: 'Low (<6)', value: eligibleExterns.length - readyToOffer.length - needsReview.length, color: '#D44337' },
  ];

  // Forecast data
  const forecastData = [
    { month: 'Jan', projected: 15, actual: 12 },
    { month: 'Feb', projected: 18, actual: 0 },
    { month: 'Mar', projected: 22, actual: 0 },
    { month: 'Apr', projected: 20, actual: 0 },
    { month: 'May', projected: 25, actual: 0 },
    { month: 'Jun', projected: 28, actual: 0 },
  ];

  // Satisfaction scores
  const satisfactionData = [
    { category: 'Preceptor Support', score: 4.5 },
    { category: 'Clinical Experience', score: 4.3 },
    { category: 'Education Quality', score: 4.7 },
    { category: 'Unit Culture', score: 4.2 },
    { category: 'Career Development', score: 4.4 },
  ];

  return (
    <DashboardLayout
      appName="Nurse Extern Management"
      username="Sarah Mitchell"
      userAvatar="https://api.builder.io/api/v1/image/assets/TEMP/fb0fb83e9b9fce20ba0d38996db76bdb8cc08920?width=64"
      notificationCount={5}
    >
      <div className="w-full space-y-6">
        {/* Header */}
        <div className="flex items-start justify-between">
          <div>
            <h1 className="text-4xl font-bold text-plain-100">Conversion Readiness Dashboard</h1>
            <p className="text-gray-60 mt-1">Track extern readiness and forecast future RN supply</p>
          </div>
          <div className="flex gap-2">
            <Select value={selectedTimeframe} onValueChange={setSelectedTimeframe}>
              <SelectTrigger className="w-[180px]">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="30days">Last 30 Days</SelectItem>
                <SelectItem value="60days">Last 60 Days</SelectItem>
                <SelectItem value="90days">Last 90 Days</SelectItem>
                <SelectItem value="6months">Last 6 Months</SelectItem>
                <SelectItem value="12months">Last 12 Months</SelectItem>
                <SelectItem value="ytd">Year to Date</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </div>

        {/* Key Metrics */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          <MetricCard
            title="Conversion Rate (YTD)"
            value={`${mockConversionMetrics.conversionRate}%`}
            change={mockConversionMetrics.conversionRateChange}
            icon={TrendingUp}
            iconColor="text-green-60"
            iconBgColor="bg-green-10"
          />
          <MetricCard
            title="Conversion Eligible"
            value={mockConversionMetrics.conversionEligible}
            icon={UserCheck}
            iconColor="text-purple-60"
            iconBgColor="bg-purple-10"
          />
          <MetricCard
            title="Avg. Days to Convert"
            value={mockConversionMetrics.avgDaysToConvert}
            change={mockConversionMetrics.avgDaysChange}
            icon={Clock}
            iconColor="text-orange-60"
            iconBgColor="bg-orange-10"
          />
          <MetricCard
            title="Projected RN Supply (6mo)"
            value={mockConversionMetrics.projectedRNSupply}
            icon={Target}
            iconColor="text-blue-60"
            iconBgColor="bg-blue-10"
          />
        </div>

        {/* Conversion Funnel & Readiness Distribution */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <Card>
            <CardHeader>
              <CardTitle className="text-lg">Conversion Funnel</CardTitle>
              <p className="text-sm text-gray-60">Pipeline from active extern to hired RN</p>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {funnelData.map((stage, index) => (
                  <div key={index}>
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-sm font-medium text-plain-100">{stage.stage}</span>
                      <div className="flex items-center gap-2">
                        <span className="text-2xl font-bold text-plain-100">{stage.count}</span>
                        <span className="text-sm text-gray-60">({stage.percentage}%)</span>
                      </div>
                    </div>
                    <div className="w-full bg-gray-10 rounded-full h-3">
                      <div 
                        className="bg-blue-60 h-3 rounded-full transition-all"
                        style={{ width: `${stage.percentage}%` }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="text-lg">Readiness Distribution</CardTitle>
              <p className="text-sm text-gray-60">Extern readiness by score range</p>
            </CardHeader>
            <CardContent>
              <div className="flex items-center justify-center">
                <ResponsiveContainer width="100%" height={250}>
                  <PieChart>
                    <Pie
                      data={readinessDistribution}
                      cx="50%"
                      cy="50%"
                      labelLine={false}
                      label={({ name, percent }) => `${name}: ${(percent * 100).toFixed(0)}%`}
                      outerRadius={80}
                      fill="#8884d8"
                      dataKey="value"
                    >
                      {readinessDistribution.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={entry.color} />
                      ))}
                    </Pie>
                    <Tooltip />
                  </PieChart>
                </ResponsiveContainer>
              </div>
              <div className="mt-4 space-y-2">
                {readinessDistribution.map((item, index) => (
                  <div key={index} className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <div 
                        className="w-3 h-3 rounded-full" 
                        style={{ backgroundColor: item.color }}
                      />
                      <span className="text-sm text-gray-80">{item.name}</span>
                    </div>
                    <span className="text-sm font-semibold text-plain-100">{item.value}</span>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Staffing Forecast */}
        <Card>
          <CardHeader>
            <CardTitle className="text-lg">RN Staffing Forecast</CardTitle>
            <p className="text-sm text-gray-60">Projected conversions vs actual hires</p>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <LineChart data={forecastData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#E2E2E2" />
                <XAxis 
                  dataKey="month" 
                  stroke="#6F6F6F"
                  style={{ fontSize: '12px' }}
                />
                <YAxis 
                  stroke="#6F6F6F"
                  style={{ fontSize: '12px' }}
                />
                <Tooltip 
                  contentStyle={{ 
                    backgroundColor: '#fff', 
                    border: '1px solid #E2E2E2',
                    borderRadius: '8px'
                  }}
                />
                <Line 
                  type="monotone" 
                  dataKey="projected" 
                  stroke="#0077C5" 
                  strokeWidth={3}
                  strokeDasharray="5 5"
                  name="Projected"
                />
                <Line 
                  type="monotone" 
                  dataKey="actual" 
                  stroke="#54A52D" 
                  strokeWidth={3}
                  name="Actual"
                />
              </LineChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        {/* Tabs for Detailed Views */}
        <Tabs defaultValue="ready" className="w-full">
          <TabsList className="grid w-full grid-cols-3">
            <TabsTrigger value="ready">Ready to Offer ({readyToOffer.length})</TabsTrigger>
            <TabsTrigger value="review">Needs Review ({needsReview.length})</TabsTrigger>
            <TabsTrigger value="satisfaction">Satisfaction Metrics</TabsTrigger>
          </TabsList>

          <TabsContent value="ready" className="space-y-4">
            <Card>
              <CardHeader>
                <CardTitle className="text-lg">High Readiness Externs</CardTitle>
                <p className="text-sm text-gray-60">Externs with readiness score ≥ 8.0</p>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {readyToOffer.map((extern) => (
                    <div 
                      key={extern.id} 
                      className="flex items-center justify-between p-4 border border-gray-20 rounded-lg hover:bg-gray-0 cursor-pointer transition-colors"
                      onClick={() => navigate(`/extern/${extern.id}`)}
                    >
                      <div className="flex items-center gap-4">
                        <div className="h-12 w-12 rounded-full bg-blue-60 flex items-center justify-center text-plain-0 text-sm font-bold">
                          {extern.name.split(' ').map(n => n[0]).join('')}
                        </div>
                        <div>
                          <p className="font-semibold text-plain-100">{extern.name}</p>
                          <p className="text-sm text-gray-60">{extern.currentUnit} • {extern.facility}</p>
                        </div>
                      </div>
                      <div className="flex items-center gap-4">
                        <div className="text-right">
                          <p className="text-sm font-medium text-gray-60">Readiness Score</p>
                          <p className="text-2xl font-bold text-green-60">{extern.readinessScore}/10</p>
                        </div>
                        <div className="text-right">
                          <p className="text-sm font-medium text-gray-60">Performance</p>
                          <p className="text-2xl font-bold text-plain-100">{extern.performanceRating}/5</p>
                        </div>
                        <Button className="bg-green-60 hover:bg-green-70" onClick={() => {
                          setSelectedExternForOffer(extern);
                          setSendOfferModalOpen(true);
                        }}>
                          Send Offer
                        </Button>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="review" className="space-y-4">
            <Card>
              <CardHeader>
                <CardTitle className="text-lg">Medium Readiness Externs</CardTitle>
                <p className="text-sm text-gray-60">Externs with readiness score 6.0 - 7.9</p>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {needsReview.map((extern) => (
                    <div 
                      key={extern.id} 
                      className="flex items-center justify-between p-4 border border-gray-20 rounded-lg hover:bg-gray-0 cursor-pointer transition-colors"
                      onClick={() => navigate(`/extern/${extern.id}`)}
                    >
                      <div className="flex items-center gap-4">
                        <div className="h-12 w-12 rounded-full bg-yellow-60 flex items-center justify-center text-plain-0 text-sm font-bold">
                          {extern.name.split(' ').map(n => n[0]).join('')}
                        </div>
                        <div>
                          <p className="font-semibold text-plain-100">{extern.name}</p>
                          <p className="text-sm text-gray-60">{extern.currentUnit} • {extern.facility}</p>
                        </div>
                      </div>
                      <div className="flex items-center gap-4">
                        <div className="text-right">
                          <p className="text-sm font-medium text-gray-60">Readiness Score</p>
                          <p className="text-2xl font-bold text-yellow-60">{extern.readinessScore}/10</p>
                        </div>
                        <div className="text-right">
                          <p className="text-sm font-medium text-gray-60">Hours</p>
                          <p className="text-sm text-plain-100">{extern.hoursCompleted}/{extern.hoursRequired}</p>
                          <Progress value={(extern.hoursCompleted / extern.hoursRequired) * 100} className="w-20 h-2 mt-1" />
                        </div>
                        <Button variant="outline">
                          Review Profile
                        </Button>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="satisfaction" className="space-y-4">
            <Card>
              <CardHeader>
                <CardTitle className="text-lg">Extern Satisfaction Metrics</CardTitle>
                <p className="text-sm text-gray-60">Average satisfaction scores across key areas</p>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={300}>
                  <BarChart data={satisfactionData} layout="vertical">
                    <CartesianGrid strokeDasharray="3 3" stroke="#E2E2E2" />
                    <XAxis 
                      type="number"
                      domain={[0, 5]}
                      stroke="#6F6F6F"
                      style={{ fontSize: '12px' }}
                    />
                    <YAxis 
                      type="category"
                      dataKey="category"
                      width={150}
                      stroke="#6F6F6F"
                      style={{ fontSize: '12px' }}
                    />
                    <Tooltip 
                      contentStyle={{ 
                        backgroundColor: '#fff', 
                        border: '1px solid #E2E2E2',
                        borderRadius: '8px'
                      }}
                    />
                    <Bar dataKey="score" fill="#0077C5" radius={[0, 8, 8, 0]} />
                  </BarChart>
                </ResponsiveContainer>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-6">
                  <Card className="bg-green-0 border-green-20">
                    <CardContent className="pt-4">
                      <div className="flex items-center justify-between">
                        <div>
                          <p className="text-sm font-medium text-green-80">Likely to Convert</p>
                          <p className="text-3xl font-bold text-green-70 mt-1">87%</p>
                        </div>
                        <CheckCircle className="h-8 w-8 text-green-60" />
                      </div>
                    </CardContent>
                  </Card>

                  <Card className="bg-blue-0 border-blue-20">
                    <CardContent className="pt-4">
                      <div className="flex items-center justify-between">
                        <div>
                          <p className="text-sm font-medium text-blue-80">Recommend Program</p>
                          <p className="text-3xl font-bold text-blue-70 mt-1">92%</p>
                        </div>
                        <Award className="h-8 w-8 text-blue-60" />
                      </div>
                    </CardContent>
                  </Card>

                  <Card className="bg-purple-0 border-purple-20">
                    <CardContent className="pt-4">
                      <div className="flex items-center justify-between">
                        <div>
                          <p className="text-sm font-medium text-purple-80">Avg. NPS Score</p>
                          <p className="text-3xl font-bold text-purple-70 mt-1">8.5</p>
                        </div>
                        <TrendingUp className="h-8 w-8 text-purple-60" />
                      </div>
                    </CardContent>
                  </Card>
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>

      {/* Send Offer Modal */}
      {selectedExternForOffer && (
        <SendOfferModal 
          open={sendOfferModalOpen} 
          onOpenChange={setSendOfferModalOpen}
          extern={selectedExternForOffer}
        />
      )}
    </DashboardLayout>
  );
};
