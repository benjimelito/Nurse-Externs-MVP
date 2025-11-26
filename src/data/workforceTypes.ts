// Workforce Planning Data Models

export interface Preceptor {
  id: string;
  name: string;
  email: string;
  unit: string;
  facility: string;
  activeExterns: number;
  maxCapacity: number;
  satisfactionScore: number;
  engagementLevel: 'High' | 'Medium' | 'Low';
  totalExternsMentored: number;
  conversionRate: number;
  avgExternPerformance: number;
}

export interface Unit {
  id: string;
  name: string;
  facility: string;
  activeExterns: number;
  capacity: number;
  conversionRate: number;
  avgReadinessScore: number;
  openPositions: number;
  preceptorCount: number;
}

export interface Facility {
  id: string;
  name: string;
  division: string;
  activeExterns: number;
  totalCapacity: number;
  conversionRate: number;
  avgReadinessScore: number;
  openPositions: number;
  unitCount: number;
}

export interface Cohort {
  id: string;
  name: string;
  startDate: string;
  endDate: string;
  externCount: number;
  conversionRate: number;
  avgReadinessScore: number;
  graduationDate: string;
}

export interface Offer {
  id: string;
  externId: string;
  externName: string;
  unit: string;
  facility: string;
  offerDate: string;
  responseDeadline: string;
  status: 'Sent' | 'Accepted' | 'Declined' | 'Expired';
  salary: number;
  startDate: string;
}

export interface ConversionRecord {
  id: string;
  externId: string;
  externName: string;
  cohort: string;
  facility: string;
  unit: string;
  applicationDate: string;
  interviewDate?: string;
  offerDate?: string;
  acceptanceDate?: string;
  hireDate?: string;
  daysToConvert: number;
  readinessScore: number;
}

export interface ForecastedDemand {
  unit: string;
  facility: string;
  quarter: string;
  projectedOpenings: number;
  currentExterns: number;
  gap: number;
  confidence: number;
}

export interface WorkforceMetrics {
  totalActiveExterns: number;
  conversionRate: number;
  avgDaysToConvert: number;
  offersSent: number;
  offersAccepted: number;
  offerAcceptanceRate: number;
  avgReadinessScore: number;
  preceptorUtilization: number;
  forecastedGraduations: number;
}

export interface PreceptorPerformanceTrend {
  preceptorId: string;
  preceptorName: string;
  month: string;
  externsSupervised: number;
  avgExternPerformance: number;
  satisfactionScore: number;
  conversionRate: number;
}

export interface ConversionLikelihood {
  externId: string;
  externName: string;
  readinessScore: number;
  hoursCompleted: number;
  performanceRating: number;
  preceptorSatisfaction: number;
  likelihood: number; // 0-100
  riskFactors: string[];
  recommendations: string[];
}
