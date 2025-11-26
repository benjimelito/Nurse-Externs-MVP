import React, { useState, useRef } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Sheet, SheetContent, SheetHeader, SheetTitle } from '@/components/ui/sheet';
import { Target, ArrowLeft } from 'lucide-react';
import { OptimizationDetailView } from './OptimizationDetailView';
import { mockOptimizationRecommendations, mockHistoricalOptimizations } from '@/data/mockOptimizationData';
import type { OptimizationRecommendation } from '@/data/optimizationTypes';

interface SuggestedProposalsSectionProps {
  activeTab: string;
}

const getPriorityColor = (priority: string) => {
  switch (priority) {
    case 'high':
      return 'bg-red-0 text-red-100 border-red-20';
    case 'medium':
      return 'bg-yellow-0 text-yellow-100 border-yellow-20';
    case 'low':
      return 'bg-green-0 text-green-100 border-green-20';
    default:
      return 'bg-gray-0 text-gray-100 border-gray-20';
  }
};

const getStatusColor = (status: string) => {
  switch (status) {
    case 'pending':
      return 'bg-orange-0 text-orange-100 border-orange-20';
    case 'in-progress':
      return 'bg-blue-0 text-blue-100 border-blue-20';
    case 'completed':
      return 'bg-green-0 text-green-100 border-green-20';
    default:
      return 'bg-gray-0 text-gray-100 border-gray-20';
  }
};

export const SuggestedProposalsSection: React.FC<SuggestedProposalsSectionProps> = ({ activeTab }) => {
  const [selectedRecommendation, setSelectedRecommendation] = useState<OptimizationRecommendation | null>(null);
  const titleRef = useRef<HTMLDivElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
      minimumFractionDigits: 0,
      maximumFractionDigits: 0,
    }).format(amount);
  };

  const calculateROI = (savings: number, revenue: number) => {
    return ((savings / revenue) * 100).toFixed(1);
  };

  // Sort recommendations by priority (high first) and projected savings
  const highPriorityRecommendations = mockOptimizationRecommendations.filter(r => r.priority === 'high');
  const otherRecommendations = mockOptimizationRecommendations.filter(r => r.priority !== 'high');
  const allRecommendations = [...highPriorityRecommendations, ...otherRecommendations];

  if (activeTab === 'history') {
    return (
      <div className="w-full space-y-4">
        {mockHistoricalOptimizations.map(optimization => {
          const roiPercent = calculateROI(optimization.projectedSavings, optimization.currentRevenue);

          return (
            <Card key={optimization.id} className="opacity-90 hover:opacity-100 transition-opacity cursor-pointer"
                  onClick={() => setSelectedRecommendation(optimization)}>
              <CardHeader className="pb-3">
                <div className="flex justify-between items-start">
                  <div>
                    <CardTitle className="text-base text-plain-100 flex items-center gap-2">
                      <Target className="h-4 w-4" />
                      {optimization.title}
                    </CardTitle>
                    <CardDescription className="mt-1">
                      {optimization.facilitiesCount} facilities, {optimization.serviceLinesCount} service lines, {optimization.payersCount} payers
                    </CardDescription>
                  </div>
                  <Badge className="bg-green-0 text-green-100 border-green-20">COMPLETED</Badge>
                </div>
              </CardHeader>
              <CardContent>
                <div className="space-y-2">
                  <div className="flex justify-between items-center">
                    <div>
                      <div className="text-sm text-gray-60">Total Savings Achieved</div>
                      <div className="font-medium text-green-60">
                        {formatCurrency(optimization.projectedSavings)}
                      </div>
                    </div>
                    <div className="text-right">
                      <div className="text-sm text-gray-60">ROI</div>
                      <div className="text-sm font-medium text-green-60">
                        +{roiPercent}%
                      </div>
                    </div>
                  </div>
                  <div className="flex justify-between items-center pt-2 border-t">
                    <span className="text-xs text-gray-50">Completed: {optimization.lastAnalyzed}</span>
                    <Button 
                      size="sm" 
                      variant="ghost" 
                      className="text-xs hover:bg-blue-10"
                      onClick={(e) => {
                        e.stopPropagation();
                        setSelectedRecommendation(optimization);
                      }}
                    >
                      View Details
                    </Button>
                  </div>
                </div>
              </CardContent>
            </Card>
          );
        })}
      </div>
    );
  }

  return (
    <>
      <div className="w-full space-y-4">
        {allRecommendations.map(recommendation => {
          const roiPercent = calculateROI(recommendation.projectedSavings, recommendation.currentRevenue);
          const isHighPriority = recommendation.priority === 'high';
          
          return (
            <Card key={recommendation.id} className="hover:shadow-md transition-shadow cursor-pointer"
                  onClick={() => setSelectedRecommendation(recommendation)}>
              <CardHeader className="pb-3">
                <div className="flex justify-between items-start">
                  <div>
                    <CardTitle className="text-lg text-plain-100 flex items-center gap-2">
                      <Target className="h-5 w-5" />
                      {recommendation.title}
                    </CardTitle>
                    {/* Scope Tags */}
                    <div className="flex items-center gap-2 mt-2 mb-3">
                      <span className="px-2 py-1 bg-gray-0 text-gray-60 text-xs rounded-md">{recommendation.facilitiesCount} Facilities</span>
                      <span className="px-2 py-1 bg-gray-0 text-gray-60 text-xs rounded-md">{recommendation.serviceLinesCount} Service Lines</span>
                      <span className="px-2 py-1 bg-gray-0 text-gray-60 text-xs rounded-md">{recommendation.payersCount} Payers</span>
                    </div>
                    <CardDescription className="mt-1 max-w-2xl">
                      {recommendation.description}
                    </CardDescription>
                  </div>
                  <Badge className={getPriorityColor(recommendation.priority)} variant="outline">
                    {recommendation.priority.toUpperCase()}
                  </Badge>
                </div>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {/* Financial Projections */}
                  <div className="grid grid-cols-3 gap-4 p-4 bg-gray-0 rounded-lg">
                    <div>
                      <div className="text-sm text-gray-60 mb-1">Projected Annual Savings</div>
                      <div className="text-2xl font-bold text-green-60">
                        {formatCurrency(recommendation.projectedSavings)}
                      </div>
                    </div>
                    <div>
                      <div className="text-sm text-gray-60 mb-1">ROI</div>
                      <div className="text-lg font-semibold text-green-60">
                        +{roiPercent}%
                      </div>
                    </div>
                    <div>
                      <div className="text-sm text-gray-60 mb-1">Confidence</div>
                      <div className={`text-lg font-semibold ${recommendation.confidence > 80 ? 'text-green-60' : recommendation.confidence > 60 ? 'text-yellow-60' : 'text-red-60'}`}>
                        {recommendation.confidence}%
                      </div>
                    </div>
                  </div>

                  <div className="flex justify-between items-center pt-2 border-t">
                    <div className="flex items-center gap-4 text-xs text-gray-50">
                      <span>Last analyzed: {recommendation.lastAnalyzed}</span>
                      <span>Payback: {recommendation.paybackPeriod} months</span>
                    </div>
                    <Button 
                      size="sm" 
                      variant="outline"
                      onClick={(e) => {
                        e.stopPropagation();
                        setSelectedRecommendation(recommendation);
                      }}
                    >
                      View Implementation Plan
                    </Button>
                  </div>
                </div>
              </CardContent>
            </Card>
          );
        })}
      </div>

      {/* Side Panel for Detail View */}
      <Sheet open={!!selectedRecommendation} onOpenChange={(open) => !open && setSelectedRecommendation(null)}>
        <SheetContent side="right" className="!w-[75vw] !max-w-[75vw] min-w-[75vw] p-0 bg-gray-0 [&>button]:hidden" style={{ width: '75vw', maxWidth: '75vw' }}>
          <div ref={containerRef} className="h-full overflow-y-auto">
            <SheetHeader className="sticky top-0 z-10 bg-white p-6 border-b">
              <SheetTitle className="text-left grid grid-cols-[auto_1fr_auto] md:grid-cols-[auto_2fr_auto] lg:grid-cols-[auto_3fr_auto] items-center w-full gap-4">
                <div className="flex justify-start">
                  <Button 
                    variant="ghost" 
                    size="sm" 
                    onClick={() => setSelectedRecommendation(null)}
                    className="h-8 w-8 p-0 hover:bg-gray-10"
                  >
                    <ArrowLeft className="h-4 w-4" />
                  </Button>
                </div>
                <div className="text-center whitespace-nowrap overflow-hidden text-ellipsis">
                  {selectedRecommendation?.title}
                </div>
                <div></div>
              </SheetTitle>
            </SheetHeader>
            <div className="p-6">
              {selectedRecommendation && (
                <OptimizationDetailView 
                  recommendation={selectedRecommendation} 
                  onBack={() => setSelectedRecommendation(null)}
                  titleRef={titleRef}
                />
              )}
            </div>
          </div>
        </SheetContent>
      </Sheet>
    </>
  );
};