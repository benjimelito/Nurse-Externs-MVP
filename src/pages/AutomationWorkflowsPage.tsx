import React from 'react';
import { DashboardLayout } from '@/components/layout/DashboardLayout';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { 
  Bell, Mail, MessageSquare, AlertTriangle, Clock, 
  TrendingUp, Users, CheckCircle, ArrowRight 
} from 'lucide-react';

export const AutomationWorkflowsPage = () => {
  const automationRules = [
    {
      trigger: 'Graduation Approaching (30 days)',
      notification: 'Review conversion readiness',
      recipients: ['Manager', 'HR'],
      action: 'Initiate offer process',
      frequency: 'Daily scan',
      example: 'Sarah Johnson graduates May 15 → Alert sent to Lisa Martinez (Manager) and HR team on April 15'
    },
    {
      trigger: 'Check-in Overdue (14+ days)',
      notification: 'Schedule check-in immediately',
      recipients: ['Manager'],
      action: 'Schedule 1-on-1 meeting',
      frequency: 'Daily scan',
      example: 'Emily Rodriguez last check-in Dec 18 → Alert sent to Manager on Jan 1'
    },
    {
      trigger: 'Hours Milestone (75% complete)',
      notification: 'Begin conversion readiness assessment',
      recipients: ['Manager', 'HR'],
      action: 'Review readiness score',
      frequency: 'Real-time',
      example: 'David Brown completes 300/400 hours → Instant notification to Manager and HR'
    },
    {
      trigger: 'High Readiness Score (≥8.0)',
      notification: 'Extern ready for job offer',
      recipients: ['HR', 'Leadership'],
      action: 'Generate and send offer letter',
      frequency: 'Real-time',
      example: 'Michael Chen achieves 9.2 readiness → HR receives immediate notification with offer template'
    },
    {
      trigger: 'Preceptor Feedback Due (30 days)',
      notification: 'Submit evaluation form',
      recipients: ['Preceptor'],
      action: 'Complete feedback form',
      frequency: 'Weekly scan',
      example: 'Amanda Lee last feedback Nov 1 → Reminder sent to Dr. Michelle Park on Dec 1'
    },
    {
      trigger: 'Inactivity Alert (30+ days)',
      notification: 'CRITICAL: Immediate intervention required',
      recipients: ['Manager', 'Education', 'HR'],
      action: 'Contact extern, escalate to leadership',
      frequency: 'Daily scan',
      example: 'Jessica Martinez no activity since Dec 6 → Critical alert to all stakeholders on Jan 5'
    }
  ];

  const messagingFlows = [
    {
      flow: 'Placement Request',
      sequence: 'Manager → Education Coordinator → Facility Leader',
      trigger: 'Unit needs additional extern',
      outcome: 'Placement approved and scheduled'
    },
    {
      flow: 'Conversion Initiation',
      sequence: 'Manager → HR → Extern',
      trigger: 'High readiness score achieved',
      outcome: 'Job offer extended'
    },
    {
      flow: 'Performance Concern',
      sequence: 'Preceptor → Manager → Education Coordinator',
      trigger: 'Low rating or skills gap identified',
      outcome: 'Development plan created'
    },
    {
      flow: 'Feedback Collection',
      sequence: 'System → Preceptor → Manager',
      trigger: 'Scheduled evaluation period',
      outcome: 'Performance record updated'
    }
  ];

  const feedbackLoops = [
    {
      loop: 'Weekly Check-ins',
      frequency: 'Every 7 days',
      participants: 'Manager + Extern',
      dataCollected: 'Hours logged, challenges, wins, morale',
      triggers: 'Automated reminder 2 days before due',
      impact: 'Maintains engagement, identifies issues early'
    },
    {
      loop: 'Preceptor Evaluations',
      frequency: 'Every 30 days',
      participants: 'Preceptor + Manager',
      dataCollected: 'Clinical skills, performance rating, growth areas',
      triggers: 'Automated reminder when overdue',
      impact: 'Tracks skill development, informs readiness score'
    },
    {
      loop: 'Milestone Reviews',
      frequency: 'At 25%, 50%, 75%, 100% hour completion',
      participants: 'Manager + Education + HR',
      dataCollected: 'Progress assessment, conversion timeline',
      triggers: 'Real-time when milestone reached',
      impact: 'Validates trajectory, adjusts conversion plan'
    }
  ];

  return (
    <DashboardLayout
      appName="Nurse Extern Management"
      username="Sarah Mitchell"
      userAvatar="https://api.builder.io/api/v1/image/assets/TEMP/fb0fb83e9b9fce20ba0d38996db76bdb8cc08920?width=64"
      notificationCount={5}
    >
      <div className="w-full space-y-8">
        {/* Header */}
        <div>
          <h1 className="text-4xl font-bold text-plain-100">Automation Workflows</h1>
          <p className="text-gray-60 mt-1">
            Comprehensive guide to automated notifications, messaging triggers, and feedback loops
          </p>
        </div>

        {/* System Overview */}
        <Card className="bg-blue-0 border-blue-20">
          <CardContent className="pt-6">
            <div className="flex items-start gap-4">
              <div className="p-4 bg-blue-60 rounded-lg">
                <Bell className="h-8 w-8 text-plain-0" />
              </div>
              <div className="flex-1">
                <h2 className="text-2xl font-bold text-blue-90 mb-2">
                  Intelligent Automation System
                </h2>
                <p className="text-blue-80 leading-relaxed">
                  The system continuously monitors extern progress across 6 key dimensions and automatically 
                  triggers notifications, escalations, and actions to keep candidates visible throughout the 
                  pipeline. This prevents talent loss by ensuring no extern falls through the cracks.
                </p>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Automated Notification Rules */}
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="text-2xl font-bold text-plain-100">Automated Notification Rules</h2>
            <Badge variant="secondary" className="gap-1">
              <CheckCircle className="h-3 w-3" />
              6 Active Rules
            </Badge>
          </div>

          <Card>
            <CardContent className="pt-6">
              <Table>
                <TableHeader>
                  <TableRow className="bg-gray-0">
                    <TableHead className="font-semibold text-plain-100">Trigger Event</TableHead>
                    <TableHead className="font-semibold text-plain-100">Notification</TableHead>
                    <TableHead className="font-semibold text-plain-100">Recipients</TableHead>
                    <TableHead className="font-semibold text-plain-100">Required Action</TableHead>
                    <TableHead className="font-semibold text-plain-100">Example</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {automationRules.map((rule, idx) => (
                    <TableRow key={idx} className="hover:bg-gray-0">
                      <TableCell className="font-medium text-plain-100">
                        <div className="flex items-center gap-2">
                          <Clock className="h-4 w-4 text-blue-60" />
                          {rule.trigger}
                        </div>
                        <div className="text-xs text-gray-60 mt-1">
                          Scan: {rule.frequency}
                        </div>
                      </TableCell>
                      <TableCell className="text-gray-80">{rule.notification}</TableCell>
                      <TableCell>
                        <div className="flex flex-wrap gap-1">
                          {rule.recipients.map((recipient, i) => (
                            <Badge key={i} variant="secondary" className="text-xs">
                              {recipient}
                            </Badge>
                          ))}
                        </div>
                      </TableCell>
                      <TableCell className="text-gray-80">{rule.action}</TableCell>
                      <TableCell className="text-sm text-gray-60 max-w-xs">
                        {rule.example}
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </CardContent>
          </Card>
        </div>

        {/* Messaging Triggers */}
        <div className="space-y-4">
          <h2 className="text-2xl font-bold text-plain-100">Messaging Triggers & Escalation Paths</h2>
          
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
            {messagingFlows.map((flow, idx) => (
              <Card key={idx}>
                <CardHeader>
                  <CardTitle className="text-lg flex items-center gap-2">
                    <MessageSquare className="h-5 w-5 text-blue-60" />
                    {flow.flow}
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-3">
                  <div>
                    <p className="text-sm font-medium text-gray-60 mb-1">Message Flow</p>
                    <div className="flex items-center gap-2 flex-wrap">
                      {flow.sequence.split(' → ').map((role, i, arr) => (
                        <React.Fragment key={i}>
                          <Badge variant="outline" className="bg-blue-10 text-blue-80">
                            {role}
                          </Badge>
                          {i < arr.length - 1 && <ArrowRight className="h-4 w-4 text-gray-40" />}
                        </React.Fragment>
                      ))}
                    </div>
                  </div>
                  <div>
                    <p className="text-sm font-medium text-gray-60 mb-1">Trigger</p>
                    <p className="text-sm text-plain-100">{flow.trigger}</p>
                  </div>
                  <div>
                    <p className="text-sm font-medium text-gray-60 mb-1">Outcome</p>
                    <div className="flex items-center gap-2">
                      <CheckCircle className="h-4 w-4 text-green-60" />
                      <p className="text-sm text-green-70 font-medium">{flow.outcome}</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>

        {/* Feedback Loops */}
        <div className="space-y-4">
          <h2 className="text-2xl font-bold text-plain-100">Feedback Loops</h2>
          
          {feedbackLoops.map((loop, idx) => (
            <Card key={idx}>
              <CardHeader>
                <div className="flex items-start justify-between">
                  <div>
                    <CardTitle className="text-lg flex items-center gap-2">
                      <TrendingUp className="h-5 w-5 text-purple-60" />
                      {loop.loop}
                    </CardTitle>
                    <p className="text-sm text-gray-60 mt-1">Frequency: {loop.frequency}</p>
                  </div>
                  <Badge variant="secondary" className="bg-purple-10 text-purple-70">
                    Active
                  </Badge>
                </div>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <p className="text-sm font-semibold text-plain-100 mb-2">Participants</p>
                    <p className="text-sm text-gray-80">{loop.participants}</p>
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-plain-100 mb-2">Data Collected</p>
                    <p className="text-sm text-gray-80">{loop.dataCollected}</p>
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-plain-100 mb-2">Automation Triggers</p>
                    <p className="text-sm text-gray-80">{loop.triggers}</p>
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-plain-100 mb-2">Impact</p>
                    <p className="text-sm text-green-70 font-medium">{loop.impact}</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Escalation Rules */}
        <Card>
          <CardHeader>
            <CardTitle className="text-xl flex items-center gap-2">
              <AlertTriangle className="h-6 w-6 text-orange-60" />
              Alert Escalation Rules
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-6">
              <div className="p-4 bg-red-0 border-l-4 border-red-60 rounded-lg">
                <div className="flex items-start gap-3">
                  <AlertTriangle className="h-5 w-5 text-red-60 mt-0.5" />
                  <div>
                    <h3 className="font-semibold text-red-90 mb-2">CRITICAL: 30-Day Inactivity</h3>
                    <p className="text-sm text-red-80 mb-3">
                      When an extern shows no activity (no hours logged, no check-ins, no communications) 
                      for 30 consecutive days, the system triggers a critical alert.
                    </p>
                    <div className="space-y-2 text-sm">
                      <div className="flex items-center gap-2">
                        <ArrowRight className="h-4 w-4" />
                        <span className="text-red-80">
                          <strong>Day 30:</strong> Critical alert sent to Manager, Education Coordinator, HR
                        </span>
                      </div>
                      <div className="flex items-center gap-2">
                        <ArrowRight className="h-4 w-4" />
                        <span className="text-red-80">
                          <strong>Day 32:</strong> If unacknowledged, escalate to Facility Leadership
                        </span>
                      </div>
                      <div className="flex items-center gap-2">
                        <ArrowRight className="h-4 w-4" />
                        <span className="text-red-80">
                          <strong>Day 35:</strong> Auto-schedule intervention meeting with all stakeholders
                        </span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              <div className="p-4 bg-orange-0 border-l-4 border-orange-60 rounded-lg">
                <div className="flex items-start gap-3">
                  <Clock className="h-5 w-5 text-orange-60 mt-0.5" />
                  <div>
                    <h3 className="font-semibold text-orange-90 mb-2">HIGH: Overdue Check-ins (14+ days)</h3>
                    <p className="text-sm text-orange-80 mb-3">
                      Check-ins must occur at minimum every 14 days to maintain extern engagement 
                      and program compliance.
                    </p>
                    <div className="space-y-2 text-sm">
                      <div className="flex items-center gap-2">
                        <ArrowRight className="h-4 w-4" />
                        <span className="text-orange-80">
                          <strong>Day 14:</strong> Reminder notification to Manager
                        </span>
                      </div>
                      <div className="flex items-center gap-2">
                        <ArrowRight className="h-4 w-4" />
                        <span className="text-orange-80">
                          <strong>Day 21:</strong> Escalate to Education Coordinator if not completed
                        </span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              <div className="p-4 bg-yellow-0 border-l-4 border-yellow-60 rounded-lg">
                <div className="flex items-start gap-3">
                  <Mail className="h-5 w-5 text-yellow-60 mt-0.5" />
                  <div>
                    <h3 className="font-semibold text-yellow-90 mb-2">MEDIUM: Feedback Collection</h3>
                    <p className="text-sm text-yellow-80 mb-3">
                      Preceptor evaluations are required monthly to maintain accurate readiness scores 
                      and identify development needs.
                    </p>
                    <div className="space-y-2 text-sm">
                      <div className="flex items-center gap-2">
                        <ArrowRight className="h-4 w-4" />
                        <span className="text-yellow-80">
                          <strong>Day 30:</strong> Automated email to assigned preceptor
                        </span>
                      </div>
                      <div className="flex items-center gap-2">
                        <ArrowRight className="h-4 w-4" />
                        <span className="text-yellow-80">
                          <strong>Day 37:</strong> Follow-up notification to preceptor + Manager cc'd
                        </span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Communication Channels */}
        <Card>
          <CardHeader>
            <CardTitle className="text-xl">Communication Channels</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="p-4 border border-gray-20 rounded-lg">
                <div className="flex items-center gap-2 mb-3">
                  <Bell className="h-5 w-5 text-blue-60" />
                  <h3 className="font-semibold text-plain-100">In-App Notifications</h3>
                </div>
                <p className="text-sm text-gray-80">
                  Real-time alerts appear in notification center with action buttons and deep links to relevant screens
                </p>
              </div>

              <div className="p-4 border border-gray-20 rounded-lg">
                <div className="flex items-center gap-2 mb-3">
                  <Mail className="h-5 w-5 text-purple-60" />
                  <h3 className="font-semibold text-plain-100">Email Notifications</h3>
                </div>
                <p className="text-sm text-gray-80">
                  Critical alerts and scheduled reminders sent via email with direct links to take action
                </p>
              </div>

              <div className="p-4 border border-gray-20 rounded-lg">
                <div className="flex items-center gap-2 mb-3">
                  <MessageSquare className="h-5 w-5 text-green-60" />
                  <h3 className="font-semibold text-plain-100">SMS Alerts (Optional)</h3>
                </div>
                <p className="text-sm text-gray-80">
                  High-priority alerts can be sent via SMS for urgent situations requiring immediate response
                </p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </DashboardLayout>
  );
};
