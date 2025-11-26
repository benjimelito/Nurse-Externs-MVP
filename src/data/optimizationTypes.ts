export interface OptimizationRecommendation {
  id: string;
  title: string;
  description: string;
  priority: 'high' | 'medium' | 'low';
  facilitiesCount: number;
  serviceLinesCount: number;
  payersCount: number;
  projectedSavings: number;
  currentRevenue: number;
  optimizedRevenue: number;
  confidence: number; // 0-100
  paybackPeriod: number; // months
  riskLevel: 'low' | 'medium' | 'high';
  lastAnalyzed: string;
  trendData: Array<{ month: string; savings: number }>;
  facilitiesInvolved: Array<{
    facilityId: string;
    facilityName: string;
    currentVolume: number;
    projectedVolume: number;
    savings: number;
  }>;
  serviceLines: Array<{
    serviceLineId: string;
    serviceLineName: string;
    currentRate: number;
    optimizedRate: number;
    volumeImpact: number;
    savings: number;
  }>;
  payers: Array<{
    payerId: string;
    payerName: string;
    currentContractValue: number;
    optimizedContractValue: number;
    renegotiationDate: string;
    leverage: 'high' | 'medium' | 'low';
  }>;
  marketConditions: {
    competitorRates: number;
    marketGrowth: number;
    seasonalFactors: Array<{ month: string; factor: number }>;
  };
}

export interface OptimizationDetailView {
  recommendation: OptimizationRecommendation;
  implementationSteps: Array<{
    step: number;
    title: string;
    description: string;
    timeframe: string;
    responsible: string;
    dependencies: string[];
  }>;
  riskFactors: Array<{
    factor: string;
    impact: 'high' | 'medium' | 'low';
    mitigation: string;
  }>;
  alternativeScenarios: Array<{
    scenario: string;
    projectedSavings: number;
    confidence: number;
    description: string;
  }>;
}