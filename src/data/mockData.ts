// Mock data for RSO API responses
import type { 
  PayerSchema, 
  StateSchema, 
  DivisionSchema, 
  MarketSchema,
  PopulationFileSchema,
  RiskLimiterSchema,
  ProductSchema,
  IPlanGrouperSchema,
  RecentProposalSchema,
  ServiceLineSummaryResponse,
  ProposalInfo,
  OpenProposalResponse,
  FacilitiesServiceLineResponse,
  CreateProposalResponse
} from './types';

// Mock Payers Data
export const mockPayers: PayerSchema[] = [
  { payer_id: 1, display_name: "Aetna" },
  { payer_id: 2, display_name: "Blue Cross Blue Shield" },
  { payer_id: 3, display_name: "Cigna" },
  { payer_id: 4, display_name: "UnitedHealthcare" },
  { payer_id: 5, display_name: "Humana" }
];

// Mock States Data
export const mockStates: StateSchema[] = [
  { state_id: 1, display_name: "California" },
  { state_id: 2, display_name: "Texas" },
  { state_id: 3, display_name: "Florida" },
  { state_id: 4, display_name: "New York" },
  { state_id: 5, display_name: "Pennsylvania" }
];

// Mock Divisions Data
export const mockDivisions: DivisionSchema[] = [
  { division_id: 1, display_name: "West Coast Division" },
  { division_id: 2, display_name: "Southwest Division" },
  { division_id: 3, display_name: "Southeast Division" },
  { division_id: 4, display_name: "Northeast Division" },
  { division_id: 5, display_name: "Central Division" }
];

// Mock Markets Data
export const mockMarkets: MarketSchema[] = [
  { market_id: 1, display_name: "Los Angeles Metro" },
  { market_id: 2, display_name: "San Francisco Bay Area" },
  { market_id: 3, display_name: "Houston Metro" },
  { market_id: 4, display_name: "Miami-Dade" },
  { market_id: 5, display_name: "New York Metro" }
];

// Mock Population Files Data
export const mockPopulationFiles: PopulationFileSchema[] = [
  {
    population_file_id: 1,
    display_name: "Q4 2023 Population",
    name: "pop_file_q4_2023.csv",
    earliest_encounter_date: "2023-10-01T00:00:00Z",
    latest_encounter_date: "2023-12-31T23:59:59Z",
    proposed_net_impact: 2500000.00,
    contribution_margin: 0.35,
    inpatient_case_rate: 12500.00,
    outpatient_case_rate: 850.00,
    ebidta: 0.22,
    nr_gr_ratio: 0.68
  },
  {
    population_file_id: 2,
    display_name: "Q1 2024 Population",
    name: "pop_file_q1_2024.csv",
    earliest_encounter_date: "2024-01-01T00:00:00Z",
    latest_encounter_date: "2024-03-31T23:59:59Z",
    proposed_net_impact: 2750000.00,
    contribution_margin: 0.38,
    inpatient_case_rate: 13200.00,
    outpatient_case_rate: 920.00,
    ebidta: 0.25,
    nr_gr_ratio: 0.71
  }
];

// Mock Risk Limiters Data
export const mockRiskLimiters: RiskLimiterSchema[] = [
  { risk_limiter_id: 1, display_name: "Stop Loss at $100K" },
  { risk_limiter_id: 2, display_name: "Reinsurance Coverage" },
  { risk_limiter_id: 3, display_name: "Corridor Deductible" },
  { risk_limiter_id: 4, display_name: "Aggregate Stop Loss" }
];

// Mock Products Data
export const mockProducts: ProductSchema[] = [
  { product_id: 1, display_name: "Commercial PPO" },
  { product_id: 2, display_name: "Commercial HMO" },
  { product_id: 3, display_name: "Medicare Advantage" },
  { product_id: 4, display_name: "Medicaid Managed Care" },
  { product_id: 5, display_name: "Exchange Plans" }
];

// Mock IPlan Groupers Data
export const mockIPlanGroupers: IPlanGrouperSchema[] = [
  { iplan_grouper_id: 1, display_name: "DRG Grouper" },
  { iplan_grouper_id: 2, display_name: "APR-DRG Grouper" },
  { iplan_grouper_id: 3, display_name: "APC Grouper" },
  { iplan_grouper_id: 4, display_name: "MS-DRG Grouper" }
];

// Mock Recent Proposals Data
export const mockRecentProposals: RecentProposalSchema[] = [
  {
    proposal_version_id: 101,
    display_name: "Aetna Q4 2023 Proposal",
    last_edited_on: "2024-01-15T14:30:00Z"
  },
  {
    proposal_version_id: 102,
    display_name: "BCBS Southwest Renewal",
    last_edited_on: "2024-01-14T09:15:00Z"
  },
  {
    proposal_version_id: 103,
    display_name: "UHC Medicare Advantage 2024",
    last_edited_on: "2024-01-13T16:45:00Z"
  }
];

// Mock Alert Types
export const mockAlertTypes: string[] = [
  "HIGH_VARIANCE",
  "LOW_VOLUME", 
  "RATE_ANOMALY",
  "BUDGET_EXCEEDED",
  "QUALITY_CONCERN"
];

// Mock Proposals for Open Proposal Response
export const mockProposals: ProposalInfo[] = [
  {
    display_name: "Aetna Commercial Renewal 2024",
    proposal_version_id: 201,
    proposal_id: 51,
    last_edited_on: "2024-01-15T10:30:00Z",
    created_on: "2024-01-10T09:00:00Z",
    created_by: "john.smith@hca.com",
    last_edited_by: "jane.doe@hca.com",
    is_favorite: true
  },
  {
    display_name: "BCBS Medicare Advantage Q2",
    proposal_version_id: 202,
    proposal_id: 52,
    last_edited_on: "2024-01-14T15:45:00Z",
    created_on: "2024-01-08T11:15:00Z",
    created_by: "mike.johnson@hca.com",
    last_edited_by: "sarah.wilson@hca.com",
    is_favorite: false
  },
  {
    display_name: "Cigna Network Optimization",
    proposal_version_id: 203,
    proposal_id: 53,
    last_edited_on: null,
    created_on: "2024-01-12T14:20:00Z",
    created_by: "david.brown@hca.com",
    last_edited_by: null,
    is_favorite: true
  }
];

// Mock Open Proposal Response
export const mockOpenProposalResponse: OpenProposalResponse = {
  current_index: 0,
  proposals_count: 3,
  total_proposals_count: 15,
  proposals: mockProposals
};

// Mock Facilities Service Line Response
export const mockFacilitiesServiceLine: FacilitiesServiceLineResponse = {
  highest_rate: 15000.00,
  lowest_rate: 8500.00,
  median_rate: 12250.00,
  buca_average: 11800.00,
  facilities: [
    {
      facility_coid: "FAC001",
      facility_name: "Memorial Hospital",
      cases: [
        {
          encounter_id: "ENC001",
          base_charges: 25000.00,
          per_deim_rate: 1200.00,
          proposed_charges: 23500.00
        },
        {
          encounter_id: "ENC002", 
          base_charges: 18000.00,
          per_deim_rate: 950.00,
          proposed_charges: 17100.00
        }
      ],
      total_cases: 150,
      avg_base_charges: 21500.00,
      projected_charges: 3225000.00,
      prop_rate: 0.95
    },
    {
      facility_coid: "FAC002",
      facility_name: "Regional Medical Center",
      cases: [
        {
          encounter_id: "ENC003",
          base_charges: 32000.00,
          per_deim_rate: 1500.00,
          proposed_charges: 30400.00
        }
      ],
      total_cases: 89,
      avg_base_charges: 28750.00,
      projected_charges: 2558750.00,
      prop_rate: 0.89
    }
  ]
};

// Mock Create Proposal Response
export const mockCreateProposalResponse: CreateProposalResponse = {
  proposal_version_id: 301
};

// API Response simulation functions
export const simulateApiCall = <T>(data: T, delay: number = 500): Promise<T> => {
  return new Promise((resolve) => {
    setTimeout(() => resolve(data), delay);
  });
};

// Mock API endpoints
export const mockApiEndpoints = {
  getPayers: () => simulateApiCall(mockPayers),
  getStates: (payerId: number) => simulateApiCall(mockStates),
  getDivisions: (payerId: number, stateId: number) => simulateApiCall(mockDivisions),
  getMarkets: (divisionId: number) => simulateApiCall(mockMarkets),
  getPopulationFiles: (payerId: number, marketIds: number[]) => simulateApiCall(mockPopulationFiles),
  getRiskLimiters: () => simulateApiCall(mockRiskLimiters),
  getProducts: (populationFileId: number) => simulateApiCall(mockProducts),
  getIPlanGroupers: (populationFileId: number, productIds: number[] | null) => simulateApiCall(mockIPlanGroupers),
  getRecentProposals: (userId: string | null) => simulateApiCall(mockRecentProposals),
  getAlertTypes: () => simulateApiCall(mockAlertTypes),
  getOpenProposals: (request: any) => simulateApiCall(mockOpenProposalResponse),
  getFacilitiesData: (proposalVersionId: number, standardServiceLineId: number) => simulateApiCall(mockFacilitiesServiceLine),
  createProposal: (request: any) => simulateApiCall(mockCreateProposalResponse, 1000)
};