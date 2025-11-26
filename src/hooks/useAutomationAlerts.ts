import { useEffect } from 'react';
import { useToast } from '@/hooks/use-toast';
import { Extern } from '@/data/externTypes';

interface AutomationRule {
  id: string;
  type: 'graduation_proximity' | 'overdue_checkin' | 'readiness_threshold' | 'hours_milestone';
  condition: (extern: Extern) => boolean;
  message: (extern: Extern) => string;
  priority: 'high' | 'medium' | 'low';
}

const automationRules: AutomationRule[] = [
  {
    id: 'grad_30_days',
    type: 'graduation_proximity',
    condition: (extern) => {
      const gradDate = new Date(extern.expectedGraduation);
      const today = new Date();
      const daysUntilGrad = Math.floor((gradDate.getTime() - today.getTime()) / (1000 * 60 * 60 * 24));
      return daysUntilGrad <= 30 && daysUntilGrad > 0 && extern.status === 'Active';
    },
    message: (extern) => {
      const gradDate = new Date(extern.expectedGraduation);
      const today = new Date();
      const daysUntilGrad = Math.floor((gradDate.getTime() - today.getTime()) / (1000 * 60 * 60 * 24));
      return `${extern.name} graduates in ${daysUntilGrad} days. Consider conversion readiness review.`;
    },
    priority: 'high',
  },
  {
    id: 'overdue_checkin_7_days',
    type: 'overdue_checkin',
    condition: (extern) => {
      if (!extern.lastCheckIn || extern.status !== 'Active') return false;
      const lastCheckInDate = new Date(extern.lastCheckIn);
      const today = new Date();
      const daysSinceCheckIn = Math.floor((today.getTime() - lastCheckInDate.getTime()) / (1000 * 60 * 60 * 24));
      return daysSinceCheckIn > 7;
    },
    message: (extern) => {
      const lastCheckInDate = new Date(extern.lastCheckIn!);
      const today = new Date();
      const daysSinceCheckIn = Math.floor((today.getTime() - lastCheckInDate.getTime()) / (1000 * 60 * 60 * 24));
      return `${extern.name} has not checked in for ${daysSinceCheckIn} days. Follow up required.`;
    },
    priority: 'medium',
  },
  {
    id: 'readiness_threshold',
    type: 'readiness_threshold',
    condition: (extern) => {
      return extern.readinessScore >= 8 && extern.isConversionEligible && !extern.offerDate;
    },
    message: (extern) => {
      return `${extern.name} has reached high readiness (${extern.readinessScore}/10). Ready for offer.`;
    },
    priority: 'high',
  },
  {
    id: 'hours_milestone_80',
    type: 'hours_milestone',
    condition: (extern) => {
      const percentComplete = (extern.hoursCompleted / extern.hoursRequired) * 100;
      return percentComplete >= 80 && percentComplete < 100 && extern.status === 'Active';
    },
    message: (extern) => {
      return `${extern.name} has completed 80% of required hours (${extern.hoursCompleted}/${extern.hoursRequired}).`;
    },
    priority: 'low',
  },
];

export const useAutomationAlerts = (externs: Extern[]) => {
  const { toast } = useToast();

  useEffect(() => {
    // Check automation rules for all externs
    const triggeredAlerts: Array<{ extern: Extern; rule: AutomationRule }> = [];

    externs.forEach((extern) => {
      automationRules.forEach((rule) => {
        if (rule.condition(extern)) {
          triggeredAlerts.push({ extern, rule });
        }
      });
    });

    // Log triggered alerts (in production, this would create notifications in the database)
    if (triggeredAlerts.length > 0) {
      console.log(`Automation system triggered ${triggeredAlerts.length} alerts:`, triggeredAlerts);
      
      // Show a summary toast for high-priority alerts
      const highPriorityAlerts = triggeredAlerts.filter(a => a.rule.priority === 'high');
      if (highPriorityAlerts.length > 0) {
        toast({
          title: 'Automated Alerts Generated',
          description: `${highPriorityAlerts.length} high-priority alert${highPriorityAlerts.length > 1 ? 's' : ''} require attention`,
        });
      }
    }
  }, [externs, toast]);

  return {
    checkRules: (extern: Extern) => {
      return automationRules
        .filter(rule => rule.condition(extern))
        .map(rule => ({
          message: rule.message(extern),
          priority: rule.priority,
          type: rule.type,
        }));
    },
  };
};
