import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { UnitMetrics } from '@/data/externTypes';
import { Building, TrendingUp, AlertCircle } from 'lucide-react';
import { Progress } from '@/components/ui/progress';

interface UnitPerformanceCardProps {
  unit: UnitMetrics;
}

export const UnitPerformanceCard: React.FC<UnitPerformanceCardProps> = ({ unit }) => {
  const getReadinessColor = (score: number) => {
    if (score >= 8) return 'text-green-60';
    if (score >= 6) return 'text-yellow-60';
    return 'text-red-60';
  };

  const getConversionColor = (rate: number) => {
    if (rate >= 75) return 'bg-green-60';
    if (rate >= 60) return 'bg-yellow-60';
    return 'bg-red-60';
  };

  return (
    <Card className="hover:shadow-md transition-shadow">
      <CardHeader className="pb-3">
        <div className="flex items-start justify-between">
          <div>
            <CardTitle className="text-base font-semibold text-plain-100">{unit.unitName}</CardTitle>
            <p className="text-sm text-gray-60 mt-1">{unit.facility}</p>
          </div>
          <div className="p-2 bg-blue-10 rounded-lg">
            <Building className="h-4 w-4 text-blue-60" />
          </div>
        </div>
      </CardHeader>
      <CardContent className="space-y-3">
        <div className="flex items-center justify-between">
          <span className="text-sm text-gray-60">Active Externs</span>
          <span className="text-lg font-bold text-plain-100">{unit.activeExterns}</span>
        </div>
        
        <div>
          <div className="flex items-center justify-between mb-1">
            <span className="text-sm text-gray-60">Avg. Readiness</span>
            <span className={`text-sm font-semibold ${getReadinessColor(unit.avgReadinessScore)}`}>
              {unit.avgReadinessScore}/10
            </span>
          </div>
          <Progress value={unit.avgReadinessScore * 10} className="h-2" />
        </div>

        <div>
          <div className="flex items-center justify-between mb-1">
            <span className="text-sm text-gray-60">Conversion Rate</span>
            <span className="text-sm font-semibold text-plain-100">{unit.conversionRate}%</span>
          </div>
          <div className="w-full bg-gray-10 rounded-full h-2">
            <div 
              className={`h-2 rounded-full ${getConversionColor(unit.conversionRate)}`}
              style={{ width: `${unit.conversionRate}%` }}
            />
          </div>
        </div>

        {unit.pendingCheckIns > 0 && (
          <div className="flex items-center gap-2 p-2 bg-yellow-0 rounded-lg border border-yellow-20">
            <AlertCircle className="h-4 w-4 text-yellow-70" />
            <span className="text-xs text-yellow-80 font-medium">
              {unit.pendingCheckIns} check-in{unit.pendingCheckIns > 1 ? 's' : ''} due
            </span>
          </div>
        )}
      </CardContent>
    </Card>
  );
};
