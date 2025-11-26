import React, { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Pagination, PaginationContent, PaginationItem, PaginationLink, PaginationNext, PaginationPrevious } from '@/components/ui/pagination';
import { Breadcrumb, BreadcrumbItem, BreadcrumbLink, BreadcrumbList, BreadcrumbPage, BreadcrumbSeparator } from '@/components/ui/breadcrumb';
import { ArrowLeft, CreditCard, Building, TrendingUp, Users, ChevronDown, ChevronUp } from 'lucide-react';

interface FacilityData {
  name: string;
  currentVolume: number;
  forecastedVolume: number;
  revenue: number;
  percentageOfPayerTotal: number;
  forecastedChange: number;
}

interface ServiceLineData {
  name: string;
  currentVolume: number;
  forecastedVolume: number;
  revenue: number;
  percentageOfPayerTotal: number;
  forecastedChange: number;
}

interface BreadcrumbItem {
  label: string;
  onClick?: () => void;
}

interface PayerDetailViewProps {
  payerName: string;
  onBack?: () => void;
  breadcrumbs?: BreadcrumbItem[];
  showBackButton?: boolean;
}

export const PayerDetailView = ({ 
  payerName, 
  onBack, 
  breadcrumbs = [],
  showBackButton = true 
}: PayerDetailViewProps) => {
  const [facilitySortColumn, setFacilitySortColumn] = useState<'name' | 'currentVolume' | 'forecastedVolume' | 'revenue' | 'percentage' | 'change'>('revenue');
  const [facilitySortDirection, setFacilitySortDirection] = useState<'asc' | 'desc'>('desc');
  const [serviceLineSortColumn, setServiceLineSortColumn] = useState<'name' | 'currentVolume' | 'forecastedVolume' | 'revenue' | 'percentage' | 'change'>('revenue');
  const [serviceLineSortDirection, setServiceLineSortDirection] = useState<'asc' | 'desc'>('desc');
  const [facilityCurrentPage, setFacilityCurrentPage] = useState(1);
  const [serviceLineCurrentPage, setServiceLineCurrentPage] = useState(1);
  
  const itemsPerPage = 5;

  // Mock payer info
  const payerInfo = {
    name: payerName,
    type: "Commercial Insurance",
    totalFacilities: 8,
    totalServiceLines: 12,
    totalAnnualRevenue: 185000000,
    totalPatients: 15600,
    marketShare: 28.5
  };

  // Mock facilities data for this payer
  const mockFacilities: FacilityData[] = [
    {
      name: "Memorial Hospital",
      currentVolume: 4500,
      forecastedVolume: 5040,
      revenue: 52000000,
      percentageOfPayerTotal: 28.1,
      forecastedChange: 12.0
    },
    {
      name: "Regional Medical Center", 
      currentVolume: 3800,
      forecastedVolume: 4180,
      revenue: 41000000,
      percentageOfPayerTotal: 22.2,
      forecastedChange: 10.0
    },
    {
      name: "City General",
      currentVolume: 2600,
      forecastedVolume: 2990,
      revenue: 28000000,
      percentageOfPayerTotal: 15.1,
      forecastedChange: 15.0
    },
    {
      name: "University Hospital",
      currentVolume: 3200,
      forecastedVolume: 3520,
      revenue: 35000000,
      percentageOfPayerTotal: 18.9,
      forecastedChange: 10.0
    },
    {
      name: "Children's Medical Center",
      currentVolume: 1200,
      forecastedVolume: 1320,
      revenue: 16000000,
      percentageOfPayerTotal: 8.6,
      forecastedChange: 10.0
    },
    {
      name: "Sports Medicine Center",
      currentVolume: 800,
      forecastedVolume: 920,
      revenue: 9000000,
      percentageOfPayerTotal: 4.9,
      forecastedChange: 15.0
    },
    {
      name: "Cancer Treatment Center",
      currentVolume: 600,
      forecastedVolume: 660,
      revenue: 4000000,
      percentageOfPayerTotal: 2.2,
      forecastedChange: 10.0
    }
  ];

  // Mock service lines data for this payer
  const mockServiceLines: ServiceLineData[] = [
    {
      name: "Cardiology",
      currentVolume: 3200,
      forecastedVolume: 3680,
      revenue: 38000000,
      percentageOfPayerTotal: 20.5,
      forecastedChange: 15.0
    },
    {
      name: "Orthopedics",
      currentVolume: 2800,
      forecastedVolume: 3360,
      revenue: 32000000,
      percentageOfPayerTotal: 17.3,
      forecastedChange: 20.0
    },
    {
      name: "Emergency Medicine",
      currentVolume: 4200,
      forecastedVolume: 4578,
      revenue: 29000000,
      percentageOfPayerTotal: 15.7,
      forecastedChange: 9.0
    },
    {
      name: "Oncology",
      currentVolume: 1800,
      forecastedVolume: 2070,
      revenue: 24000000,
      percentageOfPayerTotal: 13.0,
      forecastedChange: 15.0
    },
    {
      name: "Maternal & Child Health",
      currentVolume: 2200,
      forecastedVolume: 2376,
      revenue: 18000000,
      percentageOfPayerTotal: 9.7,
      forecastedChange: 8.0
    },
    {
      name: "Neurology",
      currentVolume: 1400,
      forecastedVolume: 1610,
      revenue: 16000000,
      percentageOfPayerTotal: 8.6,
      forecastedChange: 15.0
    },
    {
      name: "Surgery",
      currentVolume: 1200,
      forecastedVolume: 1380,
      revenue: 14000000,
      percentageOfPayerTotal: 7.6,
      forecastedChange: 15.0
    },
    {
      name: "Gastroenterology",
      currentVolume: 900,
      forecastedVolume: 990,
      revenue: 9000000,
      percentageOfPayerTotal: 4.9,
      forecastedChange: 10.0
    },
    {
      name: "Pulmonology",
      currentVolume: 600,
      forecastedVolume: 660,
      revenue: 5000000,
      percentageOfPayerTotal: 2.7,
      forecastedChange: 10.0
    }
  ];

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
      minimumFractionDigits: 0,
      maximumFractionDigits: 0,
    }).format(amount);
  };

  const formatNumber = (num: number) => {
    return new Intl.NumberFormat('en-US').format(num);
  };

  const handleFacilitySort = (column: typeof facilitySortColumn) => {
    if (facilitySortColumn === column) {
      setFacilitySortDirection(facilitySortDirection === 'asc' ? 'desc' : 'asc');
    } else {
      setFacilitySortColumn(column);
      setFacilitySortDirection('desc');
    }
  };

  const handleServiceLineSort = (column: typeof serviceLineSortColumn) => {
    if (serviceLineSortColumn === column) {
      setServiceLineSortDirection(serviceLineSortDirection === 'asc' ? 'desc' : 'asc');
    } else {
      setServiceLineSortColumn(column);
      setServiceLineSortDirection('desc');
    }
  };

  const sortedFacilities = [...mockFacilities].sort((a, b) => {
    let aValue, bValue;
    switch (facilitySortColumn) {
      case 'name':
        aValue = a.name;
        bValue = b.name;
        break;
      case 'currentVolume':
        aValue = a.currentVolume;
        bValue = b.currentVolume;
        break;
      case 'forecastedVolume':
        aValue = a.forecastedVolume;
        bValue = b.forecastedVolume;
        break;
      case 'revenue':
        aValue = a.revenue;
        bValue = b.revenue;
        break;
      case 'percentage':
        aValue = a.percentageOfPayerTotal;
        bValue = b.percentageOfPayerTotal;
        break;
      case 'change':
        aValue = a.forecastedChange;
        bValue = b.forecastedChange;
        break;
      default:
        return 0;
    }
    
    if (typeof aValue === 'string' && typeof bValue === 'string') {
      return facilitySortDirection === 'asc' ? aValue.localeCompare(bValue) : bValue.localeCompare(aValue);
    }
    
    const numA = typeof aValue === 'number' ? aValue : 0;
    const numB = typeof bValue === 'number' ? bValue : 0;
    return facilitySortDirection === 'asc' ? numA - numB : numB - numA;
  });

  const sortedServiceLines = [...mockServiceLines].sort((a, b) => {
    let aValue, bValue;
    switch (serviceLineSortColumn) {
      case 'name':
        aValue = a.name;
        bValue = b.name;
        break;
      case 'currentVolume':
        aValue = a.currentVolume;
        bValue = b.currentVolume;
        break;
      case 'forecastedVolume':
        aValue = a.forecastedVolume;
        bValue = b.forecastedVolume;
        break;
      case 'revenue':
        aValue = a.revenue;
        bValue = b.revenue;
        break;
      case 'percentage':
        aValue = a.percentageOfPayerTotal;
        bValue = b.percentageOfPayerTotal;
        break;
      case 'change':
        aValue = a.forecastedChange;
        bValue = b.forecastedChange;
        break;
      default:
        return 0;
    }
    
    if (typeof aValue === 'string' && typeof bValue === 'string') {
      return serviceLineSortDirection === 'asc' ? aValue.localeCompare(bValue) : bValue.localeCompare(aValue);
    }
    
    const numA = typeof aValue === 'number' ? aValue : 0;
    const numB = typeof bValue === 'number' ? bValue : 0;
    return serviceLineSortDirection === 'asc' ? numA - numB : numB - numA;
  });

  const facilityTotalPages = Math.ceil(sortedFacilities.length / itemsPerPage);
  const serviceLineTotalPages = Math.ceil(sortedServiceLines.length / itemsPerPage);
  
  const paginatedFacilities = sortedFacilities.slice(
    (facilityCurrentPage - 1) * itemsPerPage,
    facilityCurrentPage * itemsPerPage
  );
  
  const paginatedServiceLines = sortedServiceLines.slice(
    (serviceLineCurrentPage - 1) * itemsPerPage,
    serviceLineCurrentPage * itemsPerPage
  );

  return (
    <div className="w-full max-w-full overflow-hidden space-y-6">
      <div className="space-y-10">
        <div className="flex items-center gap-4 mb-10">
          {showBackButton && onBack && (
            <Button variant="ghost" size="sm" onClick={onBack} className="bg-white rounded-full h-10 w-10 hover:bg-gray-5 transition-colors">
              <ArrowLeft className="h-4 w-4" />
            </Button>
          )}
          {breadcrumbs.length > 0 && (
            <Breadcrumb>
              <BreadcrumbList>
                {breadcrumbs.map((crumb, index) => (
                  <React.Fragment key={index}>
                    <BreadcrumbItem>
                      {crumb.onClick ? (
                        <BreadcrumbLink 
                          href="#" 
                          onClick={(e) => { e.preventDefault(); crumb.onClick!(); }}
                          className="text-gray-60 hover:text-blue-60"
                        >
                          {crumb.label}
                        </BreadcrumbLink>
                      ) : (
                        <BreadcrumbPage className="text-gray-60">{crumb.label}</BreadcrumbPage>
                      )}
                    </BreadcrumbItem>
                    {index < breadcrumbs.length - 1 && <BreadcrumbSeparator />}
                  </React.Fragment>
                ))}
                <BreadcrumbSeparator />
                <BreadcrumbItem>
                  <BreadcrumbPage className="text-plain-100">{payerName}</BreadcrumbPage>
                </BreadcrumbItem>
              </BreadcrumbList>
            </Breadcrumb>
          )}
        </div>
      </div>

      {/* Hero Header */}
      <div className="space-y-4 pt-4 pb-4">
        <p className="text-sm font-medium text-gray-60 uppercase tracking-wider">Payer</p>
        <h1 className="text-4xl lg:text-5xl font-bold text-plain-100">{payerName}</h1>
        <p className="text-gray-70">{payerInfo.type}</p>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-6">
          <div className="bg-white rounded-lg p-4 border border-gray-20">
            <div className="flex items-center gap-2 text-blue-60 mb-2">
              <Building className="h-4 w-4" />
              <span className="text-sm font-medium">Facilities</span>
            </div>
            <p className="text-2xl font-bold text-plain-100">{formatNumber(payerInfo.totalFacilities)}</p>
          </div>
          <div className="bg-white rounded-lg p-4 border border-gray-20">
            <div className="flex items-center gap-2 text-green-60 mb-2">
              <Users className="h-4 w-4" />
              <span className="text-sm font-medium">Total Patients</span>
            </div>
            <p className="text-2xl font-bold text-plain-100">{formatNumber(payerInfo.totalPatients)}</p>
          </div>
          <div className="bg-white rounded-lg p-4 border border-gray-20">
            <div className="flex items-center gap-2 text-purple-60 mb-2">
              <CreditCard className="h-4 w-4" />
              <span className="text-sm font-medium">Annual Revenue</span>
            </div>
            <p className="text-2xl font-bold text-plain-100">{formatCurrency(payerInfo.totalAnnualRevenue)}</p>
          </div>
          <div className="bg-white rounded-lg p-4 border border-gray-20">
            <div className="flex items-center gap-2 text-orange-60 mb-2">
              <TrendingUp className="h-4 w-4" />
              <span className="text-sm font-medium">Market Share</span>
            </div>
            <p className="text-2xl font-bold text-plain-100">{payerInfo.marketShare}%</p>
          </div>
        </div>
      </div>
      
      {/* Tables */}
      <div className="space-y-6 lg:space-y-8">
        {/* Facilities Table */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-lg font-semibold text-plain-100">
              <Building className="h-5 w-5 text-blue-60" />
              Facility Performance
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="overflow-x-auto">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead 
                      className="cursor-pointer hover:bg-gray-5 group"
                      onClick={() => handleFacilitySort('name')}
                    >
                      <div className={`flex items-center gap-2 ${facilitySortColumn === 'name' ? 'text-plain-100' : ''}`}>
                        Facility Name
                        {facilitySortColumn === 'name' ? (
                          facilitySortDirection === 'asc' ? (
                            <ChevronUp className="h-4 w-4" />
                          ) : (
                            <ChevronDown className="h-4 w-4" />
                          )
                        ) : (
                          <ChevronDown className="h-4 w-4 text-gray-40 opacity-0 group-hover:opacity-100 transition-opacity" />
                        )}
                      </div>
                    </TableHead>
                    <TableHead 
                      className="cursor-pointer hover:bg-gray-5 group"
                      onClick={() => handleFacilitySort('currentVolume')}
                    >
                      <div className={`flex items-center gap-2 ${facilitySortColumn === 'currentVolume' ? 'text-plain-100' : ''}`}>
                        Current Volume
                        {facilitySortColumn === 'currentVolume' ? (
                          facilitySortDirection === 'asc' ? (
                            <ChevronUp className="h-4 w-4" />
                          ) : (
                            <ChevronDown className="h-4 w-4" />
                          )
                        ) : (
                          <ChevronDown className="h-4 w-4 text-gray-40 opacity-0 group-hover:opacity-100 transition-opacity" />
                        )}
                      </div>
                    </TableHead>
                    <TableHead 
                      className="cursor-pointer hover:bg-gray-5 group"
                      onClick={() => handleFacilitySort('forecastedVolume')}
                    >
                      <div className={`flex items-center gap-2 ${facilitySortColumn === 'forecastedVolume' ? 'text-plain-100' : ''}`}>
                        Forecasted Volume
                        {facilitySortColumn === 'forecastedVolume' ? (
                          facilitySortDirection === 'asc' ? (
                            <ChevronUp className="h-4 w-4" />
                          ) : (
                            <ChevronDown className="h-4 w-4" />
                          )
                        ) : (
                          <ChevronDown className="h-4 w-4 text-gray-40 opacity-0 group-hover:opacity-100 transition-opacity" />
                        )}
                      </div>
                    </TableHead>
                    <TableHead 
                      className="cursor-pointer hover:bg-gray-5 group"
                      onClick={() => handleFacilitySort('revenue')}
                    >
                      <div className={`flex items-center gap-2 ${facilitySortColumn === 'revenue' ? 'text-plain-100' : ''}`}>
                        Revenue
                        {facilitySortColumn === 'revenue' ? (
                          facilitySortDirection === 'asc' ? (
                            <ChevronUp className="h-4 w-4" />
                          ) : (
                            <ChevronDown className="h-4 w-4" />
                          )
                        ) : (
                          <ChevronDown className="h-4 w-4 text-gray-40 opacity-0 group-hover:opacity-100 transition-opacity" />
                        )}
                      </div>
                    </TableHead>
                    <TableHead 
                      className="cursor-pointer hover:bg-gray-5 group"
                      onClick={() => handleFacilitySort('percentage')}
                    >
                      <div className={`flex items-center gap-2 ${facilitySortColumn === 'percentage' ? 'text-plain-100' : ''}`}>
                        % of Payer Total
                        {facilitySortColumn === 'percentage' ? (
                          facilitySortDirection === 'asc' ? (
                            <ChevronUp className="h-4 w-4" />
                          ) : (
                            <ChevronDown className="h-4 w-4" />
                          )
                        ) : (
                          <ChevronDown className="h-4 w-4 text-gray-40 opacity-0 group-hover:opacity-100 transition-opacity" />
                        )}
                      </div>
                    </TableHead>
                    <TableHead 
                      className="cursor-pointer hover:bg-gray-5 group"
                      onClick={() => handleFacilitySort('change')}
                    >
                      <div className={`flex items-center gap-2 ${facilitySortColumn === 'change' ? 'text-plain-100' : ''}`}>
                        Forecasted Change
                        {facilitySortColumn === 'change' ? (
                          facilitySortDirection === 'asc' ? (
                            <ChevronUp className="h-4 w-4" />
                          ) : (
                            <ChevronDown className="h-4 w-4" />
                          )
                        ) : (
                          <ChevronDown className="h-4 w-4 text-gray-40 opacity-0 group-hover:opacity-100 transition-opacity" />
                        )}
                      </div>
                    </TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {paginatedFacilities.map((facility, index) => (
                    <TableRow key={index}>
                      <TableCell className="font-medium">{facility.name}</TableCell>
                      <TableCell>{formatNumber(facility.currentVolume)}</TableCell>
                      <TableCell>{formatNumber(facility.forecastedVolume)}</TableCell>
                      <TableCell>{formatCurrency(facility.revenue)}</TableCell>
                      <TableCell>{facility.percentageOfPayerTotal}%</TableCell>
                      <TableCell>
                        <span className={facility.forecastedChange >= 0 ? 'text-green-60' : 'text-red-60'}>
                          {facility.forecastedChange >= 0 ? '+' : ''}{facility.forecastedChange}%
                        </span>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </div>
            {facilityTotalPages > 1 && (
              <div className="mt-4 flex justify-center">
                <Pagination>
                  <PaginationContent>
                    <PaginationItem>
                      <PaginationPrevious 
                        href="#"
                        onClick={(e) => {
                          e.preventDefault();
                          if (facilityCurrentPage > 1) {
                            setFacilityCurrentPage(facilityCurrentPage - 1);
                          }
                        }}
                        className={facilityCurrentPage === 1 ? 'pointer-events-none opacity-50' : ''}
                      />
                    </PaginationItem>
                    {Array.from({ length: facilityTotalPages }, (_, i) => i + 1).map((page) => (
                      <PaginationItem key={page}>
                        <PaginationLink
                          href="#"
                          onClick={(e) => {
                            e.preventDefault();
                            setFacilityCurrentPage(page);
                          }}
                          isActive={facilityCurrentPage === page}
                        >
                          {page}
                        </PaginationLink>
                      </PaginationItem>
                    ))}
                    <PaginationItem>
                      <PaginationNext 
                        href="#"
                        onClick={(e) => {
                          e.preventDefault();
                          if (facilityCurrentPage < facilityTotalPages) {
                            setFacilityCurrentPage(facilityCurrentPage + 1);
                          }
                        }}
                        className={facilityCurrentPage === facilityTotalPages ? 'pointer-events-none opacity-50' : ''}
                      />
                    </PaginationItem>
                  </PaginationContent>
                </Pagination>
              </div>
            )}
          </CardContent>
        </Card>

        {/* Service Lines Table */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-lg font-semibold text-plain-100">
              <TrendingUp className="h-5 w-5 text-green-60" />
              Service Line Analysis
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="overflow-x-auto">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead 
                      className="cursor-pointer hover:bg-gray-5 group"
                      onClick={() => handleServiceLineSort('name')}
                    >
                      <div className={`flex items-center gap-2 ${serviceLineSortColumn === 'name' ? 'text-plain-100' : ''}`}>
                        Service Line
                        {serviceLineSortColumn === 'name' ? (
                          serviceLineSortDirection === 'asc' ? (
                            <ChevronUp className="h-4 w-4" />
                          ) : (
                            <ChevronDown className="h-4 w-4" />
                          )
                        ) : (
                          <ChevronDown className="h-4 w-4 text-gray-40 opacity-0 group-hover:opacity-100 transition-opacity" />
                        )}
                      </div>
                    </TableHead>
                    <TableHead 
                      className="cursor-pointer hover:bg-gray-5 group"
                      onClick={() => handleServiceLineSort('currentVolume')}
                    >
                      <div className={`flex items-center gap-2 ${serviceLineSortColumn === 'currentVolume' ? 'text-plain-100' : ''}`}>
                        Current Volume
                        {serviceLineSortColumn === 'currentVolume' ? (
                          serviceLineSortDirection === 'asc' ? (
                            <ChevronUp className="h-4 w-4" />
                          ) : (
                            <ChevronDown className="h-4 w-4" />
                          )
                        ) : (
                          <ChevronDown className="h-4 w-4 text-gray-40 opacity-0 group-hover:opacity-100 transition-opacity" />
                        )}
                      </div>
                    </TableHead>
                    <TableHead 
                      className="cursor-pointer hover:bg-gray-5 group"
                      onClick={() => handleServiceLineSort('forecastedVolume')}
                    >
                      <div className={`flex items-center gap-2 ${serviceLineSortColumn === 'forecastedVolume' ? 'text-plain-100' : ''}`}>
                        Forecasted Volume
                        {serviceLineSortColumn === 'forecastedVolume' ? (
                          serviceLineSortDirection === 'asc' ? (
                            <ChevronUp className="h-4 w-4" />
                          ) : (
                            <ChevronDown className="h-4 w-4" />
                          )
                        ) : (
                          <ChevronDown className="h-4 w-4 text-gray-40 opacity-0 group-hover:opacity-100 transition-opacity" />
                        )}
                      </div>
                    </TableHead>
                    <TableHead 
                      className="cursor-pointer hover:bg-gray-5 group"
                      onClick={() => handleServiceLineSort('revenue')}
                    >
                      <div className={`flex items-center gap-2 ${serviceLineSortColumn === 'revenue' ? 'text-plain-100' : ''}`}>
                        Revenue
                        {serviceLineSortColumn === 'revenue' ? (
                          serviceLineSortDirection === 'asc' ? (
                            <ChevronUp className="h-4 w-4" />
                          ) : (
                            <ChevronDown className="h-4 w-4" />
                          )
                        ) : (
                          <ChevronDown className="h-4 w-4 text-gray-40 opacity-0 group-hover:opacity-100 transition-opacity" />
                        )}
                      </div>
                    </TableHead>
                    <TableHead 
                      className="cursor-pointer hover:bg-gray-5 group"
                      onClick={() => handleServiceLineSort('percentage')}
                    >
                      <div className={`flex items-center gap-2 ${serviceLineSortColumn === 'percentage' ? 'text-plain-100' : ''}`}>
                        % of Payer Total
                        {serviceLineSortColumn === 'percentage' ? (
                          serviceLineSortDirection === 'asc' ? (
                            <ChevronUp className="h-4 w-4" />
                          ) : (
                            <ChevronDown className="h-4 w-4" />
                          )
                        ) : (
                          <ChevronDown className="h-4 w-4 text-gray-40 opacity-0 group-hover:opacity-100 transition-opacity" />
                        )}
                      </div>
                    </TableHead>
                    <TableHead 
                      className="cursor-pointer hover:bg-gray-5 group"
                      onClick={() => handleServiceLineSort('change')}
                    >
                      <div className={`flex items-center gap-2 ${serviceLineSortColumn === 'change' ? 'text-plain-100' : ''}`}>
                        Forecasted Change
                        {serviceLineSortColumn === 'change' ? (
                          serviceLineSortDirection === 'asc' ? (
                            <ChevronUp className="h-4 w-4" />
                          ) : (
                            <ChevronDown className="h-4 w-4" />
                          )
                        ) : (
                          <ChevronDown className="h-4 w-4 text-gray-40 opacity-0 group-hover:opacity-100 transition-opacity" />
                        )}
                      </div>
                    </TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {paginatedServiceLines.map((serviceLine, index) => (
                    <TableRow key={index}>
                      <TableCell className="font-medium">{serviceLine.name}</TableCell>
                      <TableCell>{formatNumber(serviceLine.currentVolume)}</TableCell>
                      <TableCell>{formatNumber(serviceLine.forecastedVolume)}</TableCell>
                      <TableCell>{formatCurrency(serviceLine.revenue)}</TableCell>
                      <TableCell>{serviceLine.percentageOfPayerTotal}%</TableCell>
                      <TableCell>
                        <span className={serviceLine.forecastedChange >= 0 ? 'text-green-60' : 'text-red-60'}>
                          {serviceLine.forecastedChange >= 0 ? '+' : ''}{serviceLine.forecastedChange}%
                        </span>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </div>
            {serviceLineTotalPages > 1 && (
              <div className="mt-4 flex justify-center">
                <Pagination>
                  <PaginationContent>
                    <PaginationItem>
                      <PaginationPrevious 
                        href="#"
                        onClick={(e) => {
                          e.preventDefault();
                          if (serviceLineCurrentPage > 1) {
                            setServiceLineCurrentPage(serviceLineCurrentPage - 1);
                          }
                        }}
                        className={serviceLineCurrentPage === 1 ? 'pointer-events-none opacity-50' : ''}
                      />
                    </PaginationItem>
                    {Array.from({ length: serviceLineTotalPages }, (_, i) => i + 1).map((page) => (
                      <PaginationItem key={page}>
                        <PaginationLink
                          href="#"
                          onClick={(e) => {
                            e.preventDefault();
                            setServiceLineCurrentPage(page);
                          }}
                          isActive={serviceLineCurrentPage === page}
                        >
                          {page}
                        </PaginationLink>
                      </PaginationItem>
                    ))}
                    <PaginationItem>
                      <PaginationNext 
                        href="#"
                        onClick={(e) => {
                          e.preventDefault();
                          if (serviceLineCurrentPage < serviceLineTotalPages) {
                            setServiceLineCurrentPage(serviceLineCurrentPage + 1);
                          }
                        }}
                        className={serviceLineCurrentPage === serviceLineTotalPages ? 'pointer-events-none opacity-50' : ''}
                      />
                    </PaginationItem>
                  </PaginationContent>
                </Pagination>
              </div>
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  );
};