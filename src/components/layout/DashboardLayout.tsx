import React, { useState } from 'react';
import { TopNavigation } from '../navigation/TopNavigation';
import { Sidebar } from '../navigation/Sidebar';

interface DashboardLayoutProps {
  children?: React.ReactNode;
  appName?: string;
  username?: string;
  userAvatar?: string;
  notificationCount?: number;
}

export const DashboardLayout: React.FC<DashboardLayoutProps> = ({
  children,
  appName,
  username,
  userAvatar,
  notificationCount
}) => {
  const [isSidebarOpen, setIsSidebarOpen] = useState(true);

  const toggleSidebar = () => {
    setIsSidebarOpen(!isSidebarOpen);
  };

  const closeSidebar = () => {
    setIsSidebarOpen(false);
  };

  return (
    <div className="flex w-full min-h-screen flex-col items-start bg-plain-0 dark:bg-gray-100">
      <TopNavigation
        appName={appName}
        username={username}
        userAvatar={userAvatar}
        notificationCount={notificationCount}
        onMenuToggle={toggleSidebar}
        isSidebarOpen={isSidebarOpen}
      />
      
      <div className="flex items-start flex-[1_0_0] w-full pt-14">
        <Sidebar 
          isOpen={isSidebarOpen}
          onClose={closeSidebar}
        />
        
        <main className={`flex flex-col items-start gap-6 flex-[1_0_0] self-stretch p-6 bg-gray-0 transition-all duration-300 ${
          isSidebarOpen ? 'md:ml-[280px]' : 'md:ml-0'
        }`}>
          {children || (
            <div className="flex items-center justify-center w-full h-full min-h-[400px]">
              <div className="text-center">
                <h2 className="text-2xl font-bold text-plain-100 mb-4">
                  Welcome to your Dashboard
                </h2>
                <p className="text-gray-60 dark:text-gray-40">
                  Select an item from the navigation menu to get started.
                </p>
              </div>
            </div>
          )}
        </main>
      </div>
    </div>
  );
};
