import React, { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Calendar } from '@/components/ui/calendar';
import { Popover, PopoverContent, PopoverTrigger } from '@/components/ui/popover';
import { Search, Filter, X, CalendarIcon, ChevronDown } from 'lucide-react';
import { format } from 'date-fns';
import { cn } from '@/lib/utils';

interface FilterBarProps {
  searchTerm: string;
  onSearchChange: (value: string) => void;
  statusFilter: string;
  onStatusFilterChange: (value: string) => void;
  facilityFilter: string;
  onFacilityFilterChange: (value: string) => void;
  cohortFilter: string;
  onCohortFilterChange: (value: string) => void;
  graduationDateFilter: Date | undefined;
  onGraduationDateFilterChange: (date: Date | undefined) => void;
  onClearFilters: () => void;
  activeFiltersCount: number;
}

export const FilterBar: React.FC<FilterBarProps> = ({
  searchTerm,
  onSearchChange,
  statusFilter,
  onStatusFilterChange,
  facilityFilter,
  onFacilityFilterChange,
  cohortFilter,
  onCohortFilterChange,
  graduationDateFilter,
  onGraduationDateFilterChange,
  onClearFilters,
  activeFiltersCount
}) => {
  const [showFilters, setShowFilters] = useState(false);

  return (
    <div className="space-y-4">
      <div className="flex items-center gap-3">
        <div className="relative flex-1 max-w-md">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-60" />
          <Input
            placeholder="Search by name, school, or ID..."
            value={searchTerm}
            onChange={(e) => onSearchChange(e.target.value)}
            className="pl-10"
          />
        </div>
        
        <Button 
          variant="outline" 
          className="gap-2"
          onClick={() => setShowFilters(!showFilters)}
        >
          <Filter className="h-4 w-4" />
          Filters {activeFiltersCount > 0 && `(${activeFiltersCount})`}
          <ChevronDown className={cn(
            "h-4 w-4 transition-transform",
            showFilters && "rotate-180"
          )} />
        </Button>
        
        {activeFiltersCount > 0 && (
          <Button variant="ghost" onClick={onClearFilters} className="gap-2 text-gray-60 hover:text-plain-100">
            <X className="h-4 w-4" />
            Clear All
          </Button>
        )}
      </div>

      {showFilters && (
        <div className="flex items-center gap-3 flex-wrap">
          <Select value={statusFilter} onValueChange={onStatusFilterChange}>
            <SelectTrigger className="w-[180px]">
              <SelectValue placeholder="Status" />
            </SelectTrigger>
            <SelectContent className="bg-white z-50">
              <SelectItem value="all">All Statuses</SelectItem>
              <SelectItem value="Active">Active</SelectItem>
              <SelectItem value="Eligible">Eligible</SelectItem>
              <SelectItem value="Offer Extended">Offer Extended</SelectItem>
              <SelectItem value="Hired">Hired</SelectItem>
              <SelectItem value="Inactive">Inactive</SelectItem>
            </SelectContent>
          </Select>

          <Select value={facilityFilter} onValueChange={onFacilityFilterChange}>
            <SelectTrigger className="w-[200px]">
              <SelectValue placeholder="Facility" />
            </SelectTrigger>
            <SelectContent className="bg-white z-50">
              <SelectItem value="all">All Facilities</SelectItem>
              <SelectItem value="Memorial Hospital">Memorial Hospital</SelectItem>
              <SelectItem value="City General">City General</SelectItem>
              <SelectItem value="Regional Medical Center">Regional Medical Center</SelectItem>
              <SelectItem value="Children's Medical Center">Children's Medical Center</SelectItem>
            </SelectContent>
          </Select>

          <Select value={cohortFilter} onValueChange={onCohortFilterChange}>
            <SelectTrigger className="w-[180px]">
              <SelectValue placeholder="Cohort" />
            </SelectTrigger>
            <SelectContent className="bg-white z-50">
              <SelectItem value="all">All Cohorts</SelectItem>
              <SelectItem value="Spring 2025">Spring 2025</SelectItem>
              <SelectItem value="Summer 2025">Summer 2025</SelectItem>
              <SelectItem value="Fall 2025">Fall 2025</SelectItem>
              <SelectItem value="Winter 2025">Winter 2025</SelectItem>
            </SelectContent>
          </Select>

          <Popover>
            <PopoverTrigger asChild>
              <Button
                variant="outline"
                className={cn(
                  "w-[200px] justify-start text-left font-normal",
                  !graduationDateFilter && "text-gray-60"
                )}
              >
                <CalendarIcon className="mr-2 h-4 w-4" />
                {graduationDateFilter ? format(graduationDateFilter, "PPP") : "Graduation Date"}
              </Button>
            </PopoverTrigger>
            <PopoverContent className="w-auto p-0 bg-white z-50" align="start">
              <Calendar
                mode="single"
                selected={graduationDateFilter}
                onSelect={onGraduationDateFilterChange}
                initialFocus
                className={cn("p-3 pointer-events-auto")}
              />
            </PopoverContent>
          </Popover>
        </div>
      )}
    </div>
  );
};
