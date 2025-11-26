import React from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Progress } from '@/components/ui/progress';
import { 
  ArrowLeft, 
  TrendingUp, 
  Building, 
  Activity, 
  DollarSign, 
  Users, 
  Calendar,
  AlertTriangle,
  CheckCircle,
  Clock,
  Target
} from 'lucide-react';
import { OptimizationRecommendation } from '@/data/optimizationTypes';

interface OptimizationDetailViewProps {
  recommendation: OptimizationRecommendation;
  onBack: () => void;
  titleRef?: React.RefObject<HTMLDivElement>;
}

export const OptimizationDetailView: React.FC<OptimizationDetailViewProps> = ({ 
  recommendation, 
  onBack,
  titleRef
}) => {
  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
      minimumFractionDigits: 0,
      maximumFractionDigits: 0,
    }).format(amount);
  };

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

  const getRiskColor = (risk: string) => {
    switch (risk) {
      case 'high':
        return 'text-red-60';
      case 'medium':
        return 'text-yellow-60';
      case 'low':
        return 'text-green-60';
      default:
        return 'text-gray-60';
    }
  };

  const getLeverageColor = (leverage: string) => {
    switch (leverage) {
      case 'high':
        return 'bg-green-0 text-green-100 border-green-20';
      case 'medium':
        return 'bg-yellow-0 text-yellow-100 border-yellow-20';
      case 'low':
        return 'bg-red-0 text-red-100 border-red-20';
      default:
        return 'bg-gray-0 text-gray-100 border-gray-20';
    }
  };

  return (
    <div className="space-y-6">

      {/* Title Card */}
      <Card ref={titleRef}>
        <CardHeader>
          <div className="flex justify-between items-start">
            <div className="space-y-2">
              <div className="flex items-center gap-2">
                <CardTitle className="text-2xl text-plain-100">{recommendation.title}</CardTitle>
                <Badge className={getPriorityColor(recommendation.priority)}>
                  {recommendation.priority.toUpperCase()} PRIORITY
                </Badge>
              </div>
              <CardDescription className="text-base max-w-3xl">
                {recommendation.description}
              </CardDescription>
            </div>
          </div>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            <div className="text-center">
              <div className="text-3xl font-bold text-green-60">{formatCurrency(recommendation.projectedSavings)}</div>
              <div className="text-sm text-gray-60">Projected Annual Savings</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-semibold text-plain-100">{recommendation.confidence}%</div>
              <div className="text-sm text-gray-60">Confidence Level</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-semibold text-plain-100">{recommendation.paybackPeriod} months</div>
              <div className="text-sm text-gray-60">Payback Period</div>
            </div>
            <div className="text-center">
              <div className={`text-2xl font-semibold ${getRiskColor(recommendation.riskLevel)}`}>
                {recommendation.riskLevel.toUpperCase()}
              </div>
              <div className="text-sm text-gray-60">Risk Level</div>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Overview Section */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <TrendingUp className="h-5 w-5" />
            Overview
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 gap-6">
            <div>
              <h4 className="font-semibold mb-4">Scope Summary</h4>
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <Building className="h-4 w-4 text-gray-60" />
                    <span>Facilities</span>
                  </div>
                  <span className="font-semibold">{recommendation.facilitiesCount}</span>
                </div>
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <Activity className="h-4 w-4 text-gray-60" />
                    <span>Service Lines</span>
                  </div>
                  <span className="font-semibold">{recommendation.serviceLinesCount}</span>
                </div>
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <Users className="h-4 w-4 text-gray-60" />
                    <span>Payers</span>
                  </div>
                  <span className="font-semibold">{recommendation.payersCount}</span>
                </div>
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <DollarSign className="h-4 w-4 text-gray-60" />
                    <span>Current Revenue</span>
                  </div>
                  <span className="font-semibold">{formatCurrency(recommendation.currentRevenue)}</span>
                </div>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Facilities Section */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Building className="h-5 w-5" />
            Facilities
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid gap-4">
            {recommendation.facilitiesInvolved.map((facility) => (
              <div key={facility.facilityId} className="p-4 bg-gray-0 rounded-lg">
                <div className="flex justify-between items-center">
                  <div>
                    <h4 className="font-semibold text-plain-100">{facility.facilityName}</h4>
                    <p className="text-sm text-gray-60">
                      Current Volume: {facility.currentVolume.toLocaleString()} → 
                      Projected: {facility.projectedVolume.toLocaleString()}
                    </p>
                  </div>
                  <div className="text-right">
                    <div className="text-lg font-semibold text-green-60">
                      {formatCurrency(facility.savings)}
                    </div>
                    <div className="text-sm text-gray-60">Annual Savings</div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Service Lines Section */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Activity className="h-5 w-5" />
            Service Lines
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid gap-4">
            {recommendation.serviceLines.map((service) => (
              <div key={service.serviceLineId} className="p-4 bg-gray-0 rounded-lg">
                <div className="space-y-4">
                  <div className="flex justify-between items-center">
                    <h4 className="font-semibold text-plain-100">{service.serviceLineName}</h4>
                    <div className="text-lg font-semibold text-green-60">
                      {formatCurrency(service.savings)}
                    </div>
                  </div>
                  <div className="grid grid-cols-3 gap-4 text-sm">
                    <div>
                      <div className="text-gray-60">Current Rate</div>
                      <div className="font-medium">{formatCurrency(service.currentRate)}</div>
                    </div>
                    <div>
                      <div className="text-gray-60">Optimized Rate</div>
                      <div className="font-medium">{formatCurrency(service.optimizedRate)}</div>
                    </div>
                    <div>
                      <div className="text-gray-60">Volume Impact</div>
                      <div className="font-medium">{service.volumeImpact.toLocaleString()}</div>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Payers Section */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Users className="h-5 w-5" />
            Payers
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid gap-4">
            {recommendation.payers.map((payer) => (
              <div key={payer.payerId} className="p-4 bg-gray-0 rounded-lg">
                <div className="space-y-4">
                  <div className="flex justify-between items-center">
                    <div>
                      <h4 className="font-semibold text-plain-100">{payer.payerName}</h4>
                      <div className="flex items-center gap-2 mt-1">
                        <Calendar className="h-3 w-3 text-gray-60" />
                        <span className="text-sm text-gray-60">Expires: {payer.renegotiationDate}</span>
                        <Badge className={getLeverageColor(payer.leverage)} variant="outline">
                          {payer.leverage} leverage
                        </Badge>
                      </div>
                    </div>
                    <div className="text-right">
                      <div className="text-lg font-semibold text-green-60">
                        +{formatCurrency(payer.optimizedContractValue - payer.currentContractValue)}
                      </div>
                      <div className="text-sm text-gray-60">Potential Increase</div>
                    </div>
                  </div>
                  <div className="grid grid-cols-2 gap-4 text-sm">
                    <div>
                      <div className="text-gray-60">Current Value</div>
                      <div className="font-medium">{formatCurrency(payer.currentContractValue)}</div>
                    </div>
                    <div>
                      <div className="text-gray-60">Optimized Value</div>
                      <div className="font-medium">{formatCurrency(payer.optimizedContractValue)}</div>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Implementation Section */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Target className="h-5 w-5" />
            Implementation Roadmap
          </CardTitle>
          <CardDescription>
            Recommended steps to achieve projected savings
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-6">
          <div className="space-y-4">
            <div className="flex items-center gap-4 p-4 bg-gray-0 rounded-lg">
              <CheckCircle className="h-5 w-5 text-green-60" />
              <div className="flex-1">
                <div className="font-medium">Data Collection & Analysis</div>
                <div className="text-sm text-gray-60">Gather market data and competitor rates</div>
              </div>
              <Badge variant="outline">2 weeks</Badge>
            </div>
            <div className="flex items-center gap-4 p-4 bg-gray-0 rounded-lg">
              <Clock className="h-5 w-5 text-yellow-60" />
              <div className="flex-1">
                <div className="font-medium">Stakeholder Alignment</div>
                <div className="text-sm text-gray-60">Align leadership and negotiate strategy</div>
              </div>
              <Badge variant="outline">3 weeks</Badge>
            </div>
            <div className="flex items-center gap-4 p-4 bg-gray-0 rounded-lg">
              <Target className="h-5 w-5 text-blue-60" />
              <div className="flex-1">
                <div className="font-medium">Payer Negotiations</div>
                <div className="text-sm text-gray-60">Execute contract renegotiations</div>
              </div>
              <Badge variant="outline">8-12 weeks</Badge>
            </div>
          </div>
          
          <div className="flex gap-3">
            <Button className="flex-1">Approve Implementation</Button>
            <Button variant="outline">Request Modifications</Button>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};