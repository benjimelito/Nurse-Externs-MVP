import React from 'react';
import { DashboardLayout } from '@/components/layout/DashboardLayout';
import { AlertsDashboard } from '@/components/notifications/AlertsDashboard';

export const AlertsPage = () => {
  return (
    <DashboardLayout
      appName="Nurse Extern Management"
      username="Sarah Mitchell"
      userAvatar="https://api.builder.io/api/v1/image/assets/TEMP/fb0fb83e9b9fce20ba0d38996db76bdb8cc08920?width=64"
      notificationCount={5}
    >
      <div className="w-full space-y-6">
        <div>
          <h1 className="text-4xl font-bold text-plain-100">Alerts & Escalations</h1>
          <p className="text-gray-60 mt-1">Monitor and respond to critical alerts requiring immediate attention</p>
        </div>

        <AlertsDashboard />
      </div>
    </DashboardLayout>
  );
};
