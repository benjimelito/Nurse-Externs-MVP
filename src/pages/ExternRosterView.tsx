import React, { useState, useMemo, useEffect } from 'react';
import { DashboardLayout } from '@/components/layout/DashboardLayout';
import { ExternTable } from '@/components/extern/ExternTable';
import { FilterBar } from '@/components/extern/FilterBar';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Extern } from '@/data/externTypes';
import { Plus, Download, Upload, Users, AlertCircle } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { useToast } from '@/hooks/use-toast';
import { AddExternModal } from '@/components/modals/AddExternModal';
import { supabase } from '@/integrations/supabase/client';

export const ExternRosterView = () => {
  const navigate = useNavigate();
  const { toast } = useToast();
  
  // Data state
  const [externs, setExterns] = useState<Extern[]>([]);
  const [loading, setLoading] = useState(true);
  
  // Modal state
  const [addExternModalOpen, setAddExternModalOpen] = useState(false);
  
  // Filter states
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');
  const [facilityFilter, setFacilityFilter] = useState('all');
  const [cohortFilter, setCohortFilter] = useState('all');
  const [graduationDateFilter, setGraduationDateFilter] = useState<Date | undefined>();

  // Fetch externs from database
  useEffect(() => {
    const fetchExterns = async () => {
      try {
        const { data, error } = await supabase
          .from('externs')
          .select('*')
          .order('name');

        if (error) throw error;

        // Transform database format to Extern type
        const transformedExterns: Extern[] = (data || []).map((item: any) => ({
          id: item.id,
          name: item.name,
          email: item.email,
          phone: item.phone,
          photo: item.photo,
          school: item.school,
          program: item.program,
          expectedGraduation: item.expected_graduation,
          status: item.status,
          currentUnit: item.current_unit,
          facility: item.facility,
          hoursCompleted: item.hours_completed,
          hoursRequired: item.hours_required,
          readinessScore: item.readiness_score,
          readinessLevel: item.readiness_level,
          startDate: item.start_date,
          lastCheckIn: item.last_check_in,
          preceptor: item.preceptor,
          manager: item.manager,
          performanceRating: item.performance_rating,
          skillsCompleted: item.skills_completed,
          skillsRequired: item.skills_required,
          isConversionEligible: item.is_conversion_eligible,
          interviewDate: item.interview_date,
          offerDate: item.offer_date,
          hireDate: item.hire_date,
        }));

        setExterns(transformedExterns);
      } catch (error) {
        console.error('Error fetching externs:', error);
        toast({
          title: 'Error',
          description: 'Failed to load externs data',
          variant: 'destructive',
        });
      } finally {
        setLoading(false);
      }
    };

    fetchExterns();
  }, [toast]);

  // Calculate active filters
  const activeFiltersCount = useMemo(() => {
    let count = 0;
    if (statusFilter !== 'all') count++;
    if (facilityFilter !== 'all') count++;
    if (cohortFilter !== 'all') count++;
    if (graduationDateFilter) count++;
    return count;
  }, [statusFilter, facilityFilter, cohortFilter, graduationDateFilter]);

  // Filter externs
  const filteredExterns = useMemo(() => {
    return externs.filter(extern => {
      // Search filter
      if (searchTerm) {
        const search = searchTerm.toLowerCase();
        const matchesSearch = 
          extern.name.toLowerCase().includes(search) ||
          extern.school.toLowerCase().includes(search) ||
          extern.id.toLowerCase().includes(search);
        if (!matchesSearch) return false;
      }

      // Status filter
      if (statusFilter !== 'all' && extern.status !== statusFilter) return false;

      // Facility filter
      if (facilityFilter !== 'all' && extern.facility !== facilityFilter) return false;

      // Cohort filter - based on graduation date
      if (cohortFilter !== 'all') {
        const gradDate = new Date(extern.expectedGraduation);
        const month = gradDate.getMonth();
        let cohort = '';
        if (month >= 3 && month <= 5) cohort = 'Spring 2025';
        else if (month >= 6 && month <= 8) cohort = 'Summer 2025';
        else if (month >= 9 && month <= 11) cohort = 'Fall 2025';
        else cohort = 'Winter 2025';
        if (cohort !== cohortFilter) return false;
      }

      // Graduation date filter
      if (graduationDateFilter) {
        const externGradDate = new Date(extern.expectedGraduation);
        const filterDate = new Date(graduationDateFilter);
        if (externGradDate.toDateString() !== filterDate.toDateString()) return false;
      }

      return true;
    });
  }, [externs, searchTerm, statusFilter, facilityFilter, cohortFilter, graduationDateFilter]);

  // Summary statistics
  const stats = useMemo(() => {
    return {
      total: filteredExterns.length,
      active: filteredExterns.filter(e => e.status === 'Active').length,
      eligible: filteredExterns.filter(e => e.isConversionEligible).length,
      needingCheckIn: filteredExterns.filter(e => {
        if (!e.lastCheckIn) return true;
        const daysSince = Math.floor((new Date().getTime() - new Date(e.lastCheckIn).getTime()) / (1000 * 60 * 60 * 24));
        return daysSince > 7;
      }).length
    };
  }, [filteredExterns]);

  const handleClearFilters = () => {
    setSearchTerm('');
    setStatusFilter('all');
    setFacilityFilter('all');
    setCohortFilter('all');
    setGraduationDateFilter(undefined);
  };

  const handleViewDetails = (extern: Extern) => {
    navigate(`/extern/${extern.id}`);
  };

  const handleAddExtern = () => {
    setAddExternModalOpen(true);
  };

  const handleBulkImport = () => {
    toast({
      title: "Bulk Import",
      description: "CSV import functionality would open here.",
    });
  };

  const handleExportData = () => {
    toast({
      title: "Export Data",
      description: "Downloading extern roster data...",
    });
  };

  return (
    <DashboardLayout
      appName="Nurse Extern Management"
      username="Sarah Mitchell"
      userAvatar="https://api.builder.io/api/v1/image/assets/TEMP/fb0fb83e9b9fce20ba0d38996db76bdb8cc08920?width=64"
      notificationCount={5}
    >
      <div className="w-full space-y-6">
        {/* Header */}
        <div className="flex items-start justify-between">
          <div>
            <h1 className="text-4xl font-bold text-plain-100">Extern Registry</h1>
            <p className="text-gray-60 mt-1">Manage and track all nurse extern placements</p>
          </div>
          <div className="flex gap-2">
            <Button variant="outline" onClick={handleBulkImport} className="gap-2">
              <Upload className="h-4 w-4" />
              Import
            </Button>
            <Button variant="outline" onClick={handleExportData} className="gap-2">
              <Download className="h-4 w-4" />
              Export
            </Button>
            <Button onClick={handleAddExtern} className="gap-2 bg-blue-60 hover:bg-blue-70 text-plain-0">
              <Plus className="h-4 w-4" />
              Add Extern
            </Button>
          </div>
        </div>

        {/* Summary Stats */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <Card>
            <CardContent className="pt-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-gray-60">Total Externs</p>
                  <p className="text-3xl font-bold text-plain-100 mt-1">{stats.total}</p>
                </div>
                <div className="p-3 bg-blue-10 rounded-lg">
                  <Users className="h-6 w-6 text-blue-60" />
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="pt-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-gray-60">Active</p>
                  <p className="text-3xl font-bold text-green-60 mt-1">{stats.active}</p>
                </div>
                <Badge variant="default" className="bg-green-60 text-plain-0">
                  {((stats.active / stats.total) * 100).toFixed(0)}%
                </Badge>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="pt-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-gray-60">Conversion Eligible</p>
                  <p className="text-3xl font-bold text-purple-60 mt-1">{stats.eligible}</p>
                </div>
                <Badge variant="secondary" className="bg-purple-10 text-purple-70">
                  Ready
                </Badge>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="pt-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-gray-60">Needs Check-in</p>
                  <p className="text-3xl font-bold text-orange-60 mt-1">{stats.needingCheckIn}</p>
                </div>
                <div className="p-3 bg-orange-10 rounded-lg">
                  <AlertCircle className="h-6 w-6 text-orange-60" />
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Filter Bar */}
        <FilterBar
          searchTerm={searchTerm}
          onSearchChange={setSearchTerm}
          statusFilter={statusFilter}
          onStatusFilterChange={setStatusFilter}
          facilityFilter={facilityFilter}
          onFacilityFilterChange={setFacilityFilter}
          cohortFilter={cohortFilter}
          onCohortFilterChange={setCohortFilter}
          graduationDateFilter={graduationDateFilter}
          onGraduationDateFilterChange={setGraduationDateFilter}
          onClearFilters={handleClearFilters}
          activeFiltersCount={activeFiltersCount}
        />

        {/* Results Info */}
        <div className="flex items-center justify-between">
          <p className="text-sm text-gray-60">
            Showing <span className="font-semibold text-plain-100">{filteredExterns.length}</span> of{' '}
            <span className="font-semibold text-plain-100">{externs.length}</span> externs
          </p>
        </div>

        {/* Extern Table */}
        <Card>
          <CardContent className="pt-6">
            {loading ? (
              <div className="text-center py-8 text-gray-60">Loading externs...</div>
            ) : (
              <ExternTable externs={filteredExterns} onViewDetails={handleViewDetails} />
            )}
          </CardContent>
        </Card>
      </div>

      <AddExternModal open={addExternModalOpen} onOpenChange={setAddExternModalOpen} />
    </DashboardLayout>
  );
};
