import React, { useState } from 'react';
import { NotificationBadge } from '../ui/NotificationBadge';

interface TopNavigationProps {
  appName?: string;
  username?: string;
  userAvatar?: string;
  notificationCount?: number;
  onMenuToggle?: () => void;
  isSidebarOpen?: boolean;
}

export const TopNavigation: React.FC<TopNavigationProps> = ({
  appName = "RateStrat AI",
  username = "Username",
  userAvatar = "https://api.builder.io/api/v1/image/assets/TEMP/fb0fb83e9b9fce20ba0d38996db76bdb8cc08920?width=64",
  notificationCount = 1,
  onMenuToggle,
  isSidebarOpen = false
}) => {
  const [isUserDropdownOpen, setIsUserDropdownOpen] = useState(false);

  return (
    <>
      <link
        href="https://fonts.googleapis.com/css2?family=Material+Symbols+Rounded:opsz,wght,FILL,GRAD@20..48,100..700,0..1,-50..200&display=swap"
        rel="stylesheet"
      />
      <header className="flex flex-col items-start w-full top-[nav] fixed top-0 z-50">
        <nav className="flex flex-col items-start w-full shadow-[0_2px_4px_0_rgba(25,25,25,0.20)]">
          <div className="flex h-14 items-center gap-4 w-full shadow-[0_2px_4px_0_rgba(25,25,25,0.20)] bg-blue-100 px-8 py-0 border-b-[rgba(255,255,255,0.00)] border-b border-solid max-md:px-4 max-md:py-0 max-sm:gap-2 max-sm:px-3 max-sm:py-0">
            <div className="flex items-center gap-4 pr-4 max-sm:pr-2">
              <button
                className="text-plain-0 text-xl"
                onClick={onMenuToggle}
                aria-label="Toggle menu"
                style={{ fontFamily: 'Material Symbols Rounded' }}
              >
                {isSidebarOpen ? 'menu_open' : 'menu'}
              </button>
              <h1 className="text-plain-0 text-base font-bold leading-[26px] max-sm:text-sm max-sm:leading-5" style={{ fontFamily: 'MarkforHCA' }}>
                {appName}
              </h1>
            </div>
            
            <div className="flex justify-end items-center gap-2.5 flex-[1_0_0] self-stretch" />
            
            <div className="flex h-14 justify-end items-center gap-1">
              <div className="flex justify-end items-center gap-1">
                <div className="flex items-start gap-2.5">
                  <img
                    src={userAvatar}
                    alt="User avatar"
                    className="w-8 h-8 rounded-[100px]"
                  />
                </div>
                <div className="text-plain-0 text-right text-sm font-normal leading-[22px]">
                  {username}
                </div>
                <button
                  className="text-gray-60 dark:text-gray-40 text-xl font-light leading-[22px] cursor-pointer hover:text-plain-0 transition-colors"
                  onClick={() => setIsUserDropdownOpen(!isUserDropdownOpen)}
                  aria-label="User menu"
                  style={{ fontFamily: 'Material Symbols Rounded' }}
                >
                  keyboard_arrow_down
                </button>
                
                {isUserDropdownOpen && (
                  <div className="absolute top-12 right-8 bg-plain-0 dark:bg-gray-90 shadow-lg rounded-lg py-2 z-50 min-w-[150px]">
                    <button className="w-full text-left px-4 py-2 hover:bg-gray-10 dark:hover:bg-gray-80 text-plain-100 dark:text-plain-0">
                      Profile
                    </button>
                    <button className="w-full text-left px-4 py-2 hover:bg-gray-10 dark:hover:bg-gray-80 text-plain-100 dark:text-plain-0">
                      Settings
                    </button>
                    <hr className="my-1" />
                    <button className="w-full text-left px-4 py-2 hover:bg-gray-10 dark:hover:bg-gray-80 text-plain-100 dark:text-plain-0">
                      Logout
                    </button>
                  </div>
                )}
              </div>
              
              <div className="flex flex-col justify-end items-start relative">
                <button
                  className="text-gray-80 dark:text-gray-90 text-center text-2xl font-normal leading-6 hover:text-plain-0 transition-colors"
                  aria-label={`Notifications (${notificationCount})`}
                  style={{ fontFamily: 'Material Symbols Rounded' }}
                >
                  notifications
                </button>
                <NotificationBadge count={notificationCount} />
              </div>
            </div>
          </div>
        </nav>
      </header>
    </>
  );
};
