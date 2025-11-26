import React, { useState } from 'react';
import { Sheet, SheetContent, SheetHeader, SheetTitle } from '@/components/ui/sheet';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { ArrowLeft, Building, CreditCard, Users, DollarSign } from 'lucide-react';

interface FacilityPerformance {
  name: string;
  revenue: number;
  percentageOfFacilityTotal: number;
  totalPatients: number;
}

interface PayerData {
  name: string;
  totalRevenue: number;
  percentageOfAllPayers: number;
  patientCount: number;
}

interface ServiceLineDetailPanelProps {
  isOpen: boolean;
  onClose: () => void;
  onBack: () => void;
  serviceLineName: string;
}

export const ServiceLineDetailPanel = ({ 
  isOpen, 
  onClose, 
  onBack, 
  serviceLineName 
}: ServiceLineDetailPanelProps) => {
  const [activeSection, setActiveSection] = useState<'facilities' | 'payers'>('facilities');

  // Mock data for service line details
  const mockFacilities: FacilityPerformance[] = [
    {
      name: "Memorial Hospital",
      revenue: 2450000,
      percentageOfFacilityTotal: 18.5,
      totalPatients: 1240
    },
    {
      name: "Regional Medical Center", 
      revenue: 1890000,
      percentageOfFacilityTotal: 22.1,
      totalPatients: 980
    },
    {
      name: "City General",
      revenue: 1560000,
      percentageOfFacilityTotal: 15.8,
      totalPatients: 850
    },
    {
      name: "University Hospital",
      revenue: 3200000,
      percentageOfFacilityTotal: 25.4,
      totalPatients: 1560
    },
    {
      name: "Children's Medical Center",
      revenue: 1120000,
      percentageOfFacilityTotal: 12.3,
      totalPatients: 720
    }
  ];

  const mockPayers: PayerData[] = [
    {
      name: "Blue Cross",
      totalRevenue: 3850000,
      percentageOfAllPayers: 35.2,
      patientCount: 1890
    },
    {
      name: "Medicare",
      totalRevenue: 2940000,
      percentageOfAllPayers: 26.8,
      patientCount: 1560
    },
    {
      name: "Aetna",
      totalRevenue: 1680000,
      percentageOfAllPayers: 15.3,
      patientCount: 840
    },
    {
      name: "UnitedHealth",
      totalRevenue: 1420000,
      percentageOfAllPayers: 13.0,
      patientCount: 720
    },
    {
      name: "Cigna",
      totalRevenue: 1080000,
      percentageOfAllPayers: 9.7,
      patientCount: 540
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

  return (
    <Sheet open={isOpen} onOpenChange={onClose}>
      <SheetContent side="right" className="w-full sm:w-[75vw] overflow-y-auto max-h-screen">
        <SheetHeader>
          <div className="flex items-center gap-3">
            <Button variant="ghost" size="sm" onClick={onBack}>
              <ArrowLeft className="h-4 w-4" />
            </Button>
            <SheetTitle className="text-xl font-bold text-plain-100">
              {serviceLineName} Details
            </SheetTitle>
          </div>
        </SheetHeader>
        
        <div className="mt-6 space-y-6">
          {/* Section Tabs */}
          <div className="flex space-x-1 bg-gray-10 p-1 rounded-lg">
            <Button
              variant={activeSection === 'facilities' ? 'default' : 'ghost'}
              size="sm"
              onClick={() => setActiveSection('facilities')}
              className="flex-1"
            >
              <Building className="h-4 w-4 mr-2" />
              Facilities
            </Button>
            <Button
              variant={activeSection === 'payers' ? 'default' : 'ghost'}
              size="sm"
              onClick={() => setActiveSection('payers')}
              className="flex-1"
            >
              <CreditCard className="h-4 w-4 mr-2" />
              Payers
            </Button>
          </div>

          {/* Facilities Section */}
          {activeSection === 'facilities' && (
            <div className="space-y-4">
              <h3 className="text-lg font-semibold text-plain-100">Facility Performance</h3>
              {mockFacilities.map((facility, index) => (
                <Card key={index} className="hover:shadow-sm transition-shadow">
                  <CardHeader className="pb-3">
                    <CardTitle className="text-base font-medium text-plain-100">
                      {facility.name}
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="pt-0">
                    <div className="grid grid-cols-3 gap-4">
                      <div className="text-center">
                        <div className="flex items-center justify-center mb-1">
                          <DollarSign className="h-4 w-4 text-green-60 mr-1" />
                          <span className="text-xs text-gray-60">Revenue</span>
                        </div>
                        <div className="text-lg font-semibold text-plain-100">
                          {formatCurrency(facility.revenue)}
                        </div>
                        <div className="text-xs text-gray-60">
                          {facility.percentageOfFacilityTotal}% of facility total
                        </div>
                      </div>
                      <div className="text-center">
                        <div className="flex items-center justify-center mb-1">
                          <Users className="h-4 w-4 text-blue-60 mr-1" />
                          <span className="text-xs text-gray-60">Patients</span>
                        </div>
                        <div className="text-lg font-semibold text-plain-100">
                          {formatNumber(facility.totalPatients)}
                        </div>
                        <div className="text-xs text-gray-60">
                          Total patients seen
                        </div>
                      </div>
                      <div className="text-center">
                        <div className="flex items-center justify-center mb-1">
                          <Building className="h-4 w-4 text-purple-60 mr-1" />
                          <span className="text-xs text-gray-60">Avg per Patient</span>
                        </div>
                        <div className="text-lg font-semibold text-plain-100">
                          {formatCurrency(facility.revenue / facility.totalPatients)}
                        </div>
                        <div className="text-xs text-gray-60">
                          Revenue per patient
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          )}

          {/* Payers Section */}
          {activeSection === 'payers' && (
            <div className="space-y-4">
              <h3 className="text-lg font-semibold text-plain-100">Payer Analysis</h3>
              {mockPayers.map((payer, index) => (
                <Card key={index} className="hover:shadow-sm transition-shadow">
                  <CardHeader className="pb-3">
                    <CardTitle className="text-base font-medium text-plain-100">
                      {payer.name}
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="pt-0">
                    <div className="grid grid-cols-3 gap-4">
                      <div className="text-center">
                        <div className="flex items-center justify-center mb-1">
                          <DollarSign className="h-4 w-4 text-green-60 mr-1" />
                          <span className="text-xs text-gray-60">Total Revenue</span>
                        </div>
                        <div className="text-lg font-semibold text-plain-100">
                          {formatCurrency(payer.totalRevenue)}
                        </div>
                        <div className="text-xs text-gray-60">
                          {payer.percentageOfAllPayers}% of all payers
                        </div>
                      </div>
                      <div className="text-center">
                        <div className="flex items-center justify-center mb-1">
                          <Users className="h-4 w-4 text-blue-60 mr-1" />
                          <span className="text-xs text-gray-60">Claims</span>
                        </div>
                        <div className="text-lg font-semibold text-plain-100">
                          {formatNumber(payer.patientCount)}
                        </div>
                        <div className="text-xs text-gray-60">
                          Patient claims processed
                        </div>
                      </div>
                      <div className="text-center">
                        <div className="flex items-center justify-center mb-1">
                          <CreditCard className="h-4 w-4 text-purple-60 mr-1" />
                          <span className="text-xs text-gray-60">Avg per Claim</span>
                        </div>
                        <div className="text-lg font-semibold text-plain-100">
                          {formatCurrency(payer.totalRevenue / payer.patientCount)}
                        </div>
                        <div className="text-xs text-gray-60">
                          Revenue per claim
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          )}
        </div>
      </SheetContent>
    </Sheet>
  );
};