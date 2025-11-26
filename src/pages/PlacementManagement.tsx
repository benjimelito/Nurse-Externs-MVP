import React, { useState, useEffect } from 'react';
import { DashboardLayout } from '@/components/layout/DashboardLayout';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { mockPlacementRequests, mockUnitMetrics } from '@/data/mockExternData';
import { UnitPerformanceCard } from '@/components/extern/UnitPerformanceCard';
import { Plus, CheckCircle, XCircle, Clock } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { supabase } from '@/integrations/supabase/client';

export const PlacementManagement = () => {
  const navigate = useNavigate();
  const [requests] = useState(mockPlacementRequests);
  const [externIds, setExternIds] = useState<Set<string>>(new Set());

  useEffect(() => {
    const fetchExterns = async () => {
      try {
        const { data } = await supabase.from('externs').select('id');
        if (data) {
          setExternIds(new Set(data.map(e => e.id)));
        }
      } catch (error) {
        console.error('Error fetching externs:', error);
      }
    };

    fetchExterns();
  }, []);

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'Approved':
        return <CheckCircle className="h-4 w-4 text-green-60" />;
      case 'Denied':
        return <XCircle className="h-4 w-4 text-red-60" />;
      default:
        return <Clock className="h-4 w-4 text-yellow-60" />;
    }
  };

  const getStatusVariant = (status: string) => {
    switch (status) {
      case 'Approved':
        return 'default';
      case 'Denied':
        return 'destructive';
      default:
        return 'secondary';
    }
  };

  const handleViewDetails = (request: any) => {
    // Navigate directly to extern profile using externId
    navigate(`/extern/${request.externId}`);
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
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-4xl font-bold text-plain-100">Placement Management</h1>
            <p className="text-gray-60 mt-1">Coordinate extern placements across units and facilities</p>
          </div>
          <Button className="gap-2 bg-blue-60 hover:bg-blue-70 text-plain-0">
            <Plus className="h-4 w-4" />
            New Placement Request
          </Button>
        </div>

        {/* Unit Performance Overview */}
        <div>
          <h2 className="text-xl font-semibold text-plain-100 mb-4">Unit Performance</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-4">
            {mockUnitMetrics.map((unit, index) => (
              <UnitPerformanceCard key={index} unit={unit} />
            ))}
          </div>
        </div>

        {/* Placement Requests */}
        <Card>
          <CardHeader>
            <div className="flex items-center justify-between">
              <CardTitle className="text-xl font-semibold text-plain-100">Placement Requests</CardTitle>
              <div className="flex gap-2">
                <Badge variant="secondary" className="gap-1">
                  <Clock className="h-3 w-3" />
                  {requests.filter(r => r.status === 'Pending').length} Pending
                </Badge>
              </div>
            </div>
          </CardHeader>
          <CardContent>
            <div className="rounded-md border border-gray-20 bg-plain-0">
              <Table>
                <TableHeader>
                  <TableRow className="bg-gray-0">
                    <TableHead className="font-semibold text-plain-100">Request ID</TableHead>
                    <TableHead className="font-semibold text-plain-100">Extern</TableHead>
                    <TableHead className="font-semibold text-plain-100">Requested By</TableHead>
                    <TableHead className="font-semibold text-plain-100">Unit/Facility</TableHead>
                    <TableHead className="font-semibold text-plain-100">Dates</TableHead>
                    <TableHead className="font-semibold text-plain-100">Status</TableHead>
                    <TableHead className="font-semibold text-plain-100 text-right">Actions</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {requests.map((request) => (
                    <TableRow key={request.id} className="hover:bg-gray-0">
                      <TableCell className="font-medium text-plain-100">{request.id}</TableCell>
                      <TableCell>
                        <div>
                          <div className="font-medium text-plain-100">{request.externName}</div>
                          <div className="text-xs text-gray-60">{request.externId}</div>
                        </div>
                      </TableCell>
                      <TableCell>
                        <div>
                          <div className="text-gray-80">{request.requestedBy}</div>
                          <div className="text-xs text-gray-60">{request.requestedByRole}</div>
                        </div>
                      </TableCell>
                      <TableCell>
                        <div>
                          <div className="font-medium text-gray-80">{request.requestedUnit}</div>
                          <div className="text-xs text-gray-60">{request.requestedFacility}</div>
                        </div>
                      </TableCell>
                      <TableCell>
                        <div className="text-sm text-gray-80">
                          <div>{new Date(request.startDate).toLocaleDateString()}</div>
                          <div className="text-xs text-gray-60">
                            to {new Date(request.endDate).toLocaleDateString()}
                          </div>
                        </div>
                      </TableCell>
                      <TableCell>
                        <div className="flex items-center gap-2">
                          {getStatusIcon(request.status)}
                          <Badge variant={getStatusVariant(request.status)}>
                            {request.status}
                          </Badge>
                        </div>
                      </TableCell>
                      <TableCell className="text-right">
                        {request.status === 'Pending' ? (
                          <div className="flex items-center justify-end gap-2">
                            <Button
                              size="sm"
                              variant="outline"
                              className="h-8 hover:bg-green-10 hover:text-green-70 hover:border-green-30"
                            >
                              Approve
                            </Button>
                            <Button
                              size="sm"
                              variant="outline"
                              className="h-8 hover:bg-red-10 hover:text-red-70 hover:border-red-30"
                            >
                              Deny
                            </Button>
                          </div>
                        ) : (
                          <Button 
                            size="sm" 
                            variant="ghost" 
                            className="hover:bg-blue-10"
                            onClick={() => handleViewDetails(request)}
                          >
                            View Details
                          </Button>
                        )}
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </div>
          </CardContent>
        </Card>
      </div>
    </DashboardLayout>
  );
};
