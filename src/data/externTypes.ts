// Type definitions for Nurse Extern Placement System

export type ExternStatus = 'Active' | 'Eligible' | 'Offer Extended' | 'Hired' | 'Declined' | 'Inactive';
export type ReadinessLevel = 'Low' | 'Medium' | 'High';
export type UserRole = 'CNO' | 'Education' | 'Manager' | 'HR' | 'Admin';

export interface Extern {
  id: string;
  name: string;
  email: string;
  phone: string;
  photo?: string;
  school: string;
  program: string;
  expectedGraduation: string;
  status: ExternStatus;
  currentUnit: string;
  facility: string;
  hoursCompleted: number;
  hoursRequired: number;
  readinessScore: number;
  readinessLevel: ReadinessLevel;
  startDate: string;
  lastCheckIn?: string;
  preceptor?: string;
  manager: string;
  performanceRating: number;
  skillsCompleted: number;
  skillsRequired: number;
  isConversionEligible: boolean;
  interviewDate?: string;
  offerDate?: string;
  hireDate?: string;
}

export interface PlacementRequest {
  id: string;
  externId: string;
  externName: string;
  requestedBy: string;
  requestedByRole: string;
  requestedUnit: string;
  requestedFacility: string;
  requestDate: string;
  startDate: string;
  endDate: string;
  status: 'Pending' | 'Approved' | 'Denied';
  justification: string;
  approvedBy?: string;
  approvalDate?: string;
}

export interface CheckIn {
  id: string;
  externId: string;
  date: string;
  submittedBy: string;
  hoursLogged: number;
  performanceRating: number;
  feedback: string;
  concerns?: string;
}

export interface ConversionMetrics {
  totalActiveExterns: number;
  conversionEligible: number;
  conversionRate: number;
  conversionRateChange: number;
  avgDaysToConvert: number;
  avgDaysChange: number;
  projectedRNSupply: number;
  offerAcceptanceRate: number;
}

export interface UnitMetrics {
  unitName: string;
  facility: string;
  activeExterns: number;
  avgReadinessScore: number;
  conversionRate: number;
  pendingCheckIns: number;
}

export interface SchoolPartnership {
  id: string;
  schoolName: string;
  activeExterns: number;
  totalPlaced: number;
  conversionRate: number;
  avgPerformance: number;
  contactName: string;
  contactEmail: string;
}
