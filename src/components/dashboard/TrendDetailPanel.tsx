import React, { useState } from 'react';
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetTrigger } from '@/components/ui/sheet';
import { Button } from '@/components/ui/button';
import { TrendingUp, TrendingDown, ArrowUpDown } from 'lucide-react';
import { cn } from '@/lib/utils';

interface TrendItem {
  name: string;
  change: string;
  trend: 'up' | 'down';
  value: number;
}

interface TrendDetailPanelProps {
  isOpen: boolean;
  onClose: () => void;
  title: string;
  items: TrendItem[];
  onServiceLineClick?: (serviceLineName: string) => void;
}

export const TrendDetailPanel = ({ isOpen, onClose, title, items, onServiceLineClick }: TrendDetailPanelProps) => {
  const [sortOrder, setSortOrder] = useState<'desc' | 'asc'>('desc');

  const sortedItems = [...items].sort((a, b) => {
    if (sortOrder === 'desc') {
      return b.value - a.value;
    }
    return a.value - b.value;
  });

  const isServiceLines = title.includes('Service Lines');
  
  const toggleSort = () => {
    setSortOrder(sortOrder === 'desc' ? 'asc' : 'desc');
  };

  const handleItemClick = (itemName: string) => {
    if (isServiceLines && onServiceLineClick) {
      onServiceLineClick(itemName);
    }
  };

  return (
    <Sheet open={isOpen} onOpenChange={onClose}>
      <SheetContent side="right" className="w-[400px] sm:w-[540px]">
        <SheetHeader>
          <SheetTitle className="text-xl font-bold text-plain-100">{title}</SheetTitle>
        </SheetHeader>
        
        <div className="mt-6 space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="text-sm font-medium text-gray-60">All Items</h3>
            <Button
              variant="outline"
              size="sm"
              onClick={toggleSort}
              className="text-xs"
            >
              <ArrowUpDown className="h-3 w-3 mr-1" />
              {sortOrder === 'desc' ? 'Most Increased' : 'Most Decreased'}
            </Button>
          </div>

          <div className="space-y-2">
            {sortedItems.map((item, index) => (
              <div
                key={index}
                className={cn(
                  "flex items-center justify-between p-3 rounded-lg border border-gray-20 hover:bg-gray-5 transition-colors",
                  isServiceLines && "cursor-pointer hover:border-blue-30"
                )}
                onClick={() => handleItemClick(item.name)}
              >
                <div className="flex-1">
                  <span className="text-sm font-medium text-plain-100">
                    {item.name}
                  </span>
                </div>
                <div className="flex items-center gap-2">
                  <span
                    className={cn(
                      "text-sm font-semibold flex items-center gap-1",
                      item.trend === 'up' ? "text-green-60" : "text-red-60"
                    )}
                  >
                    {item.trend === 'up' ? (
                      <TrendingUp className="h-3 w-3" />
                    ) : (
                      <TrendingDown className="h-3 w-3" />
                    )}
                    {item.change}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </SheetContent>
    </Sheet>
  );
};