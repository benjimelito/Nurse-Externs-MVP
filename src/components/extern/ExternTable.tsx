import React, { useState, useMemo } from 'react';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Extern } from '@/data/externTypes';
import { Eye, Clock, CheckCircle, AlertCircle, ArrowUpDown, ArrowUp, ArrowDown } from 'lucide-react';

interface ExternTableProps {
  externs: Extern[];
  onViewDetails: (extern: Extern) => void;
}

type SortColumn = 'name' | 'school' | 'unit' | 'hours' | 'readiness' | 'lastCheckIn' | 'status';
type SortDirection = 'asc' | 'desc' | null;

export const ExternTable: React.FC<ExternTableProps> = ({ externs, onViewDetails }) => {
  const [sortColumn, setSortColumn] = useState<SortColumn | null>(null);
  const [sortDirection, setSortDirection] = useState<SortDirection>(null);

  const handleSort = (column: SortColumn) => {
    if (sortColumn === column) {
      // Cycle through: asc -> desc -> null
      if (sortDirection === 'asc') {
        setSortDirection('desc');
      } else if (sortDirection === 'desc') {
        setSortDirection(null);
        setSortColumn(null);
      }
    } else {
      setSortColumn(column);
      setSortDirection('asc');
    }
  };

  const sortedExterns = useMemo(() => {
    if (!sortColumn || !sortDirection) return externs;

    return [...externs].sort((a, b) => {
      let aValue: any;
      let bValue: any;

      switch (sortColumn) {
        case 'name':
          aValue = a.name.toLowerCase();
          bValue = b.name.toLowerCase();
          break;
        case 'school':
          aValue = a.school.toLowerCase();
          bValue = b.school.toLowerCase();
          break;
        case 'unit':
          aValue = a.currentUnit.toLowerCase();
          bValue = b.currentUnit.toLowerCase();
          break;
        case 'hours':
          aValue = a.hoursCompleted / a.hoursRequired;
          bValue = b.hoursCompleted / b.hoursRequired;
          break;
        case 'readiness':
          aValue = a.readinessScore;
          bValue = b.readinessScore;
          break;
        case 'lastCheckIn':
          aValue = a.lastCheckIn ? new Date(a.lastCheckIn).getTime() : 0;
          bValue = b.lastCheckIn ? new Date(b.lastCheckIn).getTime() : 0;
          break;
        case 'status':
          aValue = a.status.toLowerCase();
          bValue = b.status.toLowerCase();
          break;
        default:
          return 0;
      }

      if (aValue < bValue) return sortDirection === 'asc' ? -1 : 1;
      if (aValue > bValue) return sortDirection === 'asc' ? 1 : -1;
      return 0;
    });
  }, [externs, sortColumn, sortDirection]);

  const SortIcon = ({ column }: { column: SortColumn }) => {
    if (sortColumn !== column) {
      return <ArrowUpDown className="h-4 w-4 ml-1 text-gray-40" />;
    }
    if (sortDirection === 'asc') {
      return <ArrowUp className="h-4 w-4 ml-1 text-blue-60" />;
    }
    return <ArrowDown className="h-4 w-4 ml-1 text-blue-60" />;
  };

  const SortableHeader = ({ column, children }: { column: SortColumn; children: React.ReactNode }) => (
    <TableHead 
      className="font-semibold text-plain-100 cursor-pointer hover:bg-gray-10 select-none"
      onClick={() => handleSort(column)}
    >
      <div className="flex items-center">
        {children}
        <SortIcon column={column} />
      </div>
    </TableHead>
  );
  const getStatusVariant = (status: Extern['status']) => {
    switch (status) {
      case 'Active':
        return 'default';
      case 'Eligible':
        return 'secondary';
      case 'Offer Extended':
        return 'outline';
      case 'Hired':
        return 'default';
      case 'Declined':
        return 'destructive';
      case 'Inactive':
        return 'secondary';
      default:
        return 'default';
    }
  };

  const getReadinessColor = (level: Extern['readinessLevel']) => {
    switch (level) {
      case 'High':
        return 'text-green-60';
      case 'Medium':
        return 'text-yellow-60';
      case 'Low':
        return 'text-red-60';
    }
  };

  const getCheckInStatus = (lastCheckIn?: string) => {
    if (!lastCheckIn) return { status: 'Never', variant: 'destructive', icon: AlertCircle };
    
    const daysSince = Math.floor((new Date().getTime() - new Date(lastCheckIn).getTime()) / (1000 * 60 * 60 * 24));
    
    if (daysSince <= 7) return { status: `${daysSince}d ago`, variant: 'default', icon: CheckCircle };
    if (daysSince <= 14) return { status: `${daysSince}d ago`, variant: 'outline', icon: Clock };
    return { status: `${daysSince}d ago`, variant: 'destructive', icon: AlertCircle };
  };

  return (
    <div className="rounded-md border border-gray-20 bg-plain-0">
      <Table>
        <TableHeader>
          <TableRow className="bg-gray-0">
            <SortableHeader column="name">Name</SortableHeader>
            <SortableHeader column="school">School</SortableHeader>
            <SortableHeader column="unit">Unit</SortableHeader>
            <SortableHeader column="hours">Hours</SortableHeader>
            <SortableHeader column="readiness">Readiness</SortableHeader>
            <SortableHeader column="lastCheckIn">Last Check-in</SortableHeader>
            <SortableHeader column="status">Status</SortableHeader>
            <TableHead className="font-semibold text-plain-100 text-right">Actions</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {sortedExterns.map((extern) => {
            const checkInStatus = getCheckInStatus(extern.lastCheckIn);
            const CheckInIcon = checkInStatus.icon;
            const hoursProgress = (extern.hoursCompleted / extern.hoursRequired) * 100;
            
            return (
              <TableRow key={extern.id} className="hover:bg-gray-0">
                <TableCell className="font-medium text-plain-100">
                  <div>
                    <div>{extern.name}</div>
                    <div className="text-xs text-gray-60">{extern.id}</div>
                  </div>
                </TableCell>
                <TableCell className="text-gray-80">{extern.school}</TableCell>
                <TableCell className="text-gray-80">
                  <div>
                    <div className="font-medium">{extern.currentUnit}</div>
                    <div className="text-xs text-gray-60">{extern.facility}</div>
                  </div>
                </TableCell>
                <TableCell className="text-gray-80">
                  <div>
                    <div className="font-medium">{extern.hoursCompleted}/{extern.hoursRequired}</div>
                    <div className="w-24 bg-gray-10 rounded-full h-1.5 mt-1">
                      <div 
                        className="bg-blue-60 h-1.5 rounded-full" 
                        style={{ width: `${Math.min(hoursProgress, 100)}%` }}
                      />
                    </div>
                  </div>
                </TableCell>
                <TableCell>
                  <span className={`font-semibold ${getReadinessColor(extern.readinessLevel)}`}>
                    {extern.readinessScore}/10
                  </span>
                </TableCell>
                <TableCell>
                  <div className="flex items-center gap-1 text-sm">
                    <CheckInIcon className="h-3 w-3" />
                    <span className="text-gray-80">{checkInStatus.status}</span>
                  </div>
                </TableCell>
                <TableCell>
                  <Badge variant={getStatusVariant(extern.status)} className="whitespace-nowrap">
                    {extern.status}
                  </Badge>
                </TableCell>
                <TableCell className="text-right">
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => onViewDetails(extern)}
                    className="hover:bg-blue-10"
                  >
                    <Eye className="h-4 w-4 mr-1" />
                    View
                  </Button>
                </TableCell>
              </TableRow>
            );
          })}
        </TableBody>
      </Table>
    </div>
  );
};
