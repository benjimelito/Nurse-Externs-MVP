import React from 'react';

export interface BreadcrumbItem {
  label: string;
  onClick?: () => void;
}

export interface DetailViewNavigationProps {
  onBack?: () => void;
  breadcrumbs?: BreadcrumbItem[];
  showBackButton?: boolean;
}

// Example usage patterns for different entry points:

// From Trends Dashboard:
// <ServiceLineDetailView
//   serviceLineName="Cardiology"
//   onBack={() => navigateToTrends()}
//   onFacilityClick={(name) => navigateToFacility(name)}
//   onPayerClick={(name) => navigateToPayer(name)}
//   breadcrumbs={[
//     { label: 'Dashboard', onClick: () => navigateToMain() },
//     { label: 'Trends', onClick: () => navigateToTrends() }
//   ]}
// />

// From Reports Section:
// <ServiceLineDetailView
//   serviceLineName="Orthopedics"
//   onBack={() => navigateToReports()}
//   breadcrumbs={[
//     { label: 'Reports', onClick: () => navigateToReports() },
//     { label: 'Service Line Analysis' }
//   ]}
// />

// From Search Results:
// <FacilityDetailView
//   facilityName="Memorial Hospital"
//   onBack={() => navigateToSearchResults()}
//   breadcrumbs={[
//     { label: 'Search Results', onClick: () => navigateToSearchResults() }
//   ]}
// />

// Standalone (no navigation):
// <PayerDetailView
//   payerName="Blue Cross Blue Shield"
//   showBackButton={false}
//   breadcrumbs={[]}
// />

export const DetailViewExamples = () => {
  return (
    <div className="space-y-4 p-4 bg-gray-50 rounded-lg">
      <h3 className="text-lg font-semibold">Usage Examples</h3>
      <div className="text-sm space-y-2">
        <p><strong>From Trends:</strong> Full breadcrumb navigation with facility/payer click handlers</p>
        <p><strong>From Reports:</strong> Custom breadcrumbs with limited navigation</p>
        <p><strong>From Search:</strong> Simple back navigation to search results</p>
        <p><strong>Standalone:</strong> No navigation, just content display</p>
      </div>
    </div>
  );
};