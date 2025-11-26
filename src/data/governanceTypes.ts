// Governance and Workflow Types

export type UserRole = 'CNO' | 'Division_Leader' | 'Facility_Manager' | 'Unit_Manager' | 'HR_Coordinator' | 'Educator' | 'Preceptor' | 'Viewer';

export type PermissionAction = 
  | 'view_externs'
  | 'add_externs'
  | 'edit_externs'
  | 'delete_externs'
  | 'approve_placements'
  | 'approve_conversions'
  | 'send_offers'
  | 'manage_preceptors'
  | 'submit_feedback'
  | 'view_analytics'
  | 'manage_workflows'
  | 'view_audit_logs'
  | 'manage_exceptions';

export interface RolePermissions {
  role: UserRole;
  permissions: PermissionAction[];
  description: string;
  canEscalate: boolean;
  approvalLevel: number; // 1 = Unit, 2 = Facility, 3 = Division, 4 = Executive
}

export interface ApprovalWorkflow {
  id: string;
  type: 'placement' | 'conversion' | 'exception' | 'offer';
  externId: string;
  externName: string;
  initiatedBy: string;
  initiatedByRole: UserRole;
  initiatedDate: string;
  currentLevel: number;
  status: 'pending' | 'approved' | 'denied' | 'escalated';
  requiredApprovals: ApprovalLevel[];
  completedApprovals: CompletedApproval[];
  metadata: Record<string, any>;
}

export interface ApprovalLevel {
  level: number;
  role: UserRole;
  approverName?: string;
  required: boolean;
  dueDate: string;
}

export interface CompletedApproval {
  level: number;
  approverName: string;
  approverRole: UserRole;
  decision: 'approved' | 'denied';
  comments?: string;
  timestamp: string;
}

export interface AuditLog {
  id: string;
  timestamp: string;
  userId: string;
  userName: string;
  userRole: UserRole;
  action: string;
  entityType: 'extern' | 'placement' | 'offer' | 'workflow' | 'user' | 'system';
  entityId: string;
  entityName?: string;
  changeType: 'create' | 'update' | 'delete' | 'approve' | 'deny' | 'escalate';
  previousValue?: Record<string, any>;
  newValue?: Record<string, any>;
  ipAddress?: string;
  metadata?: Record<string, any>;
}

export interface AutomationTrigger {
  id: string;
  name: string;
  type: 'status_change' | 'time_based' | 'threshold' | 'event';
  enabled: boolean;
  condition: TriggerCondition;
  action: TriggerAction;
  lastTriggered?: string;
  triggerCount: number;
}

export interface TriggerCondition {
  field: string;
  operator: '=' | '!=' | '>' | '<' | '>=' | '<=' | 'contains' | 'days_since';
  value: any;
  description: string;
}

export interface TriggerAction {
  actionType: 'update_status' | 'send_notification' | 'create_alert' | 'escalate';
  parameters: Record<string, any>;
  description: string;
}

export interface Exception {
  id: string;
  externId: string;
  externName: string;
  exceptionType: 'extended_externship' | 'deferred_start' | 'placement_change' | 'leave_of_absence' | 'early_termination' | 'other';
  status: 'pending' | 'approved' | 'denied' | 'active' | 'closed';
  requestedBy: string;
  requestedByRole: UserRole;
  requestDate: string;
  approvedBy?: string;
  approvalDate?: string;
  startDate: string;
  endDate?: string;
  reason: string;
  impactDescription: string;
  compensatingActions: string[];
  notes?: string;
  attachments?: string[];
}

export interface WorkflowRule {
  id: string;
  name: string;
  description: string;
  enabled: boolean;
  priority: number;
  conditions: WorkflowCondition[];
  actions: WorkflowAction[];
  createdBy: string;
  createdDate: string;
  lastModified: string;
}

export interface WorkflowCondition {
  field: string;
  operator: string;
  value: any;
  logicalOperator?: 'AND' | 'OR';
}

export interface WorkflowAction {
  type: 'route_approval' | 'update_field' | 'send_notification' | 'create_task' | 'log_event';
  parameters: Record<string, any>;
}

export interface VersionControl {
  id: string;
  entityType: 'extern' | 'placement' | 'workflow' | 'permission';
  entityId: string;
  version: number;
  changedBy: string;
  changedByRole: UserRole;
  changeDate: string;
  changeDescription: string;
  snapshot: Record<string, any>;
  canRevert: boolean;
}
