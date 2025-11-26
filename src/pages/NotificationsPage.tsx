import React from 'react';
import { DashboardLayout } from '@/components/layout/DashboardLayout';
import { NotificationCenter } from '@/components/notifications/NotificationCenter';

export const NotificationsPage = () => {
  return (
    <DashboardLayout
      appName="Nurse Extern Management"
      username="Sarah Mitchell"
      userAvatar="https://api.builder.io/api/v1/image/assets/TEMP/fb0fb83e9b9fce20ba0d38996db76bdb8cc08920?width=64"
      notificationCount={5}
    >
      <div className="w-full space-y-6">
        <div>
          <h1 className="text-4xl font-bold text-plain-100">Notifications Center</h1>
          <p className="text-gray-60 mt-1">Stay updated on important events and actions</p>
        </div>

        <NotificationCenter />
      </div>
    </DashboardLayout>
  );
};
