import React from 'react';
import { LineChart, Line, ResponsiveContainer } from 'recharts';

interface MiniTrendChartProps {
  data: Array<{ month: string; patients: number }>;
  className?: string;
}

export const MiniTrendChart: React.FC<MiniTrendChartProps> = ({ data, className = "" }) => {
  return (
    <div className={`h-12 w-full ${className}`}>
      <ResponsiveContainer width="100%" height="100%">
        <LineChart data={data} margin={{ top: 2, right: 2, bottom: 2, left: 2 }}>
          <Line 
            type="monotone" 
            dataKey="patients" 
            stroke="hsl(var(--primary))" 
            strokeWidth={2}
            dot={false}
            activeDot={false}
          />
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
};