import React, { useState } from 'react';
import { DashboardLayout } from '@/components/layout/DashboardLayout';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Switch } from '@/components/ui/switch';
import { useToast } from '@/hooks/use-toast';
import { useNavigate } from 'react-router-dom';
import {
  Shield,
  GitBranch,
  Clock,
  AlertCircle,
  CheckCircle,
  XCircle,
  Eye,
  Settings,
  FileText,
  ArrowRight,
  Calendar
} from 'lucide-react';
import {
  mockRolePermissions,
  mockApprovalWorkflows,
  mockAuditLogs,
  mockAutomationTriggers,
  mockExceptions,
  mockWorkflowRules,
  mockVersionHistory
} from '@/data/mockGovernanceData';

export const GovernancePage = () => {
  const { toast } = useToast();
  const navigate = useNavigate();
  const [selectedTab, setSelectedTab] = useState<'permissions' | 'approvals' | 'automation' | 'audit' | 'exceptions'>('permissions');

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'approved':
      case 'active':
        return <CheckCircle className="h-4 w-4 text-green-60" />;
      case 'pending':
        return <Clock className="h-4 w-4 text-yellow-60" />;
      case 'denied':
      case 'closed':
        return <XCircle className="h-4 w-4 text-red-60" />;
      default:
        return <AlertCircle className="h-4 w-4 text-gray-60" />;
    }
  };

  const getStatusBadge = (status: string) => {
    const variants: Record<string, any> = {
      pending: 'secondary',
      approved: 'default',
      denied: 'destructive',
      active: 'default',
      closed: 'secondary',
    };

    return (
      <Badge variant={variants[status] || 'secondary'} className="capitalize">
        {status}
      </Badge>
    );
  };

  const handleViewWorkflowDetails = (workflow: any) => {
    // Extract extern ID and navigate to profile
    if (workflow.entityId && workflow.entityType === 'extern') {
      navigate(`/extern/${workflow.entityId}`);
    } else {
      toast({
        title: 'Workflow Details',
        description: `${workflow.type} - ${workflow.entityType} (${workflow.status})`,
      });
    }
  };

  const handleViewExceptionDetails = (exception: any) => {
    // Extract extern ID and navigate to profile
    if (exception.externId) {
      navigate(`/extern/${exception.externId}`);
    } else {
      toast({
        title: 'Exception Details',
        description: `${exception.exceptionType.replace(/_/g, ' ')} for ${exception.externName}`,
      });
    }
  };

  return (
    <DashboardLayout
      appName="Extern Governance"
      username="Admin User"
      userAvatar="/placeholder.svg"
      notificationCount={3}
    >
      <div className="w-full space-y-6">
        <div className="flex justify-between items-center">
          <div>
            <h1 className="text-4xl font-bold text-plain-100">Governance & Workflows</h1>
            <p className="text-gray-60 mt-2">Manage permissions, approvals, and automation rules</p>
          </div>
        </div>

        <Tabs value={selectedTab} onValueChange={(v) => setSelectedTab(v as any)} className="w-full">
          <TabsList>
            <TabsTrigger value="permissions">Permissions</TabsTrigger>
            <TabsTrigger value="approvals">Approvals</TabsTrigger>
            <TabsTrigger value="automation">Automation</TabsTrigger>
            <TabsTrigger value="audit">Audit Logs</TabsTrigger>
            <TabsTrigger value="exceptions">Exceptions</TabsTrigger>
          </TabsList>

          {/* Permissions Tab */}
          <TabsContent value="permissions" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle>Role-Based Permissions</CardTitle>
                <CardDescription>Define what each role can do in the system</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {mockRolePermissions.map((rolePermission) => (
                    <div key={rolePermission.role} className="border border-gray-20 rounded-lg p-4">
                      <div className="flex items-start justify-between mb-3">
                        <div>
                          <div className="flex items-center gap-3 mb-1">
                            <Shield className="h-5 w-5 text-blue-60" />
                            <h3 className="font-semibold text-plain-100">
                              {rolePermission.role.replace(/_/g, ' ')}
                            </h3>
                            <Badge variant="outline">Level {rolePermission.approvalLevel}</Badge>
                          </div>
                          <p className="text-sm text-gray-60">{rolePermission.description}</p>
                        </div>
                        <Button variant="ghost" size="sm">
                          <Settings className="h-4 w-4" />
                        </Button>
                      </div>
                      <div className="flex flex-wrap gap-2 mt-3">
                        {rolePermission.permissions.map((permission) => (
                          <Badge key={permission} variant="secondary" className="text-xs">
                            {permission.replace(/_/g, ' ')}
                          </Badge>
                        ))}
                      </div>
                      {rolePermission.canEscalate && (
                        <div className="mt-3 text-sm text-blue-60 flex items-center gap-2">
                          <ArrowRight className="h-4 w-4" />
                          Can escalate approvals to higher levels
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Workflow Rules</CardTitle>
                <CardDescription>Configure approval routing and automation logic</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {mockWorkflowRules.map((rule) => (
                    <div key={rule.id} className="flex items-center justify-between p-3 border border-gray-20 rounded-lg">
                      <div className="flex items-center gap-3">
                        <Switch checked={rule.enabled} />
                        <div>
                          <p className="font-medium text-plain-100">{rule.name}</p>
                          <p className="text-sm text-gray-60">{rule.description}</p>
                        </div>
                      </div>
                      <Badge variant="outline">Priority {rule.priority}</Badge>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Approvals Tab */}
          <TabsContent value="approvals" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle>Active Approval Workflows</CardTitle>
                <CardDescription>Track approval requests through the routing chain</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {mockApprovalWorkflows.map((workflow) => (
                    <div key={workflow.id} className="border border-gray-20 rounded-lg p-4">
                      <div className="flex items-start justify-between mb-4">
                        <div>
                          <div className="flex items-center gap-3 mb-2">
                            <GitBranch className="h-5 w-5 text-purple-60" />
                            <h3 className="font-semibold text-plain-100">{workflow.externName}</h3>
                            {getStatusBadge(workflow.status)}
                          </div>
                          <p className="text-sm text-gray-60">
                            {workflow.type.charAt(0).toUpperCase() + workflow.type.slice(1)} Request
                          </p>
                          <p className="text-xs text-gray-40 mt-1">
                            Initiated by {workflow.initiatedBy} ({workflow.initiatedByRole.replace(/_/g, ' ')})
                          </p>
                        </div>
                        <Button 
                          variant="outline" 
                          size="sm"
                          onClick={() => handleViewWorkflowDetails(workflow)}
                        >
                          View Details
                        </Button>
                      </div>

                      {/* Approval Chain */}
                      <div className="space-y-3">
                        <p className="text-sm font-medium text-gray-60">Approval Chain:</p>
                        {workflow.requiredApprovals.map((approval, idx) => {
                          const completed = workflow.completedApprovals.find(
                            (ca) => ca.level === approval.level
                          );
                          const isCurrent = workflow.currentLevel === approval.level;

                          return (
                            <div
                              key={approval.level}
                              className={`flex items-center justify-between p-3 rounded-lg ${
                                completed ? 'bg-green-10' : isCurrent ? 'bg-blue-10' : 'bg-gray-5'
                              }`}
                            >
                              <div className="flex items-center gap-3">
                                {completed ? (
                                  <CheckCircle className="h-5 w-5 text-green-60" />
                                ) : isCurrent ? (
                                  <Clock className="h-5 w-5 text-blue-60" />
                                ) : (
                                  <div className="h-5 w-5 rounded-full border-2 border-gray-30" />
                                )}
                                <div>
                                  <p className="font-medium text-plain-100">
                                    Level {approval.level}: {approval.role.replace(/_/g, ' ')}
                                  </p>
                                  {approval.approverName && (
                                    <p className="text-sm text-gray-60">{approval.approverName}</p>
                                  )}
                                  {completed && (
                                    <p className="text-xs text-green-60 mt-1">
                                      {completed.decision} - {completed.comments}
                                    </p>
                                  )}
                                </div>
                              </div>
                              <div className="text-right text-sm text-gray-60">
                                {completed ? (
                                  <span>Completed</span>
                                ) : (
                                  <span>Due: {new Date(approval.dueDate).toLocaleDateString()}</span>
                                )}
                              </div>
                            </div>
                          );
                        })}
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Automation Tab */}
          <TabsContent value="automation" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle>Automation Triggers</CardTitle>
                <CardDescription>Configure automated actions based on conditions</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {mockAutomationTriggers.map((trigger) => (
                    <div key={trigger.id} className="border border-gray-20 rounded-lg p-4">
                      <div className="flex items-start justify-between mb-3">
                        <div className="flex items-center gap-3">
                          <Switch checked={trigger.enabled} />
                          <div>
                            <h4 className="font-semibold text-plain-100">{trigger.name}</h4>
                            <Badge variant="outline" className="mt-1 text-xs">
                              {trigger.type.replace(/_/g, ' ')}
                            </Badge>
                          </div>
                        </div>
                        <div className="text-right text-sm">
                          <p className="text-gray-60">Triggered {trigger.triggerCount} times</p>
                          {trigger.lastTriggered && (
                            <p className="text-xs text-gray-40">
                              Last: {new Date(trigger.lastTriggered).toLocaleString()}
                            </p>
                          )}
                        </div>
                      </div>
                      
                      <div className="grid grid-cols-2 gap-4 mt-3 pt-3 border-t border-gray-20">
                        <div>
                          <p className="text-xs font-medium text-gray-60 mb-1">Condition:</p>
                          <p className="text-sm text-plain-100">{trigger.condition.description}</p>
                        </div>
                        <div>
                          <p className="text-xs font-medium text-gray-60 mb-1">Action:</p>
                          <p className="text-sm text-plain-100">{trigger.action.description}</p>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Audit Logs Tab */}
          <TabsContent value="audit" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle>Audit Trail</CardTitle>
                <CardDescription>Complete history of all system changes and actions</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="overflow-x-auto">
                  <table className="w-full">
                    <thead>
                      <tr className="border-b border-gray-20">
                        <th className="text-left py-3 px-4 text-sm font-semibold text-gray-60">Timestamp</th>
                        <th className="text-left py-3 px-4 text-sm font-semibold text-gray-60">User</th>
                        <th className="text-left py-3 px-4 text-sm font-semibold text-gray-60">Action</th>
                        <th className="text-left py-3 px-4 text-sm font-semibold text-gray-60">Entity</th>
                        <th className="text-left py-3 px-4 text-sm font-semibold text-gray-60">Type</th>
                        <th className="text-right py-3 px-4 text-sm font-semibold text-gray-60">Details</th>
                      </tr>
                    </thead>
                    <tbody>
                      {mockAuditLogs.map((log) => (
                        <tr key={log.id} className="border-b border-gray-10 hover:bg-gray-5">
                          <td className="py-3 px-4 text-sm text-gray-60">
                            {new Date(log.timestamp).toLocaleString()}
                          </td>
                          <td className="py-3 px-4">
                            <div>
                              <p className="text-sm font-medium text-plain-100">{log.userName}</p>
                              <p className="text-xs text-gray-60">{log.userRole.replace(/_/g, ' ')}</p>
                            </div>
                          </td>
                          <td className="py-3 px-4 text-sm text-plain-100">{log.action}</td>
                          <td className="py-3 px-4">
                            <div>
                              <p className="text-sm text-plain-100">{log.entityName}</p>
                              <Badge variant="outline" className="mt-1 text-xs">{log.entityType}</Badge>
                            </div>
                          </td>
                          <td className="py-3 px-4">
                            <Badge variant="secondary" className="capitalize">
                              {log.changeType}
                            </Badge>
                          </td>
                          <td className="py-3 px-4 text-right">
                            <Button variant="ghost" size="sm">
                              <Eye className="h-4 w-4" />
                            </Button>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Version History</CardTitle>
                <CardDescription>Track changes and rollback if needed</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {mockVersionHistory.map((version) => (
                    <div key={version.id} className="flex items-center justify-between p-3 border border-gray-20 rounded-lg">
                      <div className="flex items-center gap-3">
                        <FileText className="h-5 w-5 text-blue-60" />
                        <div>
                          <p className="font-medium text-plain-100">
                            Version {version.version} - {version.changeDescription}
                          </p>
                          <p className="text-sm text-gray-60">
                            {version.changedBy} ({version.changedByRole.replace(/_/g, ' ')}) - {new Date(version.changeDate).toLocaleString()}
                          </p>
                        </div>
                      </div>
                      {version.canRevert && (
                        <Button variant="outline" size="sm">Revert</Button>
                      )}
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Exceptions Tab */}
          <TabsContent value="exceptions" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle>Exception Management</CardTitle>
                <CardDescription>Track and approve exceptions to standard workflows</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {mockExceptions.map((exception) => (
                    <div key={exception.id} className="border border-gray-20 rounded-lg p-4">
                      <div className="flex items-start justify-between mb-3">
                        <div>
                          <div className="flex items-center gap-3 mb-2">
                            <AlertCircle className="h-5 w-5 text-orange-60" />
                            <h3 className="font-semibold text-plain-100">{exception.externName}</h3>
                            {getStatusBadge(exception.status)}
                          </div>
                          <Badge variant="outline" className="text-xs capitalize mb-2">
                            {exception.exceptionType.replace(/_/g, ' ')}
                          </Badge>
                          <p className="text-sm text-gray-60">{exception.reason}</p>
                        </div>
                        <Button 
                          variant="outline" 
                          size="sm"
                          onClick={() => handleViewExceptionDetails(exception)}
                        >
                          View Details
                        </Button>
                      </div>

                      <div className="grid grid-cols-2 gap-4 mt-4 pt-4 border-t border-gray-20">
                        <div>
                          <p className="text-xs font-medium text-gray-60 mb-1">Requested By:</p>
                          <p className="text-sm text-plain-100">
                            {exception.requestedBy} ({exception.requestedByRole.replace(/_/g, ' ')})
                          </p>
                        </div>
                        <div>
                          <p className="text-xs font-medium text-gray-60 mb-1">Duration:</p>
                          <p className="text-sm text-plain-100 flex items-center gap-2">
                            <Calendar className="h-4 w-4" />
                            {new Date(exception.startDate).toLocaleDateString()}
                            {exception.endDate && ` - ${new Date(exception.endDate).toLocaleDateString()}`}
                          </p>
                        </div>
                      </div>

                      {exception.compensatingActions.length > 0 && (
                        <div className="mt-4 pt-4 border-t border-gray-20">
                          <p className="text-xs font-medium text-gray-60 mb-2">Compensating Actions:</p>
                          <ul className="list-disc list-inside space-y-1">
                            {exception.compensatingActions.map((action, idx) => (
                              <li key={idx} className="text-sm text-plain-100">{action}</li>
                            ))}
                          </ul>
                        </div>
                      )}

                      {exception.notes && (
                        <div className="mt-3 p-3 bg-gray-5 rounded-lg">
                          <p className="text-sm text-gray-60">{exception.notes}</p>
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </DashboardLayout>
  );
};
