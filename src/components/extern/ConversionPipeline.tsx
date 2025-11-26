import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { ArrowRight } from 'lucide-react';

interface PipelineStage {
  name: string;
  count: number;
  percentage: number;
}

interface ConversionPipelineProps {
  stages: PipelineStage[];
}

export const ConversionPipeline: React.FC<ConversionPipelineProps> = ({ stages }) => {
  const maxCount = Math.max(...stages.map(s => s.count));

  return (
    <Card>
      <CardHeader>
        <CardTitle className="text-lg font-semibold text-plain-100">Conversion Pipeline</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="space-y-6">
          {stages.map((stage, index) => (
            <div key={stage.name}>
              <div className="flex items-center justify-between mb-2">
                <div className="flex items-center gap-3">
                  <span className="text-sm font-medium text-plain-100">{stage.name}</span>
                  {index < stages.length - 1 && (
                    <ArrowRight className="h-4 w-4 text-gray-40" />
                  )}
                </div>
                <div className="flex items-center gap-3">
                  <span className="text-2xl font-bold text-plain-100">{stage.count}</span>
                  <span className="text-sm text-gray-60">({stage.percentage}%)</span>
                </div>
              </div>
              <div className="w-full bg-gray-10 rounded-full h-3">
                <div 
                  className="bg-blue-60 h-3 rounded-full transition-all duration-300"
                  style={{ width: `${(stage.count / maxCount) * 100}%` }}
                />
              </div>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  );
};
