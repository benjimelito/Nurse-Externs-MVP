import React from 'react';
import { Card, CardContent } from '@/components/ui/card';
import { LucideIcon, TrendingUp, TrendingDown } from 'lucide-react';

interface MetricCardProps {
  title: string;
  value: string | number;
  change?: number;
  changeLabel?: string;
  icon: LucideIcon;
  iconColor?: string;
  iconBgColor?: string;
}

export const MetricCard: React.FC<MetricCardProps> = ({
  title,
  value,
  change,
  changeLabel,
  icon: Icon,
  iconColor = 'text-blue-60',
  iconBgColor = 'bg-blue-10'
}) => {
  const isPositive = change !== undefined && change >= 0;
  const TrendIcon = isPositive ? TrendingUp : TrendingDown;
  const trendColor = isPositive ? 'text-green-60' : 'text-red-60';

  return (
    <Card className="hover:shadow-md transition-shadow">
      <CardContent className="pt-5 pb-5">
        <div className="flex items-start justify-between">
          <div className="flex-1">
            <p className="text-sm font-medium text-gray-60">{title}</p>
            <p className="text-2xl font-bold text-plain-100 mt-1">{value}</p>
            {change !== undefined && (
              <div className={`flex items-center gap-1 mt-1 ${trendColor}`}>
                <TrendIcon className="h-3.5 w-3.5" />
                <span className="text-xs font-medium">
                  {Math.abs(change)}% {changeLabel || 'vs last year'}
                </span>
              </div>
            )}
          </div>
          <div className={`${iconBgColor} p-2 rounded-lg`}>
            <Icon className={`h-5 w-5 ${iconColor}`} />
          </div>
        </div>
      </CardContent>
    </Card>
  );
};
