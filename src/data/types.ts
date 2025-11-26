// TypeScript types matching the OpenAPI schemas

export interface PayerSchema {
  payer_id: number;
  display_name: string;
}

export interface StateSchema {
  state_id: number;
  display_name: string;
}

export interface DivisionSchema {
  division_id: number;
  display_name: string;
}

export interface MarketSchema {
  market_id: number;
  display_name: string;
}

export interface PopulationFileSchema {
  population_file_id: number;
  display_name: string;
  name: string;
  earliest_encounter_date: string;
  latest_encounter_date: string;
  proposed_net_impact: number;
  contribution_margin: number;
  inpatient_case_rate: number;
  outpatient_case_rate: number;
  ebidta: number;
  nr_gr_ratio: number;
}

export interface RiskLimiterSchema {
  risk_limiter_id: number;
  display_name: string;
}

export interface ProductSchema {
  product_id: number;
  display_name: string;
}

export interface IPlanGrouperSchema {
  iplan_grouper_id: number;
  display_name: string;
}

export interface RecentProposalSchema {
  proposal_version_id: number;
  display_name: string;
  last_edited_on: string;
}

export interface FacilitySchema {
  facility_id: number;
  display_name: string;
  coid: string;
}

export interface ServiceLineSchema {
  service_line_id: number;
  display_name: string;
  standard_service_line_id?: number | null;
}

export interface CreateProposalRequest {
  proposal_name: string;
  payer_id: number;
  state_id: number;
  division_id: number;
  market_ids: number[];
  risk_limiter_ids?: number[];
  iplan_grouper_ids?: number[];
  product_ids: number[];
  population_file_id: number;
  population_start_date: string;
  population_end_date: string;
  proposed_net_impact: number;
  contribution_margin?: number | null;
  inpatient_case_rate: number;
  outpatient_case_rate: number;
  ebidta?: number | null;
  nr_gr_ratio?: number | null;
}

export interface CreateProposalResponse {
  proposal_version_id: number;
}

export interface ProposalInfo {
  display_name: string;
  proposal_version_id: number;
  proposal_id: number;
  last_edited_on?: string | null;
  created_on: string;
  created_by: string;
  last_edited_by?: string | null;
  is_favorite?: boolean;
}

export interface OpenProposalRequest {
  start?: number;
  limit?: number;
  current_user?: string | null;
  division_ids?: number[] | null;
  facility_ids?: number[] | null;
  standard_service_line_ids?: number[] | null;
}

export interface OpenProposalResponse {
  current_index?: number;
  proposals_count?: number;
  total_proposals_count?: number;
  proposals?: ProposalInfo[] | null;
}

export interface CaseView {
  encounter_id: string;
  base_charges: number;
  per_deim_rate: number;
  proposed_charges: number;
}

export interface FacilityServiceLineResponse {
  facility_coid: string;
  facility_name: string;
  cases: CaseView[];
  total_cases: number;
  avg_base_charges: number;
  projected_charges?: number;
  prop_rate?: number;
}

export interface FacilitiesServiceLineResponse {
  highest_rate?: number;
  lowest_rate?: number;
  median_rate?: number;
  buca_average?: number;
  facilities: FacilityServiceLineResponse[];
}

export interface TargetServiceLineView {
  standard_service_line_id: number;
  is_pca_logic?: boolean;
  manual_rate?: number | null;
  projected_volume?: number;
  volume_override?: number | null;
  rate_floor?: number | null;
  rate_ceiling?: number | null;
  max_increase?: number | null;
  max_decrease?: number | null;
  cm?: number | null;
  nr_gr?: number | null;
}

export interface ServiceLineSummaryView {
  id: number;
  alert_type?: string[] | null;
  proposal_version_id: number;
  standard_service_line_id: number;
  base_cases: number;
  projected_cases: number;
  current_nr_per_case: number;
  proposed_nr_per_case?: number | null;
  base_nr: number;
  proposed_nr?: number | null;
  net_impact_base_cases?: number | null;
  net_impact_projected_cases?: number | null;
  net_impact_percent_base_cases?: number | null;
  net_impact_percent_projected_cases?: number | null;
  pv_vs_bv_percent_increase?: number | null;
  cost?: number | null;
  base_ebidta?: number | null;
  proposed_ebidta?: number | null;
  base_cm?: number | null;
  buca_avg?: number | null;
  proposed_cm?: number | null;
  created_on: string;
  last_modified_on: string;
  last_modified_by: string;
  standard_service_line_display_name: string;
  service_line_display_name: string;
  is_target_service_line: boolean;
  target_service_line?: TargetServiceLineView | null;
}

export interface ColumnConfig {
  key: string;
  label: string;
  format: "NON-DECIMAL-NUMBER" | "DECIMAL-NUMBER" | "DECIMAL-PERCENT";
}

export interface ProposalVersionResponse {
  id: number;
  rso_user_id: number;
  proposal_id: number;
  status: object;
  name: string;
  proposed_ni?: number | null;
  projected_ni?: number | null;
  proposed_cm?: number | null;
  projected_cm?: number | null;
  proposed_ebidta?: number | null;
  projected_ebidta?: number | null;
  proposed_nr_gr?: number | null;
  projected_nr_gr?: number | null;
  proposed_cash?: number | null;
  projected_cash?: number | null;
  remaining_funds?: number | null;
  created_on: string;
  last_modified_on: string;
  last_modified_by: string;
  columns?: ColumnConfig[];
}

export interface ServiceLineSummaryResponse {
  proposal_version?: ProposalVersionResponse;
  service_lines?: Record<string, Record<string, ServiceLineSummaryView[]>>;
}

export interface FavoriteProposalResponse {
  is_updated: boolean;
  message?: string | null;
}

export interface HTTPValidationError {
  detail?: ValidationError[];
}

export interface ValidationError {
  loc: (string | number)[];
  msg: string;
  type: string;
}