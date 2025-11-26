import React, { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Breadcrumb, BreadcrumbItem, BreadcrumbLink, BreadcrumbList, BreadcrumbPage, BreadcrumbSeparator } from '@/components/ui/breadcrumb';
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from '@/components/ui/dropdown-menu';
import { TrendingUp, TrendingDown, ArrowUpDown, ArrowLeft, ChevronDown, Grid3X3, Grid2X2, List } from 'lucide-react';
import { cn } from '@/lib/utils';

interface TrendItem {
  name: string;
  change: string;
  trend: 'up' | 'down';
  value: number;
}

interface TrendDetailViewProps {
  title: string;
  items: TrendItem[];
  onBack: () => void;
  onServiceLineClick?: (serviceLineName: string) => void;
  onFacilityClick?: (facilityName: string) => void;
  onPayerClick?: (payerName: string) => void;
}

export const TrendDetailView = ({ title, items, onBack, onServiceLineClick, onFacilityClick, onPayerClick }: TrendDetailViewProps) => {
  const [sortOrder, setSortOrder] = useState<'desc' | 'asc' | 'alphabetical'>('desc');
  const [layout, setLayout] = useState<'3-col' | '2-col' | 'list'>('3-col');

  const sortedItems = [...items].sort((a, b) => {
    if (sortOrder === 'alphabetical') {
      return a.name.localeCompare(b.name);
    }
    if (sortOrder === 'desc') {
      return b.value - a.value;
    }
    return a.value - b.value;
  });

  const getGridClasses = () => {
    switch (layout) {
      case '3-col':
        return 'grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4';
      case '2-col':
        return 'grid grid-cols-1 md:grid-cols-2 gap-4';
      case 'list':
        return 'grid grid-cols-1 gap-4';
      default:
        return 'grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4';
    }
  };

  const getSortLabel = () => {
    switch (sortOrder) {
      case 'desc':
        return 'Most Increased';
      case 'asc':
        return 'Most Decreased';
      case 'alphabetical':
        return 'Alphabetical';
      default:
        return 'Most Increased';
    }
  };

  const isServiceLines = title.includes('Service Lines');
  const isFacilities = title.includes('Facilities');
  const isPayers = title.includes('Payers');

  const handleItemClick = (itemName: string) => {
    if (isServiceLines && onServiceLineClick) {
      onServiceLineClick(itemName);
    } else if (isFacilities && onFacilityClick) {
      onFacilityClick(itemName);
    } else if (isPayers && onPayerClick) {
      onPayerClick(itemName);
    }
  };

  return (
    <div className="w-full space-y-6">
      <div className="space-y-10">
        <div className="flex items-center gap-4 mb-10">
          <Button variant="ghost" size="sm" onClick={onBack} className="bg-white rounded-full h-10 w-10 hover:bg-gray-5 transition-colors">
            <ArrowLeft className="h-4 w-4" />
          </Button>
          <Breadcrumb>
            <BreadcrumbList>
              <BreadcrumbItem>
                <BreadcrumbLink 
                  href="#" 
                  onClick={(e) => { e.preventDefault(); onBack(); }}
                  className="text-gray-60 hover:text-blue-60"
                >
                  Trends & Forecasts
                </BreadcrumbLink>
              </BreadcrumbItem>
              <BreadcrumbSeparator />
              <BreadcrumbItem>
                <BreadcrumbPage className="text-plain-100">{title}</BreadcrumbPage>
              </BreadcrumbItem>
            </BreadcrumbList>
          </Breadcrumb>
        </div>
        <div>
          <h1 className="text-4xl lg:text-5xl font-bold text-plain-100">{title}</h1>
        </div>
      </div>
      
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <h3 className="text-lg font-semibold text-plain-100">All Items</h3>
          <div className="flex items-center gap-3">
            <div className="flex items-center border border-gray-20 rounded-lg p-1 bg-white">
              <Button
                variant={layout === '3-col' ? 'default' : 'ghost'}
                size="sm"
                onClick={() => setLayout('3-col')}
                className="h-8 w-8 p-0"
              >
                <Grid3X3 className="h-4 w-4" />
              </Button>
              <Button
                variant={layout === '2-col' ? 'default' : 'ghost'}
                size="sm"
                onClick={() => setLayout('2-col')}
                className="h-8 w-8 p-0"
              >
                <Grid2X2 className="h-4 w-4" />
              </Button>
              <Button
                variant={layout === 'list' ? 'default' : 'ghost'}
                size="sm"
                onClick={() => setLayout('list')}
                className="h-8 w-8 p-0"
              >
                <List className="h-4 w-4" />
              </Button>
            </div>
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button
                  variant="outline"
                  size="sm"
                  className="text-sm"
                >
                  <ArrowUpDown className="h-4 w-4 mr-2" />
                  {getSortLabel()}
                  <ChevronDown className="h-4 w-4 ml-2" />
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent className="bg-white border border-gray-20 shadow-lg z-50">
                <DropdownMenuItem 
                  onClick={() => setSortOrder('desc')}
                  className="cursor-pointer hover:bg-gray-5"
                >
                  Most Increased
                </DropdownMenuItem>
                <DropdownMenuItem 
                  onClick={() => setSortOrder('asc')}
                  className="cursor-pointer hover:bg-gray-5"
                >
                  Most Decreased
                </DropdownMenuItem>
                <DropdownMenuItem 
                  onClick={() => setSortOrder('alphabetical')}
                  className="cursor-pointer hover:bg-gray-5"
                >
                  Alphabetical
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          </div>
        </div>

        <div className={getGridClasses()}>
          {sortedItems.map((item, index) => (
            <div
              key={index}
              className={cn(
                "flex items-center justify-between p-4 rounded-lg bg-white hover:bg-gray-5 transition-colors",
                (isServiceLines || isFacilities || isPayers) && "cursor-pointer hover:shadow-sm"
              )}
              onClick={() => handleItemClick(item.name)}
            >
              <div className="flex-1">
                <span className="text-base font-medium text-plain-100">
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
                    <TrendingUp className="h-4 w-4" />
                  ) : (
                    <TrendingDown className="h-4 w-4" />
                  )}
                  {item.change}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};