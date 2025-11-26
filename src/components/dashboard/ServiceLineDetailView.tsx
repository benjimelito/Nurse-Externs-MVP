import React, { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Pagination, PaginationContent, PaginationItem, PaginationLink, PaginationNext, PaginationPrevious } from '@/components/ui/pagination';
import { Breadcrumb, BreadcrumbItem, BreadcrumbLink, BreadcrumbList, BreadcrumbPage, BreadcrumbSeparator } from '@/components/ui/breadcrumb';
import { Input } from '@/components/ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { ArrowLeft, Building, CreditCard, Users, DollarSign, ChevronDown, ChevronUp, Search, ArrowUpDown } from 'lucide-react';
import { mockPatientVolumeForecasts } from '@/data/mockForecastData';
import type { PatientVolumeForecast } from '@/data/forecastTypes';

interface FacilityPerformance {
  name: string;
  revenue: number;
  percentageOfFacilityTotal: number;
  totalPatients: number;
  forecastedChange: number;
}

interface PayerData {
  name: string;
  totalRevenue: number;
  percentageOfAllPayers: number;
  patientCount: number;
  forecastedChange: number;
}

interface BreadcrumbItem {
  label: string;
  onClick?: () => void;
}

interface ServiceLineDetailViewProps {
  serviceLineName: string;
  onBack?: () => void;
  onFacilityClick?: (facilityName: string) => void;
  onPayerClick?: (payerName: string) => void;
  breadcrumbs?: BreadcrumbItem[];
  showBackButton?: boolean;
}

export const ServiceLineDetailView = ({ 
  serviceLineName, 
  onBack, 
  onFacilityClick, 
  onPayerClick, 
  breadcrumbs = [],
  showBackButton = true 
}: ServiceLineDetailViewProps) => {
  const [facilitySortColumn, setFacilitySortColumn] = useState<'name' | 'revenue' | 'patients' | 'avgPerPatient' | 'forecastedChange'>('revenue');
  const [facilitySortDirection, setFacilitySortDirection] = useState<'asc' | 'desc'>('desc');
  const [payerSortColumn, setPayerSortColumn] = useState<'name' | 'revenue' | 'claims' | 'avgPerClaim' | 'forecastedChange'>('revenue');
  const [payerSortDirection, setPayerSortDirection] = useState<'asc' | 'desc'>('desc');
  const [facilityCurrentPage, setFacilityCurrentPage] = useState(1);
  const [payerCurrentPage, setPayerCurrentPage] = useState(1);
  
  // Forecast breakdown state
  const [searchTerm, setSearchTerm] = useState('');
  const [facilityFilter, setFacilityFilter] = useState<string>('all');
  const [payerFilter, setPayerFilter] = useState<string>('all');
  const [sortBy, setSortBy] = useState<'facility' | 'payer' | 'current' | 'forecasted' | 'change'>('facility');
  const [sortOrder, setSortOrder] = useState<'asc' | 'desc'>('asc');
  
  const itemsPerPage = 5;

  // Get forecast data for this service line
  const serviceLineForecast = mockPatientVolumeForecasts.find(
    forecast => forecast.serviceLineName.toLowerCase() === serviceLineName.toLowerCase()
  );

  // Prepare table data for forecast breakdown
  const forecastTableData = React.useMemo(() => {
    if (!serviceLineForecast) return [];
    
    const data: Array<{
      facilityId: string;
      facilityName: string;
      payerId: string;
      payerName: string;
      currentVolume: number;
      forecastedVolume: number;
      change: number;
      changePercent: number;
    }> = [];

    serviceLineForecast.facilities.forEach(facility => {
      facility.payers.forEach(payer => {
        const change = payer.forecastedVolume - payer.currentVolume;
        const changePercent = payer.currentVolume > 0 ? (change / payer.currentVolume) * 100 : 0;
        
        data.push({
          facilityId: facility.facilityId,
          facilityName: facility.facilityName,
          payerId: payer.payerId,
          payerName: payer.payerName,
          currentVolume: payer.currentVolume,
          forecastedVolume: payer.forecastedVolume,
          change,
          changePercent
        });
      });
    });

    return data;
  }, [serviceLineForecast, serviceLineName]);

  // Filter and sort forecast table data
  const filteredAndSortedForecastData = React.useMemo(() => {
    let filtered = forecastTableData.filter(row => {
      const matchesSearch = searchTerm === '' || 
        row.facilityName.toLowerCase().includes(searchTerm.toLowerCase()) ||
        row.payerName.toLowerCase().includes(searchTerm.toLowerCase());
      
      const matchesFacility = facilityFilter === 'all' || row.facilityId === facilityFilter;
      const matchesPayer = payerFilter === 'all' || row.payerId === payerFilter;
      
      return matchesSearch && matchesFacility && matchesPayer;
    });

    // Sort data
    filtered.sort((a, b) => {
      let aValue: string | number;
      let bValue: string | number;

      switch (sortBy) {
        case 'facility':
          aValue = a.facilityName;
          bValue = b.facilityName;
          break;
        case 'payer':
          aValue = a.payerName;
          bValue = b.payerName;
          break;
        case 'current':
          aValue = a.currentVolume;
          bValue = b.currentVolume;
          break;
        case 'forecasted':
          aValue = a.forecastedVolume;
          bValue = b.forecastedVolume;
          break;
        case 'change':
          aValue = a.change;
          bValue = b.change;
          break;
        default:
          return 0;
      }

      if (typeof aValue === 'string' && typeof bValue === 'string') {
        return sortOrder === 'asc' ? aValue.localeCompare(bValue) : bValue.localeCompare(aValue);
      } else {
        return sortOrder === 'asc' ? (aValue as number) - (bValue as number) : (bValue as number) - (aValue as number);
      }
    });

    return filtered;
  }, [forecastTableData, searchTerm, facilityFilter, payerFilter, sortBy, sortOrder]);

  // Get unique facilities and payers for filters
  const uniqueFacilities = React.useMemo(() => {
    if (!serviceLineForecast) return [];
    return serviceLineForecast.facilities.map(f => ({ id: f.facilityId, name: f.facilityName }));
  }, [serviceLineForecast]);

  const uniquePayers = React.useMemo(() => {
    if (!serviceLineForecast) return [];
    const payersSet = new Set();
    const payers: Array<{ id: string; name: string }> = [];
    
    serviceLineForecast.facilities.forEach(facility => {
      facility.payers.forEach(payer => {
        if (!payersSet.has(payer.payerId)) {
          payersSet.add(payer.payerId);
          payers.push({ id: payer.payerId, name: payer.payerName });
        }
      });
    });
    
    return payers;
  }, [serviceLineForecast]);

  const formatPatientVolumeForecast = (forecast: PatientVolumeForecast) => {
    const facilitiesText = forecast.facilities.length === 1 
      ? forecast.facilities[0].facilityName 
      : `${forecast.facilities.length} facilities`;
    
    return `${forecast.serviceLineName} is forecasted to have ${forecast.forecasted_growth_percentage}% increase of patients at ${facilitiesText} over the ${forecast.timeframe}, compared to the current volume for the ${forecast.currentTimeframe}.`;
  };

  const getConfidenceColor = (confidence: number) => {
    if (confidence >= 85) return 'text-green-60';
    if (confidence >= 70) return 'text-yellow-60';
    return 'text-red-60';
  };

  // Mock data for service line details
  const mockFacilities: FacilityPerformance[] = [
    {
      name: "Memorial Hospital",
      revenue: 2450000,
      percentageOfFacilityTotal: 18.5,
      totalPatients: 1240,
      forecastedChange: 8.3
    },
    {
      name: "Regional Medical Center", 
      revenue: 1890000,
      percentageOfFacilityTotal: 22.1,
      totalPatients: 980,
      forecastedChange: 12.7
    },
    {
      name: "City General",
      revenue: 1560000,
      percentageOfFacilityTotal: 15.8,
      totalPatients: 850,
      forecastedChange: 5.2
    },
    {
      name: "University Hospital",
      revenue: 3200000,
      percentageOfFacilityTotal: 25.4,
      totalPatients: 1560,
      forecastedChange: 15.9
    },
    {
      name: "Children's Medical Center",
      revenue: 1120000,
      percentageOfFacilityTotal: 12.3,
      totalPatients: 720,
      forecastedChange: -2.1
    }
  ];

  const mockPayers: PayerData[] = [
    {
      name: "Blue Cross",
      totalRevenue: 3850000,
      percentageOfAllPayers: 35.2,
      patientCount: 1890,
      forecastedChange: 9.4
    },
    {
      name: "Medicare",
      totalRevenue: 2940000,
      percentageOfAllPayers: 26.8,
      patientCount: 1560,
      forecastedChange: 6.1
    },
    {
      name: "Aetna",
      totalRevenue: 1680000,
      percentageOfAllPayers: 15.3,
      patientCount: 840,
      forecastedChange: 11.8
    },
    {
      name: "UnitedHealth",
      totalRevenue: 1420000,
      percentageOfAllPayers: 13.0,
      patientCount: 720,
      forecastedChange: 7.2
    },
    {
      name: "Cigna",
      totalRevenue: 1080000,
      percentageOfAllPayers: 9.7,
      patientCount: 540,
      forecastedChange: -1.3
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

  const handleForecastSort = (column: typeof sortBy) => {
    if (sortBy === column) {
      setSortOrder(sortOrder === 'asc' ? 'desc' : 'asc');
    } else {
      setSortBy(column);
      setSortOrder('asc');
    }
  };

  const handleFacilitySort = (column: typeof facilitySortColumn) => {
    if (facilitySortColumn === column) {
      setFacilitySortDirection(facilitySortDirection === 'asc' ? 'desc' : 'asc');
    } else {
      setFacilitySortColumn(column);
      setFacilitySortDirection('desc');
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

  const sortedFacilities = [...mockFacilities].sort((a, b) => {
    let aValue, bValue;
    switch (facilitySortColumn) {
      case 'name':
        aValue = a.name;
        bValue = b.name;
        break;
      case 'revenue':
        aValue = a.revenue;
        bValue = b.revenue;
        break;
      case 'patients':
        aValue = a.totalPatients;
        bValue = b.totalPatients;
        break;
      case 'avgPerPatient':
        aValue = a.revenue / a.totalPatients;
        bValue = b.revenue / b.totalPatients;
        break;
      case 'forecastedChange':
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

  const sortedPayers = [...mockPayers].sort((a, b) => {
    let aValue, bValue;
    switch (payerSortColumn) {
      case 'name':
        aValue = a.name;
        bValue = b.name;
        break;
      case 'revenue':
        aValue = a.totalRevenue;
        bValue = b.totalRevenue;
        break;
      case 'claims':
        aValue = a.patientCount;
        bValue = b.patientCount;
        break;
      case 'avgPerClaim':
        aValue = a.totalRevenue / a.patientCount;
        bValue = b.totalRevenue / b.patientCount;
        break;
      case 'forecastedChange':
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

  const facilityTotalPages = Math.ceil(sortedFacilities.length / itemsPerPage);
  const payerTotalPages = Math.ceil(sortedPayers.length / itemsPerPage);
  
  const paginatedFacilities = sortedFacilities.slice(
    (facilityCurrentPage - 1) * itemsPerPage,
    facilityCurrentPage * itemsPerPage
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
                  <BreadcrumbPage className="text-plain-100">{serviceLineName} Details</BreadcrumbPage>
                </BreadcrumbItem>
              </BreadcrumbList>
            </Breadcrumb>
          )}
        </div>
      </div>

      {/* Hero Header */}
      <div className="space-y-4 pt-4 pb-4">
        <p className="text-sm font-medium text-gray-60 uppercase tracking-wider">Service Line</p>
        <h1 className="text-4xl lg:text-5xl font-bold text-plain-100">{serviceLineName}</h1>
        <div className="flex flex-col sm:flex-row items-start gap-2 sm:gap-6 text-gray-70">
          <span className="flex items-center gap-2">
            <Building className="h-4 w-4 text-blue-60" />
            Offered at {mockFacilities.length} facilities
          </span>
          <span className="hidden sm:block text-gray-40">|</span>
          <span className="flex items-center gap-2">
            <CreditCard className="h-4 w-4 text-green-60" />
            Revenue from {mockPayers.length} payers
          </span>
        </div>
      </div>
      
      {/* Forecast Information Cards */}
      {serviceLineForecast && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <Card>
            <CardHeader>
              <CardTitle className="text-base">Forecast Details</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              <div className="flex justify-between">
                <span className="text-gray-60">Growth Rate:</span>
                <span className="font-medium text-green-60">+{serviceLineForecast.forecasted_growth_percentage}%</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-60">Confidence:</span>
                <span className={`font-medium ${getConfidenceColor(serviceLineForecast.confidence)}`}>
                  {serviceLineForecast.confidence}%
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-60">Timeframe:</span>
                <span className="font-medium">{serviceLineForecast.timeframe}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-60">Last Analyzed:</span>
                <span className="font-medium">{serviceLineForecast.lastAnalyzed}</span>
              </div>
            </CardContent>
          </Card>
          
          <Card>
            <CardHeader>
              <CardTitle className="text-base">Contributing Factors</CardTitle>
            </CardHeader>
            <CardContent className="space-y-2">
              {serviceLineForecast.factors.map((factor, index) => (
                <div key={index} className="flex items-start gap-2">
                  <div className={`w-2 h-2 rounded-full mt-2 ${
                    factor.impact === 'positive' ? 'bg-green-60' : 
                    factor.impact === 'negative' ? 'bg-red-60' : 'bg-gray-40'
                  }`} />
                  <div>
                    <div className="font-medium text-sm">{factor.factor}</div>
                    <div className="text-xs text-gray-60">{factor.description}</div>
                  </div>
                </div>
              ))}
            </CardContent>
          </Card>
        </div>
      )}
      
      {/* Table View */}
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
                    <TableHead>% of Facility Total</TableHead>
                    <TableHead 
                      className="cursor-pointer hover:bg-gray-5 group"
                      onClick={() => handleFacilitySort('patients')}
                    >
                      <div className={`flex items-center gap-2 ${facilitySortColumn === 'patients' ? 'text-plain-100' : ''}`}>
                        Patients
                        {facilitySortColumn === 'patients' ? (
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
                      onClick={() => handleFacilitySort('avgPerPatient')}
                    >
                      <div className={`flex items-center gap-2 ${facilitySortColumn === 'avgPerPatient' ? 'text-plain-100' : ''}`}>
                        Avg per Patient
                        {facilitySortColumn === 'avgPerPatient' ? (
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
                      onClick={() => handleFacilitySort('forecastedChange')}
                    >
                      <div className={`flex items-center gap-2 ${facilitySortColumn === 'forecastedChange' ? 'text-plain-100' : ''}`}>
                        Forecasted Change
                        {facilitySortColumn === 'forecastedChange' ? (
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
                    <TableRow 
                      key={index} 
                      className={onFacilityClick ? "cursor-pointer hover:bg-gray-5 transition-colors" : ""}
                      onClick={() => onFacilityClick?.(facility.name)}
                    >
                      <TableCell className="font-medium">{facility.name}</TableCell>
                      <TableCell>{formatCurrency(facility.revenue)}</TableCell>
                      <TableCell>{facility.percentageOfFacilityTotal}%</TableCell>
                      <TableCell>{formatNumber(facility.totalPatients)}</TableCell>
                      <TableCell>{formatCurrency(facility.revenue / facility.totalPatients)}</TableCell>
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
                      onClick={() => handlePayerSort('revenue')}
                    >
                      <div className={`flex items-center gap-2 ${payerSortColumn === 'revenue' ? 'text-plain-100' : ''}`}>
                        Total Revenue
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
                    <TableHead>% of All Payers</TableHead>
                    <TableHead 
                      className="cursor-pointer hover:bg-gray-5 group"
                      onClick={() => handlePayerSort('claims')}
                    >
                      <div className={`flex items-center gap-2 ${payerSortColumn === 'claims' ? 'text-plain-100' : ''}`}>
                        Claims
                        {payerSortColumn === 'claims' ? (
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
                      onClick={() => handlePayerSort('avgPerClaim')}
                    >
                      <div className={`flex items-center gap-2 ${payerSortColumn === 'avgPerClaim' ? 'text-plain-100' : ''}`}>
                        Avg per Claim
                        {payerSortColumn === 'avgPerClaim' ? (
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
                      onClick={() => handlePayerSort('forecastedChange')}
                    >
                      <div className={`flex items-center gap-2 ${payerSortColumn === 'forecastedChange' ? 'text-plain-100' : ''}`}>
                        Forecasted Change
                        {payerSortColumn === 'forecastedChange' ? (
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
                    <TableRow 
                      key={index} 
                      className={onPayerClick ? "cursor-pointer hover:bg-gray-5 transition-colors" : ""}
                      onClick={() => onPayerClick?.(payer.name)}
                    >
                      <TableCell className="font-medium">{payer.name}</TableCell>
                      <TableCell>{formatCurrency(payer.totalRevenue)}</TableCell>
                      <TableCell>{payer.percentageOfAllPayers}%</TableCell>
                      <TableCell>{formatNumber(payer.patientCount)}</TableCell>
                      <TableCell>{formatCurrency(payer.totalRevenue / payer.patientCount)}</TableCell>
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

        {/* Forecast Information Section */}
        {serviceLineForecast && (
          <div className="space-y-6">
            <div className="text-lg leading-relaxed bg-blue-5 p-6 rounded-lg border border-blue-20">
              {formatPatientVolumeForecast(serviceLineForecast)}
            </div>
            
            {/* Patient Volume Breakdown Table */}
            <Card>
              <CardHeader>
                <CardTitle className="text-lg font-semibold text-plain-100">Patient Volume Breakdown by Facility & Payer</CardTitle>
                <CardDescription>
                  Current vs forecasted patient volumes with filtering and sorting options
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                {/* Filters and Search */}
                <div className="flex flex-wrap gap-4 items-center">
                  <div className="relative flex-1 min-w-[200px]">
                    <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-40" />
                    <Input
                      placeholder="Search facilities or payers..."
                      value={searchTerm}
                      onChange={(e) => setSearchTerm(e.target.value)}
                      className="pl-10"
                    />
                  </div>
                  <Select value={facilityFilter} onValueChange={setFacilityFilter}>
                    <SelectTrigger className="w-[180px]">
                      <SelectValue placeholder="Filter by facility" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="all">All Facilities</SelectItem>
                      {uniqueFacilities.map(facility => (
                        <SelectItem key={facility.id} value={facility.id}>
                          {facility.name}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                  <Select value={payerFilter} onValueChange={setPayerFilter}>
                    <SelectTrigger className="w-[180px]">
                      <SelectValue placeholder="Filter by payer" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="all">All Payers</SelectItem>
                      {uniquePayers.map(payer => (
                        <SelectItem key={payer.id} value={payer.id}>
                          {payer.name}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>

                {/* Table */}
                <div className="border rounded-lg">
                  <Table>
                    <TableHeader>
                      <TableRow>
                        <TableHead>
                          <Button 
                            variant="ghost" 
                            onClick={() => handleForecastSort('facility')}
                            className="h-auto p-0 font-semibold hover:bg-transparent"
                          >
                            Facility
                            <ArrowUpDown className="ml-2 h-3 w-3" />
                          </Button>
                        </TableHead>
                        <TableHead>
                          <Button 
                            variant="ghost" 
                            onClick={() => handleForecastSort('payer')}
                            className="h-auto p-0 font-semibold hover:bg-transparent"
                          >
                            Payer
                            <ArrowUpDown className="ml-2 h-3 w-3" />
                          </Button>
                        </TableHead>
                        <TableHead className="text-right">
                          <Button 
                            variant="ghost" 
                            onClick={() => handleForecastSort('current')}
                            className="h-auto p-0 font-semibold hover:bg-transparent"
                          >
                            Current Volume
                            <ArrowUpDown className="ml-2 h-3 w-3" />
                          </Button>
                        </TableHead>
                        <TableHead className="text-right">
                          <Button 
                            variant="ghost" 
                            onClick={() => handleForecastSort('forecasted')}
                            className="h-auto p-0 font-semibold hover:bg-transparent"
                          >
                            Forecasted Volume
                            <ArrowUpDown className="ml-2 h-3 w-3" />
                          </Button>
                        </TableHead>
                        <TableHead className="text-right">
                          <Button 
                            variant="ghost" 
                            onClick={() => handleForecastSort('change')}
                            className="h-auto p-0 font-semibold hover:bg-transparent"
                          >
                            Change
                            <ArrowUpDown className="ml-2 h-3 w-3" />
                          </Button>
                        </TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {filteredAndSortedForecastData.map((row, index) => (
                        <TableRow key={`${row.facilityId}-${row.payerId}`}>
                          <TableCell 
                            className={`font-medium ${onFacilityClick ? "cursor-pointer hover:text-blue-60" : ""}`}
                            onClick={() => onFacilityClick?.(row.facilityName)}
                          >
                            {row.facilityName}
                          </TableCell>
                          <TableCell 
                            className={`${onPayerClick ? "cursor-pointer hover:text-blue-60" : ""}`}
                            onClick={() => onPayerClick?.(row.payerName)}
                          >
                            {row.payerName}
                          </TableCell>
                          <TableCell className="text-right">{row.currentVolume.toLocaleString()}</TableCell>
                          <TableCell className="text-right font-medium text-blue-60">
                            {row.forecastedVolume.toLocaleString()}
                          </TableCell>
                          <TableCell className="text-right">
                            <div className="flex flex-col items-end">
                              <span className={`font-medium ${row.change >= 0 ? 'text-green-60' : 'text-red-60'}`}>
                                {row.change >= 0 ? '+' : ''}{row.change.toLocaleString()}
                              </span>
                              <span className={`text-xs ${row.change >= 0 ? 'text-green-60' : 'text-red-60'}`}>
                                {row.changePercent >= 0 ? '+' : ''}{row.changePercent.toFixed(1)}%
                              </span>
                            </div>
                          </TableCell>
                        </TableRow>
                      ))}
                      {filteredAndSortedForecastData.length === 0 && (
                        <TableRow>
                          <TableCell colSpan={5} className="text-center py-6 text-gray-50">
                            No data matches your current filters
                          </TableCell>
                        </TableRow>
                      )}
                    </TableBody>
                  </Table>
                </div>
              </CardContent>
            </Card>
          </div>
        )}
      </div>
    </div>
  );
};