import React, { useState, useMemo } from 'react';
import { DashboardLayout } from '@/components/layout/DashboardLayout';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Badge } from '@/components/ui/badge';
import { mockExterns, mockUnitMetrics, mockConversionMetrics } from '@/data/mockExternData';
import { 
  TrendingUp, TrendingDown, Users, Target, Clock, Award,
  Download, Building2, BarChart3, Calendar
} from 'lucide-react';
import { 
  LineChart, Line, BarChart, Bar, XAxis, YAxis, CartesianGrid, 
  Tooltip, ResponsiveContainer, Legend 
} from 'recharts';
import { useToast } from '@/hooks/use-toast';

export const LeadershipDashboard = () => {
  const { toast } = useToast();
  const [timeframe, setTimeframe] = useState('30days');
  const [selectedFacility, setSelectedFacility] = useState('all');

  // Calculate metrics based on selected facility
  const filteredExterns = useMemo(() => {
    if (selectedFacility === 'all') return mockExterns;
    return mockExterns.filter(e => e.facility === selectedFacility);
  }, [selectedFacility]);

  const facilities = Array.from(new Set(mockExterns.map(e => e.facility)));

  // Monthly comparison data
  const monthlyComparisonData = [
    { month: 'Aug', active: 42, conversions: 3, eligible: 8 },
    { month: 'Sep', active: 48, conversions: 5, eligible: 10 },
    { month: 'Oct', active: 52, conversions: 4, eligible: 12 },
    { month: 'Nov', active: 55, conversions: 6, eligible: 14 },
    { month: 'Dec', active: 58, conversions: 8, eligible: 16 },
    { month: 'Jan', active: 62, conversions: 7, eligible: 18 },
  ];

  // Facility performance comparison
  const facilityPerformanceData = [
    { facility: 'Memorial', active: 24, conversionRate: 68, avgReadiness: 7.2 },
    { facility: 'Regional', active: 18, conversionRate: 72, avgReadiness: 7.5 },
    { facility: 'Central', active: 12, conversionRate: 65, avgReadiness: 6.8 },
    { facility: 'Westside', active: 8, conversionRate: 75, avgReadiness: 7.8 },
  ];

  const handleExportReport = () => {
    toast({
      title: 'Generating Report',
      description: 'Your leadership report is being prepared for download...',
    });
  };

  const getMetricChange = (current: number, previous: number) => {
    const change = ((current - previous) / previous) * 100;
    return {
      value: Math.abs(change).toFixed(1),
      isPositive: change > 0,
    };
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
        <div className="flex items-start justify-between">
          <div>
            <h1 className="text-4xl font-bold text-plain-100">Leadership Dashboard</h1>
            <p className="text-gray-60 mt-1">Executive view of extern program performance</p>
          </div>
          <div className="flex gap-2">
            <Select value={timeframe} onValueChange={setTimeframe}>
              <SelectTrigger className="w-[150px]">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="30days">Last 30 Days</SelectItem>
                <SelectItem value="60days">Last 60 Days</SelectItem>
                <SelectItem value="90days">Last 90 Days</SelectItem>
                <SelectItem value="ytd">Year to Date</SelectItem>
              </SelectContent>
            </Select>
            <Button onClick={handleExportReport} className="gap-2 bg-blue-60 hover:bg-blue-70">
              <Download className="h-4 w-4" />
              Export Report
            </Button>
          </div>
        </div>

        {/* Facility Filter */}
        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center gap-4">
              <Building2 className="h-5 w-5 text-blue-60" />
              <Label className="text-sm font-medium text-gray-80">Filter by Facility:</Label>
              <Select value={selectedFacility} onValueChange={setSelectedFacility}>
                <SelectTrigger className="w-[200px]">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Facilities</SelectItem>
                  {facilities.map(facility => (
                    <SelectItem key={facility} value={facility}>{facility}</SelectItem>
                  ))}
                </SelectContent>
              </Select>
              <Badge variant="secondary" className="ml-auto">
                {filteredExterns.length} Active Externs
              </Badge>
            </div>
          </CardContent>
        </Card>

        {/* Key Performance Metrics */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <Card>
            <CardContent className="pt-6">
              <div className="flex items-center justify-between mb-2">
                <p className="text-sm font-medium text-gray-60">Total Active</p>
                <Users className="h-4 w-4 text-blue-60" />
              </div>
              <p className="text-3xl font-bold text-plain-100">
                {filteredExterns.filter(e => e.status === 'Active').length}
              </p>
              <div className="flex items-center gap-1 mt-2">
                <TrendingUp className="h-3 w-3 text-green-60" />
                <span className="text-sm text-green-60">+12% vs last month</span>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="pt-6">
              <div className="flex items-center justify-between mb-2">
                <p className="text-sm font-medium text-gray-60">Conversion Rate</p>
                <Target className="h-4 w-4 text-purple-60" />
              </div>
              <p className="text-3xl font-bold text-plain-100">
                {mockConversionMetrics.conversionRate}%
              </p>
              <div className="flex items-center gap-1 mt-2">
                <TrendingUp className="h-3 w-3 text-green-60" />
                <span className="text-sm text-green-60">
                  +{mockConversionMetrics.conversionRateChange}% vs last period
                </span>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="pt-6">
              <div className="flex items-center justify-between mb-2">
                <p className="text-sm font-medium text-gray-60">Avg Time to Convert</p>
                <Clock className="h-4 w-4 text-orange-60" />
              </div>
              <p className="text-3xl font-bold text-plain-100">
                {mockConversionMetrics.avgDaysToConvert}
              </p>
              <p className="text-xs text-gray-60 mt-2">days</p>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="pt-6">
              <div className="flex items-center justify-between mb-2">
                <p className="text-sm font-medium text-gray-60">Projected Supply (6mo)</p>
                <Award className="h-4 w-4 text-green-60" />
              </div>
              <p className="text-3xl font-bold text-plain-100">
                {mockConversionMetrics.projectedRNSupply}
              </p>
              <p className="text-xs text-gray-60 mt-2">new RN hires</p>
            </CardContent>
          </Card>
        </div>

        {/* Trends & Comparisons */}
        <Tabs defaultValue="trends" className="w-full">
          <TabsList className="grid w-full grid-cols-3">
            <TabsTrigger value="trends">Monthly Trends</TabsTrigger>
            <TabsTrigger value="facilities">Facility Comparison</TabsTrigger>
            <TabsTrigger value="units">Unit Performance</TabsTrigger>
          </TabsList>

          <TabsContent value="trends" className="space-y-4">
            <Card>
              <CardHeader>
                <CardTitle className="text-lg">Program Growth & Conversion Trends</CardTitle>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={350}>
                  <LineChart data={monthlyComparisonData}>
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
                    <Legend />
                    <Line 
                      type="monotone" 
                      dataKey="active" 
                      stroke="#0077C5" 
                      strokeWidth={3}
                      name="Active Externs"
                    />
                    <Line 
                      type="monotone" 
                      dataKey="eligible" 
                      stroke="#8B57C8" 
                      strokeWidth={3}
                      name="Conversion Eligible"
                    />
                    <Line 
                      type="monotone" 
                      dataKey="conversions" 
                      stroke="#54A52D" 
                      strokeWidth={3}
                      name="Conversions"
                    />
                  </LineChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="facilities" className="space-y-4">
            <Card>
              <CardHeader>
                <CardTitle className="text-lg">Cross-Facility Performance</CardTitle>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={350}>
                  <BarChart data={facilityPerformanceData}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#E2E2E2" />
                    <XAxis 
                      dataKey="facility" 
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
                    <Legend />
                    <Bar dataKey="active" fill="#0077C5" name="Active Externs" radius={[8, 8, 0, 0]} />
                    <Bar dataKey="conversionRate" fill="#54A52D" name="Conversion Rate %" radius={[8, 8, 0, 0]} />
                  </BarChart>
                </ResponsiveContainer>

                <div className="mt-6 space-y-3">
                  {facilityPerformanceData.map((facility, index) => (
                    <div key={index} className="flex items-center justify-between p-4 bg-gray-0 rounded-lg">
                      <div>
                        <p className="font-semibold text-plain-100">{facility.facility} Medical Center</p>
                        <p className="text-sm text-gray-60">{facility.active} active externs</p>
                      </div>
                      <div className="flex items-center gap-6">
                        <div className="text-right">
                          <p className="text-xs text-gray-60">Conversion Rate</p>
                          <p className="text-lg font-semibold text-green-60">{facility.conversionRate}%</p>
                        </div>
                        <div className="text-right">
                          <p className="text-xs text-gray-60">Avg Readiness</p>
                          <p className="text-lg font-semibold text-plain-100">{facility.avgReadiness}/10</p>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="units" className="space-y-4">
            <Card>
              <CardHeader>
                <CardTitle className="text-lg">Top Performing Units</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {mockUnitMetrics.slice(0, 5).map((unit, index) => (
                    <div key={index} className="flex items-center justify-between p-4 border border-gray-20 rounded-lg">
                      <div>
                        <p className="font-semibold text-plain-100">{unit.unitName}</p>
                        <p className="text-sm text-gray-60">{unit.facility}</p>
                      </div>
                      <div className="flex items-center gap-4">
                        <div className="text-center px-4">
                          <p className="text-xs text-gray-60">Active</p>
                          <p className="text-lg font-semibold text-blue-60">{unit.activeExterns}</p>
                        </div>
                        <div className="text-center px-4 border-l border-gray-20">
                          <p className="text-xs text-gray-60">Conv. Rate</p>
                          <p className="text-lg font-semibold text-green-60">{unit.conversionRate}%</p>
                        </div>
                        <div className="text-center px-4 border-l border-gray-20">
                          <p className="text-xs text-gray-60">Readiness</p>
                          <p className="text-lg font-semibold text-plain-100">{unit.avgReadinessScore}/10</p>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </DashboardLayout>
  );
};

function Label({ className, children }: { className?: string; children: React.ReactNode }) {
  return <span className={className}>{children}</span>;
}
