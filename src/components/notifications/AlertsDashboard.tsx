import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { mockAlerts } from '@/data/mockNotifications';
import { AlertTriangle, CheckCircle, Clock, Eye, X } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { format, formatDistanceToNow } from 'date-fns';
import { useToast } from '@/hooks/use-toast';

export const AlertsDashboard = () => {
  const navigate = useNavigate();
  const { toast } = useToast();
  const [alerts, setAlerts] = useState<any[]>(mockAlerts);

  const getSeverityColor = (severity: string) => {
    switch (severity) {
      case 'critical':
        return 'destructive';
      case 'high':
        return 'default';
      case 'medium':
        return 'secondary';
      default:
        return 'outline';
    }
  };

  const getSeverityBgColor = (severity: string) => {
    switch (severity) {
      case 'critical':
        return 'bg-red-0 border-red-20';
      case 'high':
        return 'bg-orange-0 border-orange-20';
      case 'medium':
        return 'bg-yellow-0 border-yellow-20';
      default:
        return 'bg-gray-0 border-gray-20';
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'acknowledged':
        return <CheckCircle className="h-4 w-4 text-blue-60" />;
      case 'in_progress':
        return <Clock className="h-4 w-4 text-yellow-60" />;
      default:
        return <AlertTriangle className="h-4 w-4 text-red-60" />;
    }
  };

  const handleAcknowledge = (alertId: string) => {
    setAlerts(prev =>
      prev.map(a => {
        if (a.id === alertId) {
          return {
            ...a,
            status: 'acknowledged' as const,
            acknowledgedBy: 'Sarah Mitchell',
            acknowledgedAt: new Date().toISOString()
          };
        }
        return a;
      })
    );
    toast({
      title: "Alert Acknowledged",
      description: "You have acknowledged this alert and taken ownership.",
    });
  };

  const handleResolve = (alertId: string) => {
    setAlerts(prev => prev.filter(a => a.id !== alertId));
    toast({
      title: "Alert Resolved",
      description: "This alert has been marked as resolved.",
    });
  };

  const handleViewExtern = (externId: string) => {
    navigate(`/extern/${externId}`);
  };

  const unacknowledgedCount = alerts.filter(a => a.status === 'unacknowledged').length;
  const criticalCount = alerts.filter(a => a.severity === 'critical').length;

  return (
    <div className="space-y-6">
      {/* Alert Summary */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <Card className="bg-red-0 border-red-20">
          <CardContent className="pt-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-red-80">Critical Alerts</p>
                <p className="text-3xl font-bold text-red-70 mt-1">{criticalCount}</p>
              </div>
              <div className="p-3 bg-red-60 rounded-lg">
                <AlertTriangle className="h-6 w-6 text-plain-0" />
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="bg-orange-0 border-orange-20">
          <CardContent className="pt-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-orange-80">Unacknowledged</p>
                <p className="text-3xl font-bold text-orange-70 mt-1">{unacknowledgedCount}</p>
              </div>
              <div className="p-3 bg-orange-60 rounded-lg">
                <Clock className="h-6 w-6 text-plain-0" />
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="bg-blue-0 border-blue-20">
          <CardContent className="pt-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-blue-80">Total Active</p>
                <p className="text-3xl font-bold text-blue-70 mt-1">{alerts.length}</p>
              </div>
              <div className="p-3 bg-blue-60 rounded-lg">
                <Eye className="h-6 w-6 text-plain-0" />
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Detailed Alert Cards */}
      <div className="space-y-4">
        <h2 className="text-2xl font-bold text-plain-100">Active Alerts</h2>
        
        {alerts.map((alert) => (
          <Card key={alert.id} className={`${getSeverityBgColor(alert.severity)} border-l-4`}>
            <CardContent className="pt-6">
              <div className="flex items-start justify-between gap-4">
                <div className="flex items-start gap-4 flex-1">
                  <div className="p-3 bg-plain-0 rounded-lg shadow-sm">
                    {getStatusIcon(alert.status)}
                  </div>
                  
                  <div className="flex-1">
                    <div className="flex items-center gap-3 mb-2">
                      <h3 className="text-lg font-semibold text-plain-100">
                        {alert.alertType.replace('_', ' ').toUpperCase()}
                      </h3>
                      <Badge variant={getSeverityColor(alert.severity)}>
                        {alert.severity}
                      </Badge>
                      {alert.status !== 'unacknowledged' && (
                        <Badge variant="outline">
                          {alert.status.replace('_', ' ')}
                        </Badge>
                      )}
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
                      <div>
                        <p className="text-sm font-medium text-gray-60 mb-1">Extern</p>
                        <p className="text-plain-100 font-semibold">
                          {alert.externName} ({alert.externId})
                        </p>
                      </div>
                      
                      {alert.daysInactive && (
                        <div>
                          <p className="text-sm font-medium text-gray-60 mb-1">Days Inactive</p>
                          <p className="text-plain-100 font-semibold text-red-60">
                            {alert.daysInactive} days
                          </p>
                        </div>
                      )}
                      
                      {alert.daysOverdue && (
                        <div>
                          <p className="text-sm font-medium text-gray-60 mb-1">Days Overdue</p>
                          <p className="text-plain-100 font-semibold text-orange-60">
                            {alert.daysOverdue} days
                          </p>
                        </div>
                      )}
                      
                      {alert.daysUntilGraduation && (
                        <div>
                          <p className="text-sm font-medium text-gray-60 mb-1">Days Until Graduation</p>
                          <p className="text-plain-100 font-semibold">
                            {alert.daysUntilGraduation} days
                          </p>
                        </div>
                      )}

                      <div>
                        <p className="text-sm font-medium text-gray-60 mb-1">Triggered</p>
                        <p className="text-sm text-gray-80">
                          {formatDistanceToNow(new Date(alert.triggeredAt), { addSuffix: true })}
                        </p>
                      </div>

                      <div>
                        <p className="text-sm font-medium text-gray-60 mb-1">Escalated To</p>
                        <div className="flex flex-wrap gap-1">
                          {alert.escalatedTo.map((role, idx) => (
                            <Badge key={idx} variant="secondary" className="text-xs">
                              {role}
                            </Badge>
                          ))}
                        </div>
                      </div>
                    </div>

                    {alert.status === 'acknowledged' && alert.acknowledgedBy && (
                      <div className="p-3 bg-blue-10 rounded-lg border border-blue-20">
                        <p className="text-sm text-blue-80">
                          <span className="font-semibold">Acknowledged by {alert.acknowledgedBy}</span>
                          {' '}
                          {formatDistanceToNow(new Date(alert.acknowledgedAt!), { addSuffix: true })}
                        </p>
                      </div>
                    )}
                  </div>
                </div>

                <div className="flex flex-col gap-2">
                  {alert.status === 'unacknowledged' && (
                    <Button
                      onClick={() => handleAcknowledge(alert.id)}
                      className="gap-2 bg-blue-60 hover:bg-blue-70"
                    >
                      <CheckCircle className="h-4 w-4" />
                      Acknowledge
                    </Button>
                  )}
                  <Button
                    onClick={() => handleViewExtern(alert.externId)}
                    variant="outline"
                    className="gap-2"
                  >
                    <Eye className="h-4 w-4" />
                    View Extern
                  </Button>
                  {alert.status !== 'unacknowledged' && (
                    <Button
                      onClick={() => handleResolve(alert.id)}
                      variant="outline"
                      className="gap-2 hover:bg-green-10"
                    >
                      <X className="h-4 w-4" />
                      Resolve
                    </Button>
                  )}
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Escalation Rules Summary */}
      <Card>
        <CardHeader>
          <CardTitle className="text-lg font-semibold text-plain-100">Escalation Rules</CardTitle>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Alert Type</TableHead>
                <TableHead>Trigger Condition</TableHead>
                <TableHead>Escalation Path</TableHead>
                <TableHead>Status</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              <TableRow>
                <TableCell className="font-medium">Inactivity</TableCell>
                <TableCell>30+ days no activity</TableCell>
                <TableCell>
                  <div className="flex gap-1">
                    <Badge variant="secondary">Manager</Badge>
                    <Badge variant="secondary">Education</Badge>
                    <Badge variant="secondary">HR</Badge>
                  </div>
                </TableCell>
                <TableCell><Badge className="bg-green-60">Active</Badge></TableCell>
              </TableRow>
              <TableRow>
                <TableCell className="font-medium">Check-in Overdue</TableCell>
                <TableCell>14+ days since last check-in</TableCell>
                <TableCell><Badge variant="secondary">Manager</Badge></TableCell>
                <TableCell><Badge className="bg-green-60">Active</Badge></TableCell>
              </TableRow>
              <TableRow>
                <TableCell className="font-medium">Feedback Overdue</TableCell>
                <TableCell>30+ days since last feedback</TableCell>
                <TableCell><Badge variant="secondary">Preceptor</Badge></TableCell>
                <TableCell><Badge className="bg-green-60">Active</Badge></TableCell>
              </TableRow>
              <TableRow>
                <TableCell className="font-medium">Graduation Imminent</TableCell>
                <TableCell>30 days until graduation</TableCell>
                <TableCell>
                  <div className="flex gap-1">
                    <Badge variant="secondary">Manager</Badge>
                    <Badge variant="secondary">HR</Badge>
                  </div>
                </TableCell>
                <TableCell><Badge className="bg-green-60">Active</Badge></TableCell>
              </TableRow>
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </div>
  );
};
