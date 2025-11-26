import {
  Preceptor,
  Unit,
  Facility,
  Cohort,
  Offer,
  ConversionRecord,
  ForecastedDemand,
  WorkforceMetrics,
  PreceptorPerformanceTrend,
  ConversionLikelihood
} from './workforceTypes';

export const mockPreceptors: Preceptor[] = [
  {
    id: 'P001',
    name: 'Sarah Mitchell, RN',
    email: 'sarah.mitchell@hospital.com',
    unit: 'Medical-Surgical',
    facility: 'Memorial Hospital',
    activeExterns: 3,
    maxCapacity: 4,
    satisfactionScore: 4.8,
    engagementLevel: 'High',
    totalExternsMentored: 12,
    conversionRate: 83,
    avgExternPerformance: 4.6
  },
  {
    id: 'P002',
    name: 'James Rodriguez, RN',
    email: 'james.rodriguez@hospital.com',
    unit: 'Emergency Department',
    facility: 'Regional Medical Center',
    activeExterns: 2,
    maxCapacity: 3,
    satisfactionScore: 4.5,
    engagementLevel: 'High',
    totalExternsMentored: 8,
    conversionRate: 75,
    avgExternPerformance: 4.3
  },
  {
    id: 'P003',
    name: 'Emily Chen, RN',
    email: 'emily.chen@hospital.com',
    unit: 'ICU',
    facility: 'Memorial Hospital',
    activeExterns: 2,
    maxCapacity: 3,
    satisfactionScore: 4.9,
    engagementLevel: 'High',
    totalExternsMentored: 15,
    conversionRate: 93,
    avgExternPerformance: 4.8
  }
];

export const mockUnits: Unit[] = [
  {
    id: 'U001',
    name: 'Medical-Surgical',
    facility: 'Memorial Hospital',
    activeExterns: 8,
    capacity: 12,
    conversionRate: 78,
    avgReadinessScore: 82,
    openPositions: 5,
    preceptorCount: 4
  },
  {
    id: 'U002',
    name: 'Emergency Department',
    facility: 'Regional Medical Center',
    activeExterns: 6,
    capacity: 10,
    conversionRate: 72,
    avgReadinessScore: 79,
    openPositions: 8,
    preceptorCount: 3
  },
  {
    id: 'U003',
    name: 'ICU',
    facility: 'Memorial Hospital',
    activeExterns: 5,
    capacity: 8,
    conversionRate: 85,
    avgReadinessScore: 88,
    openPositions: 3,
    preceptorCount: 3
  },
  {
    id: 'U004',
    name: 'Pediatrics',
    facility: 'Children\'s Medical Center',
    activeExterns: 7,
    capacity: 10,
    conversionRate: 81,
    avgReadinessScore: 84,
    openPositions: 4,
    preceptorCount: 4
  }
];

export const mockFacilities: Facility[] = [
  {
    id: 'F001',
    name: 'Memorial Hospital',
    division: 'Central',
    activeExterns: 24,
    totalCapacity: 40,
    conversionRate: 76,
    avgReadinessScore: 83,
    openPositions: 15,
    unitCount: 6
  },
  {
    id: 'F002',
    name: 'Regional Medical Center',
    division: 'North',
    activeExterns: 18,
    totalCapacity: 30,
    conversionRate: 72,
    avgReadinessScore: 80,
    openPositions: 12,
    unitCount: 5
  },
  {
    id: 'F003',
    name: 'Children\'s Medical Center',
    division: 'South',
    activeExterns: 15,
    totalCapacity: 25,
    conversionRate: 80,
    avgReadinessScore: 85,
    openPositions: 8,
    unitCount: 4
  }
];

export const mockCohorts: Cohort[] = [
  {
    id: 'C001',
    name: 'Spring 2024',
    startDate: '2024-01-15',
    endDate: '2024-05-15',
    externCount: 28,
    conversionRate: 75,
    avgReadinessScore: 82,
    graduationDate: '2024-05-20'
  },
  {
    id: 'C002',
    name: 'Fall 2024',
    startDate: '2024-08-20',
    endDate: '2024-12-20',
    externCount: 32,
    conversionRate: 78,
    avgReadinessScore: 84,
    graduationDate: '2025-01-10'
  },
  {
    id: 'C003',
    name: 'Spring 2025',
    startDate: '2025-01-15',
    endDate: '2025-05-15',
    externCount: 35,
    conversionRate: 0,
    avgReadinessScore: 68,
    graduationDate: '2025-05-20'
  }
];

export const mockOffers: Offer[] = [
  {
    id: 'O001',
    externId: 'E001',
    externName: 'Sarah Johnson',
    unit: 'Medical-Surgical',
    facility: 'Memorial Hospital',
    offerDate: '2024-12-01',
    responseDeadline: '2024-12-15',
    status: 'Accepted',
    salary: 65000,
    startDate: '2025-01-15'
  },
  {
    id: 'O002',
    externId: 'E003',
    externName: 'Michael Chen',
    unit: 'Emergency Department',
    facility: 'Regional Medical Center',
    offerDate: '2024-12-05',
    responseDeadline: '2024-12-19',
    status: 'Sent',
    salary: 68000,
    startDate: '2025-02-01'
  }
];

export const mockConversionRecords: ConversionRecord[] = [
  {
    id: 'CR001',
    externId: 'E001',
    externName: 'Sarah Johnson',
    cohort: 'Spring 2024',
    facility: 'Memorial Hospital',
    unit: 'Medical-Surgical',
    applicationDate: '2024-10-15',
    interviewDate: '2024-11-01',
    offerDate: '2024-12-01',
    acceptanceDate: '2024-12-08',
    hireDate: '2025-01-15',
    daysToConvert: 92,
    readinessScore: 88
  }
];

export const mockForecastedDemand: ForecastedDemand[] = [
  {
    unit: 'Medical-Surgical',
    facility: 'Memorial Hospital',
    quarter: 'Q1 2025',
    projectedOpenings: 8,
    currentExterns: 5,
    gap: 3,
    confidence: 85
  },
  {
    unit: 'Emergency Department',
    facility: 'Regional Medical Center',
    quarter: 'Q1 2025',
    projectedOpenings: 10,
    currentExterns: 4,
    gap: 6,
    confidence: 78
  },
  {
    unit: 'ICU',
    facility: 'Memorial Hospital',
    quarter: 'Q1 2025',
    projectedOpenings: 5,
    currentExterns: 4,
    gap: 1,
    confidence: 92
  }
];

export const mockWorkforceMetrics: WorkforceMetrics = {
  totalActiveExterns: 57,
  conversionRate: 76,
  avgDaysToConvert: 82,
  offersSent: 45,
  offersAccepted: 38,
  offerAcceptanceRate: 84,
  avgReadinessScore: 82,
  preceptorUtilization: 73,
  forecastedGraduations: 28
};

export const mockPreceptorPerformanceTrends: PreceptorPerformanceTrend[] = [
  {
    preceptorId: 'P001',
    preceptorName: 'Sarah Mitchell',
    month: 'Jan',
    externsSupervised: 3,
    avgExternPerformance: 4.5,
    satisfactionScore: 4.7,
    conversionRate: 80
  },
  {
    preceptorId: 'P001',
    preceptorName: 'Sarah Mitchell',
    month: 'Feb',
    externsSupervised: 3,
    avgExternPerformance: 4.6,
    satisfactionScore: 4.8,
    conversionRate: 83
  },
  {
    preceptorId: 'P001',
    preceptorName: 'Sarah Mitchell',
    month: 'Mar',
    externsSupervised: 4,
    avgExternPerformance: 4.7,
    satisfactionScore: 4.9,
    conversionRate: 85
  }
];

export const mockConversionLikelihoods: ConversionLikelihood[] = [
  {
    externId: 'E003',
    externName: 'Michael Chen',
    readinessScore: 92,
    hoursCompleted: 450,
    performanceRating: 4.8,
    preceptorSatisfaction: 4.9,
    likelihood: 95,
    riskFactors: [],
    recommendations: ['Send offer within 2 weeks', 'Highlight unit culture fit']
  },
  {
    externId: 'E005',
    externName: 'Jessica Martinez',
    readinessScore: 85,
    hoursCompleted: 380,
    performanceRating: 4.5,
    preceptorSatisfaction: 4.6,
    likelihood: 82,
    riskFactors: ['Considering other hospitals'],
    recommendations: ['Schedule informal meet-and-greet', 'Competitive offer package']
  },
  {
    externId: 'E007',
    externName: 'David Thompson',
    readinessScore: 68,
    hoursCompleted: 280,
    performanceRating: 3.8,
    preceptorSatisfaction: 4.0,
    likelihood: 55,
    riskFactors: ['Below avg performance', 'Low engagement'],
    recommendations: ['Additional mentoring', 'Skills assessment', 'Check-in with preceptor']
  }
];
