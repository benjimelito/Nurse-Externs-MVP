import React, { useState } from 'react';
import { DashboardLayout } from '@/components/layout/DashboardLayout';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { MetricCard } from '@/components/extern/MetricCard';
import {
  Users,
  TrendingUp,
  Clock,
  Target,
  CheckCircle,
  AlertTriangle,
  Building2,
  GraduationCap,
  UserCheck
} from 'lucide-react';
import {
  BarChart,
  Bar,
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
  Cell
} from 'recharts';
import {
  mockWorkforceMetrics,
  mockUnits,
  mockFacilities,
  mockPreceptors,
  mockForecastedDemand,
  mockConversionLikelihoods,
  mockPreceptorPerformanceTrends
} from '@/data/mockWorkforceData';

export const AnalyticsDashboard = () => {
  const [selectedView, setSelectedView] = useState<'overview' | 'units' | 'preceptors' | 'predictions'>('overview');

  // Chart data transformations
  const facilityData = mockFacilities.map(f => ({
    name: f.name,
    active: f.activeExterns,
    capacity: f.totalCapacity,
    conversion: f.conversionRate
  }));

  const unitConversionData = mockUnits.map(u => ({
    name: u.name,
    conversionRate: u.conversionRate,
    readiness: u.avgReadinessScore
  }));

  const forecastGapData = mockForecastedDemand.map(d => ({
    unit: d.unit,
    projected: d.projectedOpenings,
    current: d.currentExterns,
    gap: d.gap
  }));

  const preceptorUtilizationData = mockPreceptors.map(p => ({
    name: p.name.split(',')[0],
    utilization: Math.round((p.activeExterns / p.maxCapacity) * 100),
    satisfaction: p.satisfactionScore * 20
  }));

  const conversionFunnelData = [
    { stage: 'Active Externs', count: mockWorkforceMetrics.totalActiveExterns, fill: '#3b82f6' },
    { stage: 'Eligible', count: Math.round(mockWorkforceMetrics.totalActiveExterns * 0.75), fill: '#8b5cf6' },
    { stage: 'Offers Sent', count: mockWorkforceMetrics.offersSent, fill: '#ec4899' },
    { stage: 'Offers Accepted', count: mockWorkforceMetrics.offersAccepted, fill: '#10b981' }
  ];

  const preceptorTrendData = mockPreceptorPerformanceTrends.map(t => ({
    month: t.month,
    performance: t.avgExternPerformance,
    satisfaction: t.satisfactionScore,
    conversion: t.conversionRate
  }));

  return (
    <DashboardLayout
      appName="Extern Workforce Planning"
      username="Jane Smith"
      userAvatar="/placeholder.svg"
      notificationCount={5}
    >
      <div className="w-full space-y-6">
        <div className="flex justify-between items-center">
          <h1 className="text-4xl font-bold text-plain-100">Workforce Analytics</h1>
        </div>

        <Tabs value={selectedView} onValueChange={(v) => setSelectedView(v as any)} className="w-full">
          <TabsList>
            <TabsTrigger value="overview">Overview</TabsTrigger>
            <TabsTrigger value="units">Units & Facilities</TabsTrigger>
            <TabsTrigger value="preceptors">Preceptors</TabsTrigger>
            <TabsTrigger value="predictions">Predictive Insights</TabsTrigger>
          </TabsList>

          <TabsContent value="overview" className="space-y-6">
            {/* Key Metrics */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
              <MetricCard
                title="Total Active Externs"
                value={mockWorkforceMetrics.totalActiveExterns}
                icon={Users}
                iconColor="text-blue-60"
                iconBgColor="bg-blue-10"
              />
              <MetricCard
                title="Conversion Rate"
                value={`${mockWorkforceMetrics.conversionRate}%`}
                change={4.2}
                changeLabel="vs last quarter"
                icon={TrendingUp}
                iconColor="text-green-60"
                iconBgColor="bg-green-10"
              />
              <MetricCard
                title="Avg. Days to Convert"
                value={mockWorkforceMetrics.avgDaysToConvert}
                change={-8.5}
                changeLabel="vs last quarter"
                icon={Clock}
                iconColor="text-purple-60"
                iconBgColor="bg-purple-10"
              />
              <MetricCard
                title="Offer Acceptance Rate"
                value={`${mockWorkforceMetrics.offerAcceptanceRate}%`}
                change={6.3}
                changeLabel="vs last quarter"
                icon={CheckCircle}
                iconColor="text-teal-60"
                iconBgColor="bg-teal-10"
              />
            </div>

            {/* Conversion Funnel & Forecasted Demand */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <Card>
                <CardHeader>
                  <CardTitle>Conversion Funnel</CardTitle>
                  <CardDescription>Pipeline from extern to hire</CardDescription>
                </CardHeader>
                <CardContent>
                  <ResponsiveContainer width="100%" height={300}>
                    <BarChart data={conversionFunnelData} layout="vertical">
                      <CartesianGrid strokeDasharray="3 3" />
                      <XAxis type="number" />
                      <YAxis dataKey="stage" type="category" width={120} />
                      <Tooltip />
                      <Bar dataKey="count" radius={[0, 8, 8, 0]}>
                        {conversionFunnelData.map((entry, index) => (
                          <Cell key={`cell-${index}`} fill={entry.fill} />
                        ))}
                      </Bar>
                    </BarChart>
                  </ResponsiveContainer>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>Forecasted RN Supply Gap</CardTitle>
                  <CardDescription>Q1 2025 projected needs</CardDescription>
                </CardHeader>
                <CardContent>
                  <ResponsiveContainer width="100%" height={300}>
                    <BarChart data={forecastGapData}>
                      <CartesianGrid strokeDasharray="3 3" />
                      <XAxis dataKey="unit" angle={-45} textAnchor="end" height={100} />
                      <YAxis />
                      <Tooltip />
                      <Legend />
                      <Bar dataKey="projected" fill="#3b82f6" name="Projected Openings" />
                      <Bar dataKey="current" fill="#10b981" name="Current Externs" />
                      <Bar dataKey="gap" fill="#ef4444" name="Gap" />
                    </BarChart>
                  </ResponsiveContainer>
                </CardContent>
              </Card>
            </div>

            {/* Facility Performance */}
            <Card>
              <CardHeader>
                <CardTitle>Active Externs by Facility</CardTitle>
                <CardDescription>Current capacity utilization</CardDescription>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={300}>
                  <BarChart data={facilityData}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="name" />
                    <YAxis />
                    <Tooltip />
                    <Legend />
                    <Bar dataKey="active" fill="#3b82f6" name="Active Externs" />
                    <Bar dataKey="capacity" fill="#94a3b8" name="Total Capacity" />
                  </BarChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="units" className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <MetricCard
                title="Total Units"
                value={mockUnits.length}
                icon={Building2}
                iconColor="text-blue-60"
                iconBgColor="bg-blue-10"
              />
              <MetricCard
                title="Avg. Unit Conversion Rate"
                value={`${Math.round(mockUnits.reduce((sum, u) => sum + u.conversionRate, 0) / mockUnits.length)}%`}
                icon={Target}
                iconColor="text-green-60"
                iconBgColor="bg-green-10"
              />
              <MetricCard
                title="Avg. Readiness Score"
                value={Math.round(mockUnits.reduce((sum, u) => sum + u.avgReadinessScore, 0) / mockUnits.length)}
                icon={GraduationCap}
                iconColor="text-purple-60"
                iconBgColor="bg-purple-10"
              />
            </div>

            <Card>
              <CardHeader>
                <CardTitle>Unit Conversion Rates & Readiness</CardTitle>
                <CardDescription>Performance across units</CardDescription>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={400}>
                  <BarChart data={unitConversionData}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="name" angle={-45} textAnchor="end" height={100} />
                    <YAxis />
                    <Tooltip />
                    <Legend />
                    <Bar dataKey="conversionRate" fill="#3b82f6" name="Conversion Rate %" />
                    <Bar dataKey="readiness" fill="#10b981" name="Readiness Score" />
                  </BarChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>

            {/* Unit Details Table */}
            <Card>
              <CardHeader>
                <CardTitle>Unit Details</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="overflow-x-auto">
                  <table className="w-full">
                    <thead>
                      <tr className="border-b border-gray-20">
                        <th className="text-left py-3 px-4 text-sm font-semibold text-gray-60">Unit</th>
                        <th className="text-left py-3 px-4 text-sm font-semibold text-gray-60">Facility</th>
                        <th className="text-right py-3 px-4 text-sm font-semibold text-gray-60">Active</th>
                        <th className="text-right py-3 px-4 text-sm font-semibold text-gray-60">Capacity</th>
                        <th className="text-right py-3 px-4 text-sm font-semibold text-gray-60">Conversion %</th>
                        <th className="text-right py-3 px-4 text-sm font-semibold text-gray-60">Openings</th>
                      </tr>
                    </thead>
                    <tbody>
                      {mockUnits.map((unit) => (
                        <tr key={unit.id} className="border-b border-gray-10 hover:bg-gray-5">
                          <td className="py-3 px-4 text-sm font-medium text-plain-100">{unit.name}</td>
                          <td className="py-3 px-4 text-sm text-gray-60">{unit.facility}</td>
                          <td className="py-3 px-4 text-sm text-right text-plain-100">{unit.activeExterns}</td>
                          <td className="py-3 px-4 text-sm text-right text-gray-60">{unit.capacity}</td>
                          <td className="py-3 px-4 text-sm text-right">
                            <span className="text-green-60 font-semibold">{unit.conversionRate}%</span>
                          </td>
                          <td className="py-3 px-4 text-sm text-right">
                            <span className="text-orange-60 font-semibold">{unit.openPositions}</span>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="preceptors" className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <MetricCard
                title="Total Preceptors"
                value={mockPreceptors.length}
                icon={UserCheck}
                iconColor="text-blue-60"
                iconBgColor="bg-blue-10"
              />
              <MetricCard
                title="Avg. Preceptor Utilization"
                value={`${mockWorkforceMetrics.preceptorUtilization}%`}
                icon={Target}
                iconColor="text-green-60"
                iconBgColor="bg-green-10"
              />
              <MetricCard
                title="Avg. Satisfaction Score"
                value={`${(mockPreceptors.reduce((sum, p) => sum + p.satisfactionScore, 0) / mockPreceptors.length).toFixed(1)}/5.0`}
                icon={CheckCircle}
                iconColor="text-purple-60"
                iconBgColor="bg-purple-10"
              />
            </div>

            <Card>
              <CardHeader>
                <CardTitle>Preceptor Utilization & Satisfaction</CardTitle>
                <CardDescription>Engagement metrics</CardDescription>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={300}>
                  <BarChart data={preceptorUtilizationData}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="name" />
                    <YAxis />
                    <Tooltip />
                    <Legend />
                    <Bar dataKey="utilization" fill="#3b82f6" name="Utilization %" />
                    <Bar dataKey="satisfaction" fill="#10b981" name="Satisfaction Score (x20)" />
                  </BarChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Preceptor Performance Trends</CardTitle>
                <CardDescription>Sarah Mitchell - Last 3 months</CardDescription>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={300}>
                  <LineChart data={preceptorTrendData}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="month" />
                    <YAxis />
                    <Tooltip />
                    <Legend />
                    <Line type="monotone" dataKey="performance" stroke="#3b82f6" strokeWidth={2} name="Extern Performance" />
                    <Line type="monotone" dataKey="satisfaction" stroke="#10b981" strokeWidth={2} name="Satisfaction" />
                    <Line type="monotone" dataKey="conversion" stroke="#8b5cf6" strokeWidth={2} name="Conversion %" />
                  </LineChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="predictions" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle>Conversion Likelihood Predictions</CardTitle>
                <CardDescription>AI-powered insights on extern conversion probability</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {mockConversionLikelihoods.map((prediction) => (
                    <div key={prediction.externId} className="border border-gray-20 rounded-lg p-4">
                      <div className="flex items-start justify-between mb-3">
                        <div>
                          <h4 className="font-semibold text-plain-100">{prediction.externName}</h4>
                          <p className="text-sm text-gray-60">Readiness: {prediction.readinessScore} | Performance: {prediction.performanceRating}/5.0</p>
                        </div>
                        <div className="text-right">
                          <div className={`text-2xl font-bold ${
                            prediction.likelihood >= 80 ? 'text-green-60' :
                            prediction.likelihood >= 60 ? 'text-yellow-60' :
                            'text-red-60'
                          }`}>
                            {prediction.likelihood}%
                          </div>
                          <p className="text-xs text-gray-60">Conversion Likelihood</p>
                        </div>
                      </div>
                      
                      {prediction.riskFactors.length > 0 && (
                        <div className="mb-3">
                          <div className="flex items-center gap-2 mb-2">
                            <AlertTriangle className="h-4 w-4 text-orange-60" />
                            <span className="text-sm font-medium text-gray-60">Risk Factors:</span>
                          </div>
                          <ul className="list-disc list-inside text-sm text-gray-60 ml-6">
                            {prediction.riskFactors.map((risk, idx) => (
                              <li key={idx}>{risk}</li>
                            ))}
                          </ul>
                        </div>
                      )}
                      
                      <div>
                        <div className="flex items-center gap-2 mb-2">
                          <Target className="h-4 w-4 text-blue-60" />
                          <span className="text-sm font-medium text-gray-60">Recommendations:</span>
                        </div>
                        <ul className="list-disc list-inside text-sm text-blue-60 ml-6">
                          {prediction.recommendations.map((rec, idx) => (
                            <li key={idx}>{rec}</li>
                          ))}
                        </ul>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Forecasted Graduations</CardTitle>
                <CardDescription>Next 6 months by cohort</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  <div className="flex items-center justify-between p-3 bg-blue-10 rounded-lg">
                    <div>
                      <p className="font-semibold text-plain-100">Spring 2024 Cohort</p>
                      <p className="text-sm text-gray-60">Graduating: May 2024</p>
                    </div>
                    <div className="text-right">
                      <p className="text-2xl font-bold text-blue-60">28</p>
                      <p className="text-xs text-gray-60">externs</p>
                    </div>
                  </div>
                  <div className="flex items-center justify-between p-3 bg-purple-10 rounded-lg">
                    <div>
                      <p className="font-semibold text-plain-100">Fall 2024 Cohort</p>
                      <p className="text-sm text-gray-60">Graduating: Jan 2025</p>
                    </div>
                    <div className="text-right">
                      <p className="text-2xl font-bold text-purple-60">32</p>
                      <p className="text-xs text-gray-60">externs</p>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </DashboardLayout>
  );
};
