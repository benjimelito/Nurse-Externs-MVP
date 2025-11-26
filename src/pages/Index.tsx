
import React, { useState } from 'react';
import { DashboardLayout } from '@/components/layout/DashboardLayout';
import { ForecastReportsSection } from '@/components/dashboard/ForecastReportsSection';
import { SuggestedProposalsSection } from '@/components/dashboard/SuggestedProposalsSection';
import { TrendDetailView } from '@/components/dashboard/TrendDetailView';
import { ServiceLineDetailView } from '@/components/dashboard/ServiceLineDetailView';
import { FacilityDetailView } from '@/components/dashboard/FacilityDetailView';
import { PayerDetailView } from '@/components/dashboard/PayerDetailView';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { TrendingUp, Building, Users, CreditCard } from 'lucide-react';

const Index = () => {
  const [activeTab, setActiveTab] = useState('active');
  const [currentView, setCurrentView] = useState<'main' | 'trend' | 'serviceLine' | 'facility' | 'payer'>('main');
  const [selectedTrend, setSelectedTrend] = useState<string | null>(null);
  const [selectedServiceLine, setSelectedServiceLine] = useState<string | null>(null);
  const [selectedFacility, setSelectedFacility] = useState<string | null>(null);
  const [selectedPayer, setSelectedPayer] = useState<string | null>(null);

  const trendData = [
    {
      title: "Service Lines",
      icon: TrendingUp,
      key: "serviceLines",
      items: [
        { name: "Cardiology", change: "+15.2%", trend: "up", value: 15.2 },
        { name: "Orthopedics", change: "+12.8%", trend: "up", value: 12.8 },
        { name: "Emergency Medicine", change: "+8.5%", trend: "up", value: 8.5 }
      ]
    },
    {
      title: "Facilities", 
      icon: Building,
      key: "facilities",
      items: [
        { name: "Memorial Hospital", change: "+13.4%", trend: "up", value: 13.4 },
        { name: "Regional Medical Center", change: "+8.2%", trend: "up", value: 8.2 },
        { name: "City General", change: "+3.4%", trend: "up", value: 3.4 }
      ]
    },
    {
      title: "Payers",
      icon: CreditCard,
      key: "payers", 
      items: [
        { name: "Blue Cross", change: "+18.7%", trend: "up", value: 18.7 },
        { name: "Aetna", change: "+11.2%", trend: "up", value: 11.2 },
        { name: "Medicare", change: "+7.9%", trend: "up", value: 7.9 }
      ]
    }
  ];

  const detailedTrendData = {
    serviceLines: [
      { name: "Cardiology", change: "+15.2%", trend: "up" as const, value: 15.2 },
      { name: "Orthopedics", change: "+12.8%", trend: "up" as const, value: 12.8 },
      { name: "Emergency Medicine", change: "+8.5%", trend: "up" as const, value: 8.5 },
      { name: "Neurology", change: "+7.3%", trend: "up" as const, value: 7.3 },
      { name: "Oncology", change: "+6.1%", trend: "up" as const, value: 6.1 },
      { name: "Gastroenterology", change: "+4.9%", trend: "up" as const, value: 4.9 },
      { name: "Pulmonology", change: "+2.7%", trend: "up" as const, value: 2.7 },
      { name: "Dermatology", change: "-1.2%", trend: "down" as const, value: -1.2 },
      { name: "Psychiatry", change: "-2.5%", trend: "down" as const, value: -2.5 },
      { name: "Rheumatology", change: "-3.8%", trend: "down" as const, value: -3.8 }
    ],
    facilities: [
      { name: "Memorial Hospital", change: "+13.4%", trend: "up" as const, value: 13.4 },
      { name: "Regional Medical Center", change: "+8.2%", trend: "up" as const, value: 8.2 },
      { name: "City General", change: "+3.4%", trend: "up" as const, value: 3.4 },
      { name: "University Hospital", change: "+5.7%", trend: "up" as const, value: 5.7 },
      { name: "Children's Medical Center", change: "+4.1%", trend: "up" as const, value: 4.1 },
      { name: "Specialty Surgery Center", change: "+2.9%", trend: "up" as const, value: 2.9 },
      { name: "Community Health Center", change: "+1.6%", trend: "up" as const, value: 1.6 },
      { name: "Rural Medical Clinic", change: "-0.8%", trend: "down" as const, value: -0.8 },
      { name: "Rehabilitation Center", change: "-2.3%", trend: "down" as const, value: -2.3 },
      { name: "Urgent Care Network", change: "-4.1%", trend: "down" as const, value: -4.1 }
    ],
    payers: [
      { name: "Blue Cross", change: "+18.7%", trend: "up" as const, value: 18.7 },
      { name: "Aetna", change: "+11.2%", trend: "up" as const, value: 11.2 },
      { name: "Medicare", change: "+7.9%", trend: "up" as const, value: 7.9 },
      { name: "Cigna", change: "+6.5%", trend: "up" as const, value: 6.5 },
      { name: "UnitedHealth", change: "+5.3%", trend: "up" as const, value: 5.3 },
      { name: "Humana", change: "+3.8%", trend: "up" as const, value: 3.8 },
      { name: "Medicaid", change: "+2.1%", trend: "up" as const, value: 2.1 },
      { name: "Kaiser Permanente", change: "-1.4%", trend: "down" as const, value: -1.4 },
      { name: "Tricare", change: "-2.7%", trend: "down" as const, value: -2.7 },
      { name: "Self-Pay", change: "-5.2%", trend: "down" as const, value: -5.2 }
    ]
  };

  const handleCardClick = (trendKey: string) => {
    setSelectedTrend(trendKey);
    setCurrentView('trend');
  };

  const handleServiceLineClick = (serviceLineName: string) => {
    setSelectedServiceLine(serviceLineName);
    setCurrentView('serviceLine');
  };

  const handleFacilityClick = (facilityName: string) => {
    setSelectedFacility(facilityName);
    setCurrentView('facility');
  };

  const handlePayerClick = (payerName: string) => {
    setSelectedPayer(payerName);
    setCurrentView('payer');
  };

  const handleBackToMain = () => {
    setCurrentView('main');
    setSelectedTrend(null);
    setSelectedServiceLine(null);
    setSelectedFacility(null);
    setSelectedPayer(null);
  };

  const handleBackToTrend = () => {
    setCurrentView('trend');
    setSelectedServiceLine(null);
    setSelectedFacility(null);
    setSelectedPayer(null);
  };

  const handleBackToServiceLine = () => {
    setCurrentView('serviceLine');
    setSelectedFacility(null);
    setSelectedPayer(null);
  };

  const handleBackToTrendFromDetail = () => {
    setCurrentView('trend');
    setSelectedFacility(null);
    setSelectedPayer(null);
  };

  return (
    <DashboardLayout
      appName="RateStrat AI"
      username="John Doe"
      userAvatar="https://api.builder.io/api/v1/image/assets/TEMP/fb0fb83e9b9fce20ba0d38996db76bdb8cc08920?width=64"
      notificationCount={3}
    >
      {currentView === 'main' && (
        <div className="w-full space-y-6">
          <h1 className="text-4xl lg:text-5xl font-bold text-plain-100">Trends</h1>
          
          {/* Trend Tiles */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {trendData.map((trend, index) => {
              const IconComponent = trend.icon;
              return (
                <Card 
                  key={index} 
                  className="hover:shadow-md transition-shadow cursor-pointer"
                  onClick={() => handleCardClick(trend.key)}
                >
                  <CardHeader className="flex flex-col space-y-1 pb-2">
                    <div className="flex items-center justify-between">
                      <CardTitle className="text-sm font-medium text-gray-60">
                        {trend.title}
                      </CardTitle>
                      <IconComponent className="h-4 w-4 text-gray-60" />
                    </div>
                    <p className="text-xs text-gray-40">Last 6 months</p>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-3 pt-2">
                      {trend.items.map((item, itemIndex) => (
                        <div key={itemIndex} className="flex items-center justify-between">
                          <span className="text-sm font-medium text-plain-100 truncate">
                            {item.name}
                          </span>
                          <span className="text-sm font-semibold text-green-60 flex items-center gap-1">
                            <TrendingUp className="h-3 w-3" />
                            {item.change}
                          </span>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              );
            })}
          </div>
          
          <h2 className="text-4xl lg:text-5xl font-bold text-plain-100 pt-12">Forecasts</h2>
          
          <div className="border-b border-gray-20">
            <nav className="flex space-x-8">
              <button
                onClick={() => setActiveTab('active')}
                className={`py-4 px-1 border-b-2 font-medium text-sm ${
                  activeTab === 'active'
                    ? 'border-blue-60 text-blue-60'
                    : 'border-transparent text-gray-60 hover:text-gray-80 hover:border-gray-30'
                }`}
              >
                Active Forecasts
              </button>
              <button
                onClick={() => setActiveTab('history')}
                className={`py-4 px-1 border-b-2 font-medium text-sm ${
                  activeTab === 'history'
                    ? 'border-blue-60 text-blue-60'
                    : 'border-transparent text-gray-60 hover:text-gray-80 hover:border-gray-30'
                }`}
              >
                Forecast History
              </button>
            </nav>
          </div>

          <div>
            <h3 className="text-lg font-semibold mb-4 text-plain-100">Forecasts</h3>
            <ForecastReportsSection activeTab={activeTab} />
          </div>
          
          <div className="mt-12">
            <h3 className="text-lg font-semibold mb-4 text-plain-100">Suggested Proposals</h3>
            <SuggestedProposalsSection activeTab={activeTab} />
          </div>
        </div>
      )}

      {currentView === 'trend' && selectedTrend && (
        <TrendDetailView
          title={trendData.find(t => t.key === selectedTrend)?.title || ''}
          items={detailedTrendData[selectedTrend as keyof typeof detailedTrendData] || []}
          onBack={handleBackToMain}
          onServiceLineClick={handleServiceLineClick}
          onFacilityClick={handleFacilityClick}
          onPayerClick={handlePayerClick}
        />
      )}

      {currentView === 'serviceLine' && selectedServiceLine && (
        <ServiceLineDetailView
          serviceLineName={selectedServiceLine}
          onBack={handleBackToTrend}
          onFacilityClick={handleFacilityClick}
          onPayerClick={handlePayerClick}
          breadcrumbs={[
            { label: 'Forecasting', onClick: handleBackToMain },
            { label: 'Trending Service Lines', onClick: handleBackToTrend }
          ]}
        />
      )}

      {currentView === 'facility' && selectedFacility && (
        <FacilityDetailView
          facilityName={selectedFacility}
          onBack={selectedServiceLine ? handleBackToServiceLine : handleBackToTrendFromDetail}
          breadcrumbs={selectedServiceLine ? [
            { label: 'Forecasting', onClick: handleBackToMain },
            { label: 'Trending Service Lines', onClick: handleBackToTrend },
            { label: 'Service Line Details', onClick: handleBackToServiceLine }
          ] : [
            { label: 'Trends & Forecasts', onClick: handleBackToMain },
            { label: 'Facilities', onClick: handleBackToTrendFromDetail }
          ]}
        />
      )}

      {currentView === 'payer' && selectedPayer && (
        <PayerDetailView
          payerName={selectedPayer}
          onBack={selectedServiceLine ? handleBackToServiceLine : handleBackToTrendFromDetail}
          breadcrumbs={selectedServiceLine ? [
            { label: 'Forecasting', onClick: handleBackToMain },
            { label: 'Trending Service Lines', onClick: handleBackToTrend },
            { label: 'Service Line Details', onClick: handleBackToServiceLine }
          ] : [
            { label: 'Trends & Forecasts', onClick: handleBackToMain },
            { label: 'Payers', onClick: handleBackToTrendFromDetail }
          ]}
        />
      )}
    </DashboardLayout>
  );
};

export default Index;
