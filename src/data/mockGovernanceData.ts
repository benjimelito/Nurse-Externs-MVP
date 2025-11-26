import {
  RolePermissions,
  ApprovalWorkflow,
  AuditLog,
  AutomationTrigger,
  Exception,
  WorkflowRule,
  VersionControl
} from './governanceTypes';

export const mockRolePermissions: RolePermissions[] = [
  {
    role: 'CNO',
    permissions: [
      'view_externs', 'add_externs', 'edit_externs', 'delete_externs',
      'approve_placements', 'approve_conversions', 'send_offers',
      'manage_preceptors', 'submit_feedback', 'view_analytics',
      'manage_workflows', 'view_audit_logs', 'manage_exceptions'
    ],
    description: 'Chief Nursing Officer - Full system access',
    canEscalate: true,
    approvalLevel: 4
  },
  {
    role: 'Division_Leader',
    permissions: [
      'view_externs', 'add_externs', 'edit_externs',
      'approve_placements', 'approve_conversions', 'send_offers',
      'manage_preceptors', 'submit_feedback', 'view_analytics',
      'view_audit_logs', 'manage_exceptions'
    ],
    description: 'Division Leader - Oversees multiple facilities',
    canEscalate: true,
    approvalLevel: 3
  },
  {
    role: 'Facility_Manager',
    permissions: [
      'view_externs', 'add_externs', 'edit_externs',
      'approve_placements', 'approve_conversions',
      'manage_preceptors', 'submit_feedback', 'view_analytics',
      'manage_exceptions'
    ],
    description: 'Facility Manager - Manages facility-level operations',
    canEscalate: true,
    approvalLevel: 2
  },
  {
    role: 'Unit_Manager',
    permissions: [
      'view_externs', 'add_externs', 'edit_externs',
      'approve_placements', 'manage_preceptors', 'submit_feedback',
      'view_analytics'
    ],
    description: 'Unit Manager - Manages unit-level extern assignments',
    canEscalate: true,
    approvalLevel: 1
  },
  {
    role: 'HR_Coordinator',
    permissions: [
      'view_externs', 'add_externs', 'edit_externs',
      'send_offers', 'submit_feedback', 'view_analytics'
    ],
    description: 'HR Coordinator - Manages recruitment and offers',
    canEscalate: false,
    approvalLevel: 0
  },
  {
    role: 'Educator',
    permissions: [
      'view_externs', 'edit_externs', 'submit_feedback', 'view_analytics'
    ],
    description: 'Educator - Provides education and feedback',
    canEscalate: false,
    approvalLevel: 0
  },
  {
    role: 'Preceptor',
    permissions: [
      'view_externs', 'submit_feedback'
    ],
    description: 'Preceptor - Mentors externs and provides feedback',
    canEscalate: false,
    approvalLevel: 0
  },
  {
    role: 'Viewer',
    permissions: ['view_externs', 'view_analytics'],
    description: 'Viewer - Read-only access',
    canEscalate: false,
    approvalLevel: 0
  }
];

export const mockApprovalWorkflows: ApprovalWorkflow[] = [
  {
    id: 'WF001',
    type: 'conversion',
    externId: 'E003',
    externName: 'Michael Chen',
    initiatedBy: 'Sarah Mitchell',
    initiatedByRole: 'Unit_Manager',
    initiatedDate: '2024-12-01',
    currentLevel: 2,
    status: 'pending',
    requiredApprovals: [
      { level: 1, role: 'Unit_Manager', approverName: 'Sarah Mitchell', required: true, dueDate: '2024-12-03' },
      { level: 2, role: 'Facility_Manager', approverName: 'John Davis', required: true, dueDate: '2024-12-05' },
      { level: 3, role: 'Division_Leader', required: true, dueDate: '2024-12-08' }
    ],
    completedApprovals: [
      {
        level: 1,
        approverName: 'Sarah Mitchell',
        approverRole: 'Unit_Manager',
        decision: 'approved',
        comments: 'Excellent performance, highly recommend',
        timestamp: '2024-12-02T10:30:00Z'
      }
    ],
    metadata: {
      position: 'RN - Medical Surgical',
      salary: 65000,
      startDate: '2025-01-15'
    }
  },
  {
    id: 'WF002',
    type: 'placement',
    externId: 'E007',
    externName: 'David Thompson',
    initiatedBy: 'Emily Rodriguez',
    initiatedByRole: 'HR_Coordinator',
    initiatedDate: '2024-12-03',
    currentLevel: 1,
    status: 'pending',
    requiredApprovals: [
      { level: 1, role: 'Unit_Manager', required: true, dueDate: '2024-12-05' },
      { level: 2, role: 'Facility_Manager', required: true, dueDate: '2024-12-07' }
    ],
    completedApprovals: [],
    metadata: {
      requestedUnit: 'Emergency Department',
      requestedFacility: 'Regional Medical Center',
      duration: '16 weeks'
    }
  }
];

export const mockAuditLogs: AuditLog[] = [
  {
    id: 'AL001',
    timestamp: '2024-12-07T14:23:15Z',
    userId: 'U001',
    userName: 'Sarah Mitchell',
    userRole: 'Unit_Manager',
    action: 'Approved conversion workflow',
    entityType: 'workflow',
    entityId: 'WF001',
    entityName: 'Conversion - Michael Chen',
    changeType: 'approve',
    metadata: {
      level: 1,
      comments: 'Excellent performance'
    }
  },
  {
    id: 'AL002',
    timestamp: '2024-12-07T13:15:42Z',
    userId: 'U005',
    userName: 'Emily Rodriguez',
    userRole: 'HR_Coordinator',
    action: 'Updated extern status',
    entityType: 'extern',
    entityId: 'E003',
    entityName: 'Michael Chen',
    changeType: 'update',
    previousValue: { status: 'Active' },
    newValue: { status: 'Eligible' }
  },
  {
    id: 'AL003',
    timestamp: '2024-12-07T10:08:33Z',
    userId: 'U002',
    userName: 'John Davis',
    userRole: 'Facility_Manager',
    action: 'Created placement request',
    entityType: 'placement',
    entityId: 'PR005',
    entityName: 'Placement Request - David Thompson',
    changeType: 'create',
    newValue: {
      requestedUnit: 'Emergency Department',
      startDate: '2024-12-15'
    }
  },
  {
    id: 'AL004',
    timestamp: '2024-12-06T16:45:20Z',
    userId: 'SYSTEM',
    userName: 'Automation System',
    userRole: 'Viewer',
    action: 'Auto-marked extern as inactive',
    entityType: 'extern',
    entityId: 'E010',
    entityName: 'Robert Williams',
    changeType: 'update',
    previousValue: { status: 'Active' },
    newValue: { status: 'Inactive' },
    metadata: {
      reason: 'No hours logged for 30 days',
      triggerId: 'AT002'
    }
  }
];

export const mockAutomationTriggers: AutomationTrigger[] = [
  {
    id: 'AT001',
    name: 'Mark Inactive After 30 Days',
    type: 'time_based',
    enabled: true,
    condition: {
      field: 'lastCheckIn',
      operator: 'days_since',
      value: 30,
      description: 'No activity for 30 days'
    },
    action: {
      actionType: 'update_status',
      parameters: {
        newStatus: 'Inactive',
        notifyManagers: true
      },
      description: 'Set status to Inactive and notify managers'
    },
    lastTriggered: '2024-12-06T16:45:20Z',
    triggerCount: 3
  },
  {
    id: 'AT002',
    name: 'Escalate Pending Approvals',
    type: 'time_based',
    enabled: true,
    condition: {
      field: 'approvalPendingDays',
      operator: '>',
      value: 3,
      description: 'Approval pending for more than 3 days'
    },
    action: {
      actionType: 'escalate',
      parameters: {
        escalateTo: 'next_level',
        sendReminder: true
      },
      description: 'Escalate to next approval level'
    },
    lastTriggered: '2024-12-05T09:00:00Z',
    triggerCount: 12
  },
  {
    id: 'AT003',
    name: 'High Readiness Alert',
    type: 'threshold',
    enabled: true,
    condition: {
      field: 'readinessScore',
      operator: '>=',
      value: 85,
      description: 'Readiness score reaches 85 or above'
    },
    action: {
      actionType: 'create_alert',
      parameters: {
        alertType: 'conversion_ready',
        notifyRoles: ['Unit_Manager', 'HR_Coordinator']
      },
      description: 'Create conversion readiness alert'
    },
    lastTriggered: '2024-12-07T11:30:00Z',
    triggerCount: 8
  },
  {
    id: 'AT004',
    name: 'Graduation Approaching Notification',
    type: 'time_based',
    enabled: true,
    condition: {
      field: 'graduationDate',
      operator: 'days_since',
      value: -60,
      description: '60 days before graduation'
    },
    action: {
      actionType: 'send_notification',
      parameters: {
        recipients: ['Unit_Manager', 'HR_Coordinator'],
        template: 'graduation_approaching'
      },
      description: 'Send graduation reminder notification'
    },
    lastTriggered: '2024-12-01T08:00:00Z',
    triggerCount: 15
  }
];

export const mockExceptions: Exception[] = [
  {
    id: 'EX001',
    externId: 'E005',
    externName: 'Jessica Martinez',
    exceptionType: 'extended_externship',
    status: 'approved',
    requestedBy: 'Sarah Mitchell',
    requestedByRole: 'Unit_Manager',
    requestDate: '2024-11-15',
    approvedBy: 'John Davis',
    approvalDate: '2024-11-18',
    startDate: '2024-12-01',
    endDate: '2025-02-01',
    reason: 'Additional clinical hours needed for graduation requirement',
    impactDescription: 'Extends externship by 8 weeks to meet university requirements',
    compensatingActions: [
      'Adjusted preceptor schedule',
      'Updated graduation date in system',
      'Coordinated with school of nursing'
    ],
    notes: 'University approved extension. Student maintaining excellent performance.'
  },
  {
    id: 'EX002',
    externId: 'E008',
    externName: 'Amanda Wilson',
    exceptionType: 'deferred_start',
    status: 'active',
    requestedBy: 'Emily Rodriguez',
    requestedByRole: 'HR_Coordinator',
    requestDate: '2024-11-20',
    approvedBy: 'Sarah Mitchell',
    approvalDate: '2024-11-22',
    startDate: '2025-01-15',
    reason: 'Extern requested deferral due to family medical situation',
    impactDescription: 'Start date deferred from 12/1/24 to 1/15/25',
    compensatingActions: [
      'Position held for extern',
      'Preceptor notified of new start date',
      'Orientation rescheduled'
    ],
    notes: 'Maintain communication with extern during deferral period'
  },
  {
    id: 'EX003',
    externId: 'E012',
    externName: 'Christopher Lee',
    exceptionType: 'placement_change',
    status: 'pending',
    requestedBy: 'James Rodriguez',
    requestedByRole: 'Unit_Manager',
    requestDate: '2024-12-05',
    startDate: '2024-12-15',
    reason: 'Extern expressing interest in different specialty area',
    impactDescription: 'Transfer from Medical-Surgical to Emergency Department',
    compensatingActions: [
      'Coordinate with receiving unit',
      'Transfer preceptor assignment',
      'Update skills checklist'
    ],
    notes: 'Pending approval from both unit managers and facility leadership'
  }
];

export const mockWorkflowRules: WorkflowRule[] = [
  {
    id: 'WR001',
    name: 'Conversion Approval Chain',
    description: 'Standard approval routing for extern-to-RN conversion',
    enabled: true,
    priority: 1,
    conditions: [
      { field: 'requestType', operator: '=', value: 'conversion' },
      { field: 'readinessScore', operator: '>=', value: 75 }
    ],
    actions: [
      {
        type: 'route_approval',
        parameters: {
          route: ['Unit_Manager', 'Facility_Manager', 'Division_Leader', 'CNO']
        }
      },
      {
        type: 'send_notification',
        parameters: {
          recipients: 'approval_chain',
          template: 'conversion_approval_request'
        }
      }
    ],
    createdBy: 'System Administrator',
    createdDate: '2024-01-15',
    lastModified: '2024-06-20'
  },
  {
    id: 'WR002',
    name: 'Expedited Conversion',
    description: 'Fast-track approval for high-performing externs',
    enabled: true,
    priority: 2,
    conditions: [
      { field: 'requestType', operator: '=', value: 'conversion' },
      { field: 'readinessScore', operator: '>=', value: 90 },
      { field: 'performanceRating', operator: '>=', value: 4.5 }
    ],
    actions: [
      {
        type: 'route_approval',
        parameters: {
          route: ['Unit_Manager', 'Facility_Manager']
        }
      },
      {
        type: 'update_field',
        parameters: {
          field: 'priority',
          value: 'high'
        }
      }
    ],
    createdBy: 'Sarah Mitchell',
    createdDate: '2024-03-10',
    lastModified: '2024-09-15'
  }
];

export const mockVersionHistory: VersionControl[] = [
  {
    id: 'V001',
    entityType: 'extern',
    entityId: 'E003',
    version: 3,
    changedBy: 'Emily Rodriguez',
    changedByRole: 'HR_Coordinator',
    changeDate: '2024-12-07T13:15:42Z',
    changeDescription: 'Updated status from Active to Eligible',
    snapshot: {
      status: 'Eligible',
      readinessScore: 92,
      hoursCompleted: 450
    },
    canRevert: true
  },
  {
    id: 'V002',
    entityType: 'extern',
    entityId: 'E003',
    version: 2,
    changedBy: 'Sarah Mitchell',
    changedByRole: 'Unit_Manager',
    changeDate: '2024-11-20T10:30:00Z',
    changeDescription: 'Updated readiness score after assessment',
    snapshot: {
      status: 'Active',
      readinessScore: 88,
      hoursCompleted: 380
    },
    canRevert: true
  }
];
