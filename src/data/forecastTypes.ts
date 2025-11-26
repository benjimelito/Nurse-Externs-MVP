export interface PatientVolumeForecast {
  id: string;
  serviceLineName: string;
  forecasted_growth_percentage: number;
  facilities: Array<{
    facilityId: string;
    facilityName: string;
    currentVolume: number;
    forecastedVolume: number;
    payers: Array<{
      payerId: string;
      payerName: string;
      currentVolume: number;
      forecastedVolume: number;
    }>;
  }>;
  timeframe: string; // e.g., "next 6 months", "Q2 2024"
  currentTimeframe: string; // e.g., "Q4 2023", "last 6 months"
  confidence: number; // 0-100
  lastAnalyzed: string;
  trendData: Array<{ month: string; volume: number }>;
  factors: Array<{
    factor: string;
    impact: 'positive' | 'negative' | 'neutral';
    description: string;
  }>;
}