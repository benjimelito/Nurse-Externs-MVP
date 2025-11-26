import React, { useState, useRef, useMemo } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Sheet, SheetContent, SheetHeader, SheetTitle } from '@/components/ui/sheet';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Input } from '@/components/ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Popover, PopoverContent, PopoverTrigger } from '@/components/ui/popover';
import { BarChart3, ArrowLeft, ArrowUpDown, Search, ChevronDown } from 'lucide-react';
import { mockPatientVolumeForecasts } from '@/data/mockForecastData';
import type { PatientVolumeForecast } from '@/data/forecastTypes';

interface ForecastReportsSectionProps {
  activeTab: string;
}

export const ForecastReportsSection: React.FC<ForecastReportsSectionProps> = ({ activeTab }) => {
  const [selectedForecast, setSelectedForecast] = useState<PatientVolumeForecast | null>(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [facilityFilter, setFacilityFilter] = useState<string>('all');
  const [payerFilter, setPayerFilter] = useState<string>('all');
  const [sortBy, setSortBy] = useState<'facility' | 'payer' | 'current' | 'forecasted' | 'change'>('facility');
  const [sortOrder, setSortOrder] = useState<'asc' | 'desc'>('asc');
  const titleRef = useRef<HTMLDivElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);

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

  // Prepare table data for selected forecast
  const tableData = useMemo(() => {
    if (!selectedForecast) return [];
    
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

    selectedForecast.facilities.forEach(facility => {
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
  }, [selectedForecast]);

  // Filter and sort table data
  const filteredAndSortedData = useMemo(() => {
    let filtered = tableData.filter(row => {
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
          aValue = a.facilityName;
          bValue = b.facilityName;
      }

      if (typeof aValue === 'string' && typeof bValue === 'string') {
        return sortOrder === 'asc' ? aValue.localeCompare(bValue) : bValue.localeCompare(aValue);
      } else {
        return sortOrder === 'asc' ? (aValue as number) - (bValue as number) : (bValue as number) - (aValue as number);
      }
    });

    return filtered;
  }, [tableData, searchTerm, facilityFilter, payerFilter, sortBy, sortOrder]);

  // Get unique facilities and payers for filters
  const uniqueFacilities = useMemo(() => {
    if (!selectedForecast) return [];
    return selectedForecast.facilities.map(f => ({ id: f.facilityId, name: f.facilityName }));
  }, [selectedForecast]);

  const uniquePayers = useMemo(() => {
    if (!selectedForecast) return [];
    const payersSet = new Set();
    const payers: Array<{ id: string; name: string }> = [];
    
    selectedForecast.facilities.forEach(facility => {
      facility.payers.forEach(payer => {
        if (!payersSet.has(payer.payerId)) {
          payersSet.add(payer.payerId);
          payers.push({ id: payer.payerId, name: payer.payerName });
        }
      });
    });
    
    return payers;
  }, [selectedForecast]);

  const handleSort = (column: typeof sortBy) => {
    if (sortBy === column) {
      setSortOrder(sortOrder === 'asc' ? 'desc' : 'asc');
    } else {
      setSortBy(column);
      setSortOrder('asc');
    }
  };

  // Sort forecasts by growth percentage (highest first)
  const sortedForecasts = [...mockPatientVolumeForecasts].sort((a, b) => b.forecasted_growth_percentage - a.forecasted_growth_percentage);

  return (
    <>
      <div className="w-full space-y-4">
        {sortedForecasts.map(forecast => {
          const totalCurrentVolume = forecast.facilities.reduce((sum, facility) => sum + facility.currentVolume, 0);
          const totalForecastedVolume = forecast.facilities.reduce((sum, facility) => sum + facility.forecastedVolume, 0);
          const volumeIncrease = totalForecastedVolume - totalCurrentVolume;
          
          return (
            <Card key={forecast.id} className="hover:shadow-md transition-shadow cursor-pointer"
                  onClick={() => setSelectedForecast(forecast)}>
              <CardHeader className="pb-3">
                <div className="flex justify-between items-start">
                  <div className="flex-1">
                    <CardTitle className="text-lg text-plain-100 flex items-center gap-2">
                      <BarChart3 className="h-5 w-5" />
                      {forecast.serviceLineName}
                    </CardTitle>
                    <CardDescription className="mt-2 max-w-3xl text-base leading-relaxed">
                      {formatPatientVolumeForecast(forecast)}
                    </CardDescription>
                    
                    {/* Facilities and Payers Dropdown Buttons */}
                    <div className="flex items-center gap-2 mt-3 mb-3">
                      {/* Facilities Dropdown */}
                      <Popover>
                        <PopoverTrigger asChild>
                          <Button 
                            variant="ghost" 
                            size="sm"
                            className="px-3 py-2 bg-gray-0 text-gray-60 text-sm rounded-md min-h-[40px] h-auto hover:bg-gray-10 border border-gray-20"
                            onClick={(e) => e.stopPropagation()}
                          >
                            {forecast.facilities.length} facilities
                            <ChevronDown className="ml-1 h-3 w-3" />
                          </Button>
                        </PopoverTrigger>
                        <PopoverContent className="w-64 p-0" align="start">
                          <div className="max-h-48 overflow-y-auto">
                            <div className="p-2 border-b border-gray-20 bg-gray-0">
                              <div className="text-xs font-medium text-gray-70">Facilities ({forecast.facilities.length})</div>
                            </div>
                            {forecast.facilities.map(facility => (
                              <div 
                                key={facility.facilityId} 
                                className="px-3 py-2 text-sm text-gray-70 hover:bg-gray-5 border-b border-gray-10 last:border-b-0"
                              >
                                <div className="font-medium">{facility.facilityName}</div>
                                <div className="text-xs text-gray-50">
                                  Current: {facility.currentVolume.toLocaleString()} | 
                                  Forecasted: {facility.forecastedVolume.toLocaleString()}
                                </div>
                              </div>
                            ))}
                          </div>
                        </PopoverContent>
                      </Popover>

                      {/* Payers Dropdown */}
                      <Popover>
                        <PopoverTrigger asChild>
                          <Button 
                            variant="ghost" 
                            size="sm"
                            className="px-3 py-2 bg-gray-0 text-gray-60 text-sm rounded-md min-h-[40px] h-auto hover:bg-gray-10 border border-gray-20"
                            onClick={(e) => e.stopPropagation()}
                          >
                            {(() => {
                              const allPayers = new Set();
                              forecast.facilities.forEach(facility => {
                                facility.payers.forEach(payer => allPayers.add(payer.payerId));
                              });
                              return allPayers.size;
                            })()} payers
                            <ChevronDown className="ml-1 h-3 w-3" />
                          </Button>
                        </PopoverTrigger>
                        <PopoverContent className="w-64 p-0" align="start">
                          <div className="max-h-48 overflow-y-auto">
                            <div className="p-2 border-b border-gray-20 bg-gray-0">
                              <div className="text-xs font-medium text-gray-70">
                                Payers ({(() => {
                                  const allPayers = new Set();
                                  forecast.facilities.forEach(facility => {
                                    facility.payers.forEach(payer => allPayers.add(payer.payerId));
                                  });
                                  return allPayers.size;
                                })()})
                              </div>
                            </div>
                            {(() => {
                              const payersMap = new Map();
                              forecast.facilities.forEach(facility => {
                                facility.payers.forEach(payer => {
                                  if (!payersMap.has(payer.payerId)) {
                                    payersMap.set(payer.payerId, {
                                      ...payer,
                                      totalCurrent: 0,
                                      totalForecasted: 0
                                    });
                                  }
                                  const existing = payersMap.get(payer.payerId);
                                  existing.totalCurrent += payer.currentVolume;
                                  existing.totalForecasted += payer.forecastedVolume;
                                });
                              });
                              return Array.from(payersMap.values()).map(payer => (
                                <div 
                                  key={payer.payerId} 
                                  className="px-3 py-2 text-sm text-gray-70 hover:bg-gray-5 border-b border-gray-10 last:border-b-0"
                                >
                                  <div className="font-medium">{payer.payerName}</div>
                                  <div className="text-xs text-gray-50">
                                    Current: {payer.totalCurrent.toLocaleString()} | 
                                    Forecasted: {payer.totalForecasted.toLocaleString()}
                                  </div>
                                </div>
                              ));
                            })()}
                          </div>
                        </PopoverContent>
                      </Popover>
                    </div>
                  </div>
                  <div className="flex flex-col items-end gap-2">
                    <Badge className="bg-blue-0 text-blue-100 border-blue-20" variant="outline">
                      {forecast.timeframe.charAt(0).toUpperCase() + forecast.timeframe.slice(1)}
                    </Badge>
                    <div className="text-right">
                      <div className="text-2xl font-bold text-green-60">
                        +{forecast.forecasted_growth_percentage}%
                      </div>
                      <div className="text-sm text-gray-60">Growth Forecast</div>
                    </div>
                  </div>
                </div>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {/* Volume Projections */}
                  <div className="grid grid-cols-3 gap-4 p-4 bg-gray-0 rounded-lg">
                    <div>
                      <div className="text-sm text-gray-60 mb-1">Current Volume</div>
                      <div className="text-2xl font-bold text-plain-100">
                        {totalCurrentVolume.toLocaleString()}
                      </div>
                      <div className="text-xs text-gray-50">{forecast.currentTimeframe}</div>
                    </div>
                    <div>
                      <div className="text-sm text-gray-60 mb-1">Forecasted Volume</div>
                      <div className="text-2xl font-bold text-blue-60">
                        {totalForecastedVolume.toLocaleString()}
                      </div>
                      <div className="text-xs text-gray-50">{forecast.timeframe}</div>
                    </div>
                    <div>
                      <div className="text-sm text-gray-60 mb-1">Expected Increase</div>
                      <div className="text-2xl font-bold text-green-60">
                        +{volumeIncrease.toLocaleString()}
                      </div>
                      <div className="text-xs text-gray-50">additional patients</div>
                    </div>
                  </div>

                  <div className="flex justify-between items-center pt-2 border-t">
                    <div className="flex items-center gap-4 text-xs text-gray-50">
                      <span>Last analyzed: {forecast.lastAnalyzed}</span>
                      <span className={`font-medium ${getConfidenceColor(forecast.confidence)}`}>
                        Confidence: {forecast.confidence}%
                      </span>
                    </div>
                    <Button size="sm" variant="outline">
                      View Forecast Details
                    </Button>
                  </div>
                </div>
              </CardContent>
            </Card>
          );
        })}
      </div>

      {/* Side Panel for Forecast Detail View */}
      <Sheet open={!!selectedForecast} onOpenChange={(open) => !open && setSelectedForecast(null)}>
        <SheetContent side="right" className="!w-[75vw] !max-w-[75vw] min-w-[75vw] p-0 bg-gray-0 [&>button]:hidden" style={{ width: '75vw', maxWidth: '75vw' }}>
          <div ref={containerRef} className="h-full overflow-y-auto">
            <SheetHeader className="sticky top-0 z-10 bg-white p-6 border-b">
              <SheetTitle className="text-left grid grid-cols-[auto_1fr_auto] md:grid-cols-[auto_2fr_auto] lg:grid-cols-[auto_3fr_auto] items-center w-full gap-4">
                <div className="flex justify-start">
                  <Button 
                    variant="ghost" 
                    size="sm" 
                    onClick={() => setSelectedForecast(null)}
                    className="h-8 w-8 p-0 hover:bg-gray-10"
                  >
                    <ArrowLeft className="h-4 w-4" />
                  </Button>
                </div>
                <div className="text-center whitespace-nowrap overflow-hidden text-ellipsis">
                  {selectedForecast?.serviceLineName} Forecast
                </div>
                <div></div>
              </SheetTitle>
            </SheetHeader>
              <div className="p-6">
                {selectedForecast && (
                  <div className="space-y-6">
                    <div className="text-lg leading-relaxed">
                      {formatPatientVolumeForecast(selectedForecast)}
                    </div>
                    
                    {/* Patient Volume Breakdown Table */}
                    <Card>
                      <CardHeader>
                        <CardTitle className="text-base">Patient Volume Breakdown by Facility & Payer</CardTitle>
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
                                    onClick={() => handleSort('facility')}
                                    className="h-auto p-0 font-semibold hover:bg-transparent"
                                  >
                                    Facility
                                    <ArrowUpDown className="ml-2 h-3 w-3" />
                                  </Button>
                                </TableHead>
                                <TableHead>
                                  <Button 
                                    variant="ghost" 
                                    onClick={() => handleSort('payer')}
                                    className="h-auto p-0 font-semibold hover:bg-transparent"
                                  >
                                    Payer
                                    <ArrowUpDown className="ml-2 h-3 w-3" />
                                  </Button>
                                </TableHead>
                                <TableHead className="text-right">
                                  <Button 
                                    variant="ghost" 
                                    onClick={() => handleSort('current')}
                                    className="h-auto p-0 font-semibold hover:bg-transparent"
                                  >
                                    Current Volume
                                    <ArrowUpDown className="ml-2 h-3 w-3" />
                                  </Button>
                                </TableHead>
                                <TableHead className="text-right">
                                  <Button 
                                    variant="ghost" 
                                    onClick={() => handleSort('forecasted')}
                                    className="h-auto p-0 font-semibold hover:bg-transparent"
                                  >
                                    Forecasted Volume
                                    <ArrowUpDown className="ml-2 h-3 w-3" />
                                  </Button>
                                </TableHead>
                                <TableHead className="text-right">
                                  <Button 
                                    variant="ghost" 
                                    onClick={() => handleSort('change')}
                                    className="h-auto p-0 font-semibold hover:bg-transparent"
                                  >
                                    Change
                                    <ArrowUpDown className="ml-2 h-3 w-3" />
                                  </Button>
                                </TableHead>
                              </TableRow>
                            </TableHeader>
                            <TableBody>
                              {filteredAndSortedData.map((row, index) => (
                                <TableRow key={`${row.facilityId}-${row.payerId}`}>
                                  <TableCell className="font-medium">{row.facilityName}</TableCell>
                                  <TableCell>{row.payerName}</TableCell>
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
                              {filteredAndSortedData.length === 0 && (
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
                    
                    {/* Existing forecast information cards */}
                    <div className="grid grid-cols-2 gap-6">
                      <Card>
                        <CardHeader>
                          <CardTitle className="text-base">Forecast Details</CardTitle>
                        </CardHeader>
                        <CardContent className="space-y-3">
                          <div className="flex justify-between">
                            <span className="text-gray-60">Growth Rate:</span>
                            <span className="font-medium text-green-60">+{selectedForecast.forecasted_growth_percentage}%</span>
                          </div>
                          <div className="flex justify-between">
                            <span className="text-gray-60">Confidence:</span>
                            <span className={`font-medium ${getConfidenceColor(selectedForecast.confidence)}`}>
                              {selectedForecast.confidence}%
                            </span>
                          </div>
                          <div className="flex justify-between">
                            <span className="text-gray-60">Timeframe:</span>
                            <span className="font-medium">{selectedForecast.timeframe}</span>
                          </div>
                        </CardContent>
                      </Card>
                      
                      <Card>
                        <CardHeader>
                          <CardTitle className="text-base">Contributing Factors</CardTitle>
                        </CardHeader>
                        <CardContent className="space-y-2">
                          {selectedForecast.factors.map((factor, index) => (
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
                  </div>
                )}
              </div>
          </div>
        </SheetContent>
      </Sheet>
    </>
  );
};