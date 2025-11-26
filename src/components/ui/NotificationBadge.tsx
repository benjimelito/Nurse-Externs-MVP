import React from 'react';

interface NotificationBadgeProps {
  count: number;
  className?: string;
}

export const NotificationBadge: React.FC<NotificationBadgeProps> = ({ 
  count, 
  className = "" 
}) => {
  if (count === 0) return null;

  return (
    <div className={`flex items-end absolute bg-red-60 px-2 py-0 rounded-[20px] -right-1.5 -top-2 ${className}`}>
      <div className="text-plain-0 text-center text-sm font-normal leading-[22px]">
        {count > 99 ? '99+' : count}
      </div>
    </div>
  );
};
