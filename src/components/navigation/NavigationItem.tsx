import React, { useState } from 'react';

interface NavigationItemProps {
  label: string;
  isActive?: boolean;
  hasDropdown?: boolean;
  children?: React.ReactNode;
  onClick?: () => void;
  className?: string;
}

export const NavigationItem: React.FC<NavigationItemProps> = ({
  label,
  isActive = false,
  hasDropdown = false,
  children,
  onClick,
  className = ""
}) => {
  const [isExpanded, setIsExpanded] = useState(false);

  const handleClick = () => {
    if (hasDropdown) {
      setIsExpanded(!isExpanded);
    }
    onClick?.();
  };

  return (
    <div className={`flex flex-col items-start w-full relative ${className}`}>
      <div
        className="flex justify-center items-center gap-2 w-full px-5 py-2 rounded-lg cursor-pointer hover:bg-blue-80 dark:hover:bg-blue-20 transition-colors"
        onClick={handleClick}
      >
        {hasDropdown ? (
          <div className="flex justify-center items-center flex-[1_0_0] px-0 py-px">
            <div className="flex-[1_0_0] overflow-hidden text-gray-0 text-ellipsis text-sm font-bold leading-[22px]">
              {label}
            </div>
            <div 
              className={`text-gray-0 text-xl font-normal leading-[22px] transition-transform ${
                isExpanded ? 'rotate-180' : ''
              }`}
              style={{ fontFamily: 'Material Symbols Rounded' }}
            >
              keyboard_arrow_down
            </div>
          </div>
        ) : (
          <div className="text-gray-0 flex-[1_0_0] overflow-hidden text-ellipsis text-sm font-bold leading-[22px]">
            {label}
          </div>
        )}
      </div>
      
      {isActive && (
        <div className="w-1 h-[30.4px] absolute bg-blue-60 rounded-[3px] left-1.5 top-[3.8px]" />
      )}
      
      {hasDropdown && isExpanded && children && (
        <div className="flex flex-col items-start w-full">
          {children}
        </div>
      )}
    </div>
  );
};

interface NestedNavigationItemProps {
  label: string;
  onClick?: () => void;
}

export const NestedNavigationItem: React.FC<NestedNavigationItemProps> = ({
  label,
  onClick
}) => {
  return (
    <div 
      className="flex flex-col items-start w-full pl-[46px] pr-5 py-0.5 cursor-pointer hover:bg-blue-80 dark:hover:bg-blue-20 transition-colors"
      onClick={onClick}
    >
      <div className="h-6 w-full overflow-hidden text-gray-0 text-ellipsis whitespace-nowrap text-sm font-bold leading-[22px]">
        {label}
      </div>
    </div>
  );
};
