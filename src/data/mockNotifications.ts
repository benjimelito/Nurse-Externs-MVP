// Mock notifications demonstrating the automation system

export const mockNotifications = [
  {
    id: '1',
    type: 'graduation_approaching',
    title: 'Extern Nearing Graduation',
    message: 'Sarah Johnson is graduating in 30 days. Review conversion readiness and initiate offer process.',
    priority: 'high',
    category: 'conversion',
    externId: 'EXT-001',
    action_required: true,
    action_url: '/extern/EXT-001',
    is_read: false,
    created_at: new Date(Date.now() - 2 * 60 * 60 * 1000).toISOString() // 2 hours ago
  },
  {
    id: '2',
    type: 'check_in_overdue',
    title: 'Check-in Overdue',
    message: 'Emily Rodriguez has not had a check-in for 18 days. Schedule immediately to maintain engagement.',
    priority: 'high',
    category: 'engagement',
    externId: 'EXT-003',
    action_required: true,
    action_url: '/extern/EXT-003',
    is_read: false,
    created_at: new Date(Date.now() - 5 * 60 * 60 * 1000).toISOString() // 5 hours ago
  },
  {
    id: '3',
    type: 'hours_milestone',
    title: 'Hours Milestone Reached',
    message: 'David Brown has completed 90% of required hours (360/400). Begin conversion readiness assessment.',
    priority: 'medium',
    category: 'milestone',
    externId: 'EXT-006',
    action_required: false,
    action_url: '/extern/EXT-006',
    is_read: false,
    created_at: new Date(Date.now() - 1 * 24 * 60 * 60 * 1000).toISOString() // 1 day ago
  },
  {
    id: '4',
    type: 'high_readiness',
    title: 'High Readiness Score Achieved',
    message: 'Michael Chen has achieved exceptional readiness score of 9.2. Ready for immediate job offer.',
    priority: 'high',
    category: 'conversion',
    externId: 'EXT-002',
    action_required: true,
    action_url: '/conversion',
    is_read: false,
    created_at: new Date(Date.now() - 6 * 60 * 60 * 1000).toISOString() // 6 hours ago
  },
  {
    id: '5',
    type: 'feedback_due',
    title: 'Preceptor Feedback Due',
    message: 'Preceptor evaluation for Amanda Lee is overdue by 5 days. Please submit feedback immediately.',
    priority: 'medium',
    category: 'feedback',
    externId: 'EXT-005',
    action_required: true,
    action_url: '/extern/EXT-005',
    is_read: true,
    read_at: new Date(Date.now() - 12 * 60 * 60 * 1000).toISOString(),
    created_at: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000).toISOString() // 2 days ago
  },
  {
    id: '6',
    type: 'inactivity_alert',
    title: 'CRITICAL: Extern Inactivity Detected',
    message: 'Jessica Martinez has shown no activity for 32 days. Risk of program abandonment. Immediate intervention required.',
    priority: 'urgent',
    category: 'alert',
    externId: 'EXT-007',
    action_required: true,
    action_url: '/extern/EXT-007',
    is_read: false,
    created_at: new Date(Date.now() - 1 * 60 * 60 * 1000).toISOString() // 1 hour ago
  },
  {
    id: '7',
    type: 'offer_sent',
    title: 'Job Offer Sent',
    message: 'Job offer successfully sent to James Wilson. Awaiting candidate response by Dec 27, 2024.',
    priority: 'low',
    category: 'conversion',
    externId: 'EXT-004',
    action_required: false,
    action_url: '/extern/EXT-004',
    is_read: true,
    read_at: new Date(Date.now() - 3 * 24 * 60 * 60 * 1000).toISOString(),
    created_at: new Date(Date.now() - 3 * 24 * 60 * 60 * 1000).toISOString() // 3 days ago
  },
  {
    id: '8',
    type: 'placement_approved',
    title: 'Placement Request Approved',
    message: 'Placement request for Amanda Lee to Pediatrics unit has been approved. Rotation starts Feb 1, 2025.',
    priority: 'low',
    category: 'placement',
    externId: 'EXT-005',
    action_required: false,
    action_url: '/placement',
    is_read: true,
    read_at: new Date(Date.now() - 4 * 24 * 60 * 60 * 1000).toISOString(),
    created_at: new Date(Date.now() - 5 * 24 * 60 * 60 * 1000).toISOString() // 5 days ago
  },
  {
    id: '9',
    type: 'performance_concern',
    title: 'Performance Concern Flagged',
    message: 'Recent feedback for Emily Rodriguez indicates areas needing improvement. Schedule mentoring session.',
    priority: 'medium',
    category: 'performance',
    externId: 'EXT-003',
    action_required: true,
    action_url: '/extern/EXT-003',
    is_read: false,
    created_at: new Date(Date.now() - 8 * 60 * 60 * 1000).toISOString() // 8 hours ago
  },
  {
    id: '10',
    type: 'cohort_graduation',
    title: 'Cohort Graduation Approaching',
    message: 'Spring 2025 cohort (15 externs) graduating in 45 days. Begin bulk conversion planning.',
    priority: 'medium',
    category: 'planning',
    action_required: true,
    action_url: '/analytics',
    is_read: false,
    created_at: new Date(Date.now() - 12 * 60 * 60 * 1000).toISOString() // 12 hours ago
  }
];

export const mockAlerts = [
  {
    id: 'ALERT-001',
    externId: 'EXT-007',
    externName: 'Jessica Martinez',
    alertType: 'inactivity',
    severity: 'critical',
    daysInactive: 32,
    lastActivity: '2024-12-06',
    triggeredAt: new Date(Date.now() - 1 * 60 * 60 * 1000).toISOString(),
    status: 'unacknowledged',
    escalatedTo: ['Manager', 'Education Coordinator', 'HR']
  },
  {
    id: 'ALERT-002',
    externId: 'EXT-003',
    externName: 'Emily Rodriguez',
    alertType: 'check_in_overdue',
    severity: 'high',
    daysOverdue: 18,
    lastCheckIn: '2024-12-18',
    triggeredAt: new Date(Date.now() - 5 * 60 * 60 * 1000).toISOString(),
    status: 'unacknowledged',
    escalatedTo: ['Manager']
  },
  {
    id: 'ALERT-003',
    externId: 'EXT-005',
    externName: 'Amanda Lee',
    alertType: 'feedback_overdue',
    severity: 'medium',
    daysOverdue: 5,
    lastFeedback: '2024-12-01',
    triggeredAt: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000).toISOString(),
    status: 'acknowledged',
    acknowledgedBy: 'Dr. Michelle Park',
    acknowledgedAt: new Date(Date.now() - 1 * 24 * 60 * 60 * 1000).toISOString(),
    escalatedTo: ['Preceptor']
  },
  {
    id: 'ALERT-004',
    externId: 'EXT-001',
    externName: 'Sarah Johnson',
    alertType: 'graduation_imminent',
    severity: 'high',
    daysUntilGraduation: 30,
    graduationDate: '2025-05-15',
    triggeredAt: new Date(Date.now() - 2 * 60 * 60 * 1000).toISOString(),
    status: 'in_progress',
    escalatedTo: ['Manager', 'HR']
  }
];
