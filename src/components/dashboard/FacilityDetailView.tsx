import React, { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Pagination, PaginationContent, PaginationItem, PaginationLink, PaginationNext, PaginationPrevious } from '@/components/ui/pagination';
import { Breadcrumb, BreadcrumbItem, BreadcrumbLink, BreadcrumbList, BreadcrumbPage, BreadcrumbSeparator } from '@/components/ui/breadcrumb';
import { ArrowLeft, Building, CreditCard, Users, TrendingUp, ChevronDown, ChevronUp } from 'lucide-react';

interface ServiceLineData {
  name: string;
  currentVolume: number;
  forecastedVolume: number;
  revenue: number;
  percentageOfFacilityTotal: number;
  forecastedChange: number;
}

interface PayerData {
  name: string;
  currentVolume: number;
  forecastedVolume: number;
  revenue: number;
  percentageOfFacilityTotal: number;
  forecastedChange: number;
}

interface BreadcrumbItem {
  label: string;
  onClick?: () => void;
}

interface FacilityDetailViewProps {
  facilityName: string;
  onBack?: () => void;
  breadcrumbs?: BreadcrumbItem[];
  showBackButton?: boolean;
}

export const FacilityDetailView = ({ 
  facilityName, 
  onBack, 
  breadcrumbs = [],
  showBackButton = true 
}: FacilityDetailViewProps) => {
  const [serviceLineSortColumn, setServiceLineSortColumn] = useState<'name' | 'currentVolume' | 'forecastedVolume' | 'revenue' | 'percentage' | 'change'>('revenue');
  const [serviceLineSortDirection, setServiceLineSortDirection] = useState<'asc' | 'desc'>('desc');
  const [payerSortColumn, setPayerSortColumn] = useState<'name' | 'currentVolume' | 'forecastedVolume' | 'revenue' | 'percentage' | 'change'>('revenue');
  const [payerSortDirection, setPayerSortDirection] = useState<'asc' | 'desc'>('desc');
  const [serviceLineCurrentPage, setServiceLineCurrentPage] = useState(1);
  const [payerCurrentPage, setPayerCurrentPage] = useState(1);
  
  const itemsPerPage = 5;

  // Mock facility info
  const facilityInfo = {
    name: facilityName,
    address: "123 Medical Center Dr, City, ST 12345",
    totalBeds: 350,
    totalEmployees: 1250,
    established: "1995",
    totalAnnualRevenue: 145000000,
    totalPatients: 12500
  };

  // Mock service lines data for this facility
  const mockServiceLines: ServiceLineData[] = [
    {
      name: "Cardiology",
      currentVolume: 1240,
      forecastedVolume: 1420,
      revenue: 2450000,
      percentageOfFacilityTotal: 18.5,
      forecastedChange: 14.5
    },
    {
      name: "Orthopedics", 
      currentVolume: 980,
      forecastedVolume: 1150,
      revenue: 1890000,
      percentageOfFacilityTotal: 22.1,
      forecastedChange: 17.3
    },
    {
      name: "Emergency Medicine",
      currentVolume: 2400,
      forecastedVolume: 2604,
      revenue: 3200000,
      percentageOfFacilityTotal: 25.4,
      forecastedChange: 8.5
    },
    {
      name: "Oncology",
      currentVolume: 650,
      forecastedVolume: 730,
      revenue: 1560000,
      percentageOfFacilityTotal: 15.8,
      forecastedChange: 12.3
    },
    {
      name: "Maternal & Child Health",
      currentVolume: 720,
      forecastedVolume: 775,
      revenue: 1120000,
      percentageOfFacilityTotal: 12.3,
      forecastedChange: 7.6
    },
    {
      name: "Surgery",
      currentVolume: 560,
      forecastedVolume: 620,
      revenue: 890000,
      percentageOfFacilityTotal: 6.9,
      forecastedChange: 10.7
    }
  ];

  // Mock payers data for this facility
  const mockPayers: PayerData[] = [
    {
      name: "Blue Cross Blue Shield",
      currentVolume: 4500,
      forecastedVolume: 5040,
      revenue: 52000000,
      percentageOfFacilityTotal: 35.8,
      forecastedChange: 12.0
    },
    {
      name: "Medicare",
      currentVolume: 3800,
      forecastedVolume: 4180,
      revenue: 41000000,
      percentageOfFacilityTotal: 28.3,
      forecastedChange: 10.0
    },
    {
      name: "Aetna",
      currentVolume: 2200,
      forecastedVolume: 2530,
      revenue: 28000000,
      percentageOfFacilityTotal: 19.3,
      forecastedChange: 15.0
    },
    {
      name: "UnitedHealthcare",
      currentVolume: 1600,
      forecastedVolume: 1760,
      revenue: 16000000,
      percentageOfFacilityTotal: 11.0,
      forecastedChange: 10.0
    },
    {
      name: "Cigna",
      currentVolume: 400,
      forecastedVolume: 440,
      revenue: 8000000,
      percentageOfFacilityTotal: 5.6,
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

  const handleServiceLineSort = (column: typeof serviceLineSortColumn) => {
    if (serviceLineSortColumn === column) {
      setServiceLineSortDirection(serviceLineSortDirection === 'asc' ? 'desc' : 'asc');
    } else {
      setServiceLineSortColumn(column);
      setServiceLineSortDirection('desc');
    }
  };

  const handlePayerSort = (column: typeof payerSortColumn) => {
    if (payerSortColumn === column) {
      setPayerSortDirection(payerSortDirection === 'asc' ? 'desc' : 'asc');
    } else {
      setPayerSortColumn(column);
      setPayerSortDirection('desc');
    }
  };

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
        aValue = a.percentageOfFacilityTotal;
        bValue = b.percentageOfFacilityTotal;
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

  const sortedPayers = [...mockPayers].sort((a, b) => {
    let aValue, bValue;
    switch (payerSortColumn) {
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
        aValue = a.percentageOfFacilityTotal;
        bValue = b.percentageOfFacilityTotal;
        break;
      case 'change':
        aValue = a.forecastedChange;
        bValue = b.forecastedChange;
        break;
      default:
        return 0;
    }
    
    if (typeof aValue === 'string' && typeof bValue === 'string') {
      return payerSortDirection === 'asc' ? aValue.localeCompare(bValue) : bValue.localeCompare(aValue);
    }
    
    const numA = typeof aValue === 'number' ? aValue : 0;
    const numB = typeof bValue === 'number' ? bValue : 0;
    return payerSortDirection === 'asc' ? numA - numB : numB - numA;
  });

  const serviceLineTotalPages = Math.ceil(sortedServiceLines.length / itemsPerPage);
  const payerTotalPages = Math.ceil(sortedPayers.length / itemsPerPage);
  
  const paginatedServiceLines = sortedServiceLines.slice(
    (serviceLineCurrentPage - 1) * itemsPerPage,
    serviceLineCurrentPage * itemsPerPage
  );
  
  const paginatedPayers = sortedPayers.slice(
    (payerCurrentPage - 1) * itemsPerPage,
    payerCurrentPage * itemsPerPage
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
                  <BreadcrumbPage className="text-plain-100">{facilityName}</BreadcrumbPage>
                </BreadcrumbItem>
              </BreadcrumbList>
            </Breadcrumb>
          )}
        </div>
      </div>

      {/* Hero Header */}
      <div className="space-y-4 pt-4 pb-4">
        <p className="text-sm font-medium text-gray-60 uppercase tracking-wider">Facility</p>
        <h1 className="text-4xl lg:text-5xl font-bold text-plain-100">{facilityName}</h1>
        <p className="text-gray-70">{facilityInfo.address}</p>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-6">
          <div className="bg-white rounded-lg p-4 border border-gray-20">
            <div className="flex items-center gap-2 text-blue-60 mb-2">
              <Building className="h-4 w-4" />
              <span className="text-sm font-medium">Total Beds</span>
            </div>
            <p className="text-2xl font-bold text-plain-100">{formatNumber(facilityInfo.totalBeds)}</p>
          </div>
          <div className="bg-white rounded-lg p-4 border border-gray-20">
            <div className="flex items-center gap-2 text-green-60 mb-2">
              <Users className="h-4 w-4" />
              <span className="text-sm font-medium">Total Patients</span>
            </div>
            <p className="text-2xl font-bold text-plain-100">{formatNumber(facilityInfo.totalPatients)}</p>
          </div>
          <div className="bg-white rounded-lg p-4 border border-gray-20">
            <div className="flex items-center gap-2 text-purple-60 mb-2">
              <CreditCard className="h-4 w-4" />
              <span className="text-sm font-medium">Annual Revenue</span>
            </div>
            <p className="text-2xl font-bold text-plain-100">{formatCurrency(facilityInfo.totalAnnualRevenue)}</p>
          </div>
          <div className="bg-white rounded-lg p-4 border border-gray-20">
            <div className="flex items-center gap-2 text-orange-60 mb-2">
              <TrendingUp className="h-4 w-4" />
              <span className="text-sm font-medium">Service Lines</span>
            </div>
            <p className="text-2xl font-bold text-plain-100">{mockServiceLines.length}</p>
          </div>
        </div>
      </div>
      
      {/* Tables */}
      <div className="space-y-6 lg:space-y-8">
        {/* Service Lines Table */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-lg font-semibold text-plain-100">
              <TrendingUp className="h-5 w-5 text-blue-60" />
              Service Lines Performance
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
                        % of Facility Total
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
                      <TableCell>{serviceLine.percentageOfFacilityTotal}%</TableCell>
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

        {/* Payers Table */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-lg font-semibold text-plain-100">
              <CreditCard className="h-5 w-5 text-green-60" />
              Payer Analysis
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="overflow-x-auto">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead 
                      className="cursor-pointer hover:bg-gray-5 group"
                      onClick={() => handlePayerSort('name')}
                    >
                      <div className={`flex items-center gap-2 ${payerSortColumn === 'name' ? 'text-plain-100' : ''}`}>
                        Payer Name
                        {payerSortColumn === 'name' ? (
                          payerSortDirection === 'asc' ? (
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
                      onClick={() => handlePayerSort('currentVolume')}
                    >
                      <div className={`flex items-center gap-2 ${payerSortColumn === 'currentVolume' ? 'text-plain-100' : ''}`}>
                        Current Volume
                        {payerSortColumn === 'currentVolume' ? (
                          payerSortDirection === 'asc' ? (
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
                      onClick={() => handlePayerSort('forecastedVolume')}
                    >
                      <div className={`flex items-center gap-2 ${payerSortColumn === 'forecastedVolume' ? 'text-plain-100' : ''}`}>
                        Forecasted Volume
                        {payerSortColumn === 'forecastedVolume' ? (
                          payerSortDirection === 'asc' ? (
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
                      onClick={() => handlePayerSort('revenue')}
                    >
                      <div className={`flex items-center gap-2 ${payerSortColumn === 'revenue' ? 'text-plain-100' : ''}`}>
                        Revenue
                        {payerSortColumn === 'revenue' ? (
                          payerSortDirection === 'asc' ? (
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
                      onClick={() => handlePayerSort('percentage')}
                    >
                      <div className={`flex items-center gap-2 ${payerSortColumn === 'percentage' ? 'text-plain-100' : ''}`}>
                        % of Facility Total
                        {payerSortColumn === 'percentage' ? (
                          payerSortDirection === 'asc' ? (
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
                      onClick={() => handlePayerSort('change')}
                    >
                      <div className={`flex items-center gap-2 ${payerSortColumn === 'change' ? 'text-plain-100' : ''}`}>
                        Forecasted Change
                        {payerSortColumn === 'change' ? (
                          payerSortDirection === 'asc' ? (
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
                  {paginatedPayers.map((payer, index) => (
                    <TableRow key={index}>
                      <TableCell className="font-medium">{payer.name}</TableCell>
                      <TableCell>{formatNumber(payer.currentVolume)}</TableCell>
                      <TableCell>{formatNumber(payer.forecastedVolume)}</TableCell>
                      <TableCell>{formatCurrency(payer.revenue)}</TableCell>
                      <TableCell>{payer.percentageOfFacilityTotal}%</TableCell>
                      <TableCell>
                        <span className={payer.forecastedChange >= 0 ? 'text-green-60' : 'text-red-60'}>
                          {payer.forecastedChange >= 0 ? '+' : ''}{payer.forecastedChange}%
                        </span>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </div>
            {payerTotalPages > 1 && (
              <div className="mt-4 flex justify-center">
                <Pagination>
                  <PaginationContent>
                    <PaginationItem>
                      <PaginationPrevious 
                        href="#"
                        onClick={(e) => {
                          e.preventDefault();
                          if (payerCurrentPage > 1) {
                            setPayerCurrentPage(payerCurrentPage - 1);
                          }
                        }}
                        className={payerCurrentPage === 1 ? 'pointer-events-none opacity-50' : ''}
                      />
                    </PaginationItem>
                    {Array.from({ length: payerTotalPages }, (_, i) => i + 1).map((page) => (
                      <PaginationItem key={page}>
                        <PaginationLink
                          href="#"
                          onClick={(e) => {
                            e.preventDefault();
                            setPayerCurrentPage(page);
                          }}
                          isActive={payerCurrentPage === page}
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
                          if (payerCurrentPage < payerTotalPages) {
                            setPayerCurrentPage(payerCurrentPage + 1);
                          }
                        }}
                        className={payerCurrentPage === payerTotalPages ? 'pointer-events-none opacity-50' : ''}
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