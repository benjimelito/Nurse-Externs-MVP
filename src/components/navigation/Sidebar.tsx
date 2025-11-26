import React, { useState } from 'react';
import { X } from 'lucide-react';
import { useNavigate, useLocation } from 'react-router-dom';
import { NavigationItem, NestedNavigationItem } from './NavigationItem';

interface SidebarProps {
  isOpen?: boolean;
  onClose?: () => void;
}

export const Sidebar: React.FC<SidebarProps> = ({ 
  isOpen = true, 
  onClose 
}) => {
  const navigate = useNavigate();
  const location = useLocation();

  const handleNavItemClick = (route: string) => {
    navigate(route);
  };

  const isActive = (route: string) => location.pathname === route;

  return (
    <>
      <link
        href="https://fonts.googleapis.com/css2?family=Material+Symbols+Rounded:opsz,wght,FILL,GRAD@20..48,100..700,0..1,-50..200&display=swap"
        rel="stylesheet"
      />
      <aside 
        className={`flex w-[280px] flex-col items-start gap-6 self-stretch bg-blue-100 left-[menu] max-md:w-[240px] max-sm:w-full fixed z-40 top-14 h-[calc(100vh-3.5rem)] transition-transform duration-300 ${
          isOpen ? 'translate-x-0' : 'md:-translate-x-full max-sm:-translate-x-full'
        }`}
      >
        <nav className="flex flex-col items-start gap-3 w-full shadow-[0_2px_4px_0_rgba(25,25,25,0.20)] bg-blue-100 px-0 py-8 border-r-[rgba(255,255,255,0.00)] border-r border-solid max-sm:h-full max-sm:justify-between h-full justify-between">
          <div className="flex flex-col items-start gap-3 w-full">
            
            <div className="flex flex-col items-start gap-3 w-full">
              <div className="flex flex-col items-start gap-1 w-full">
                <NavigationItem
                  label="Executive Dashboard"
                  isActive={isActive('/')}
                  onClick={() => handleNavItemClick('/')}
                />
                
                <NavigationItem
                  label="Leadership View"
                  isActive={isActive('/leadership')}
                  onClick={() => handleNavItemClick('/leadership')}
                />
                
                <NavigationItem
                  label="Extern Registry"
                  isActive={isActive('/registry')}
                  onClick={() => handleNavItemClick('/registry')}
                />
                
                <NavigationItem
                  label="Conversion Readiness"
                  isActive={isActive('/conversion')}
                  onClick={() => handleNavItemClick('/conversion')}
                />
                
                <NavigationItem
                  label="Placement Management"
                  isActive={isActive('/placement')}
                  onClick={() => handleNavItemClick('/placement')}
                />
                
                <NavigationItem
                  label="Notifications"
                  isActive={isActive('/notifications')}
                  onClick={() => handleNavItemClick('/notifications')}
                />
                
                <NavigationItem
                  label="Alerts & Escalations"
                  isActive={isActive('/alerts')}
                  onClick={() => handleNavItemClick('/alerts')}
                />
                
                <NavigationItem
                  label="Submit Feedback"
                  isActive={isActive('/feedback')}
                  onClick={() => handleNavItemClick('/feedback')}
                />
                
                <NavigationItem
                  label="Automation Workflows"
                  isActive={isActive('/automations')}
                  onClick={() => handleNavItemClick('/automations')}
                />
                
                <NavigationItem
                  label="Analytics & Reports"
                  isActive={isActive('/analytics')}
                  onClick={() => handleNavItemClick('/analytics')}
                />
                
                <NavigationItem
                  label="Governance & Workflows"
                  isActive={isActive('/governance')}
                  onClick={() => handleNavItemClick('/governance')}
                />
              </div>
            </div>
          </div>
          
          <div className="flex flex-col justify-end items-start gap-3 w-full mt-auto">
            <div className="flex flex-col items-start gap-2.5 w-full px-4 py-0">
              <div className="h-px w-full bg-gray-30 dark:bg-gray-70" />
            </div>
            <div className="h-[22px] w-full overflow-hidden text-gray-40 dark:text-gray-80 text-center text-ellipsis whitespace-nowrap text-base font-normal leading-[26px] px-4">
              Version 1.0.0
            </div>
          </div>
        </nav>
      </aside>
    </>
  );
};
