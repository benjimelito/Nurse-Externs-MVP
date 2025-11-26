import { OptimizationRecommendation } from './optimizationTypes';

export const mockOptimizationRecommendations: OptimizationRecommendation[] = [
  {
    id: "OPT001",
    title: "Multi-Facility Cardiovascular Network Optimization",
    description: "Optimize cardiovascular service rates across 3 major facilities with BlueCross and Aetna contracts expiring in Q2",
    priority: 'high',
    facilitiesCount: 3,
    serviceLinesCount: 2,
    payersCount: 2,
    projectedSavings: 2400000,
    currentRevenue: 24500000,
    optimizedRevenue: 26900000,
    confidence: 87,
    paybackPeriod: 6,
    riskLevel: 'medium',
    lastAnalyzed: "2024-01-15",
    trendData: [
      { month: "2024-01", savings: 150000 },
      { month: "2024-04", savings: 280000 },
      { month: "2024-07", savings: 420000 },
      { month: "2024-10", savings: 580000 },
      { month: "2025-01", savings: 720000 }
    ],
    facilitiesInvolved: [
      {
        facilityId: "MH001",
        facilityName: "Memorial Hospital",
        currentVolume: 1200,
        projectedVolume: 1350,
        savings: 980000
      },
      {
        facilityId: "RMC001", 
        facilityName: "Regional Medical Center",
        currentVolume: 2100,
        projectedVolume: 2250,
        savings: 890000
      },
      {
        facilityId: "CG001",
        facilityName: "City General",
        currentVolume: 650,
        projectedVolume: 720,
        savings: 530000
      }
    ],
    serviceLines: [
      {
        serviceLineId: "CV001",
        serviceLineName: "Interventional Cardiology",
        currentRate: 15500,
        optimizedRate: 17200,
        volumeImpact: 850,
        savings: 1445000
      },
      {
        serviceLineId: "CV002",
        serviceLineName: "Cardiac Surgery",
        currentRate: 42000,
        optimizedRate: 45500,
        volumeImpact: 280,
        savings: 980000
      }
    ],
    payers: [
      {
        payerId: "BC001",
        payerName: "BlueCross BlueShield",
        currentContractValue: 14200000,
        optimizedContractValue: 15600000,
        renegotiationDate: "2024-06-30",
        leverage: 'high'
      },
      {
        payerId: "AET001",
        payerName: "Aetna",
        currentContractValue: 10300000,
        optimizedContractValue: 11300000,
        renegotiationDate: "2024-08-15",
        leverage: 'medium'
      }
    ],
    marketConditions: {
      competitorRates: 16800,
      marketGrowth: 12.5,
      seasonalFactors: [
        { month: "Q1", factor: 0.95 },
        { month: "Q2", factor: 1.02 },
        { month: "Q3", factor: 1.08 },
        { month: "Q4", factor: 1.15 }
      ]
    }
  },
  {
    id: "OPT002",
    title: "Emergency Department Rate Standardization",
    description: "Standardize ED rates across 4 facilities with Medicare Advantage and UnitedHealth contracts",
    priority: 'high',
    facilitiesCount: 4,
    serviceLinesCount: 1,
    payersCount: 3,
    projectedSavings: 1850000,
    currentRevenue: 18200000,
    optimizedRevenue: 20050000,
    confidence: 92,
    paybackPeriod: 4,
    riskLevel: 'low',
    lastAnalyzed: "2024-01-14",
    trendData: [
      { month: "2024-01", savings: 120000 },
      { month: "2024-04", savings: 240000 },
      { month: "2024-07", savings: 380000 },
      { month: "2024-10", savings: 520000 },
      { month: "2025-01", savings: 680000 }
    ],
    facilitiesInvolved: [
      {
        facilityId: "MH001",
        facilityName: "Memorial Hospital",
        currentVolume: 2800,
        projectedVolume: 2950,
        savings: 520000
      },
      {
        facilityId: "RMC001",
        facilityName: "Regional Medical Center", 
        currentVolume: 4200,
        projectedVolume: 4350,
        savings: 680000
      },
      {
        facilityId: "CG001",
        facilityName: "City General",
        currentVolume: 1500,
        projectedVolume: 1580,
        savings: 380000
      },
      {
        facilityId: "CTC001",
        facilityName: "Cancer Treatment Center",
        currentVolume: 850,
        projectedVolume: 920,
        savings: 270000
      }
    ],
    serviceLines: [
      {
        serviceLineId: "ED001",
        serviceLineName: "Emergency Department",
        currentRate: 2800,
        optimizedRate: 3200,
        volumeImpact: 9350,
        savings: 1850000
      }
    ],
    payers: [
      {
        payerId: "MA001",
        payerName: "Medicare Advantage",
        currentContractValue: 8200000,
        optimizedContractValue: 9100000,
        renegotiationDate: "2024-09-30",
        leverage: 'high'
      },
      {
        payerId: "UH001",
        payerName: "UnitedHealth",
        currentContractValue: 6800000,
        optimizedContractValue: 7500000,
        renegotiationDate: "2024-11-15",
        leverage: 'high'
      },
      {
        payerId: "HUM001",
        payerName: "Humana",
        currentContractValue: 3200000,
        optimizedContractValue: 3450000,
        renegotiationDate: "2025-01-31",
        leverage: 'medium'
      }
    ],
    marketConditions: {
      competitorRates: 3100,
      marketGrowth: 8.2,
      seasonalFactors: [
        { month: "Q1", factor: 1.15 },
        { month: "Q2", factor: 0.98 },
        { month: "Q3", factor: 0.92 },
        { month: "Q4", factor: 1.18 }
      ]
    }
  },
  {
    id: "OPT003",
    title: "Orthopedic Surgery Rate Enhancement",
    description: "Leverage high-demand orthopedic services across 2 facilities with Cigna and Blue Cross contracts",
    priority: 'medium',
    facilitiesCount: 2,
    serviceLinesCount: 3,
    payersCount: 2,
    projectedSavings: 1200000,
    currentRevenue: 12800000,
    optimizedRevenue: 14000000,
    confidence: 78,
    paybackPeriod: 8,
    riskLevel: 'medium',
    lastAnalyzed: "2024-01-13",
    trendData: [
      { month: "2024-01", savings: 80000 },
      { month: "2024-04", savings: 160000 },
      { month: "2024-07", savings: 280000 },
      { month: "2024-10", savings: 420000 },
      { month: "2025-01", savings: 580000 }
    ],
    facilitiesInvolved: [
      {
        facilityId: "MH001",
        facilityName: "Memorial Hospital",
        currentVolume: 420,
        projectedVolume: 480,
        savings: 680000
      },
      {
        facilityId: "RMC001",
        facilityName: "Regional Medical Center",
        currentVolume: 320,
        projectedVolume: 350,
        savings: 520000
      }
    ],
    serviceLines: [
      {
        serviceLineId: "OR001",
        serviceLineName: "Joint Replacement",
        currentRate: 28000,
        optimizedRate: 31500,
        volumeImpact: 180,
        savings: 630000
      },
      {
        serviceLineId: "OR002", 
        serviceLineName: "Spine Surgery",
        currentRate: 35000,
        optimizedRate: 38200,
        volumeImpact: 120,
        savings: 384000
      },
      {
        serviceLineId: "OR003",
        serviceLineName: "Sports Medicine",
        currentRate: 8500,
        optimizedRate: 9200,
        volumeImpact: 280,
        savings: 196000
      }
    ],
    payers: [
      {
        payerId: "CIG001",
        payerName: "Cigna",
        currentContractValue: 7200000,
        optimizedContractValue: 7900000,
        renegotiationDate: "2024-12-31",
        leverage: 'medium'
      },
      {
        payerId: "BC001",
        payerName: "BlueCross BlueShield", 
        currentContractValue: 5600000,
        optimizedContractValue: 6100000,
        renegotiationDate: "2025-03-15",
        leverage: 'low'
      }
    ],
    marketConditions: {
      competitorRates: 30500,
      marketGrowth: 15.2,
      seasonalFactors: [
        { month: "Q1", factor: 1.12 },
        { month: "Q2", factor: 1.08 },
        { month: "Q3", factor: 0.88 },
        { month: "Q4", factor: 0.95 }
      ]
    }
  },
  {
    id: "OPT004",
    title: "Oncology Services Portfolio Optimization",
    description: "Optimize specialized cancer treatment rates with consolidated payer strategy",
    priority: 'medium',
    facilitiesCount: 2,
    serviceLinesCount: 2,
    payersCount: 4,
    projectedSavings: 950000,
    currentRevenue: 8900000,
    optimizedRevenue: 9850000,
    confidence: 73,
    paybackPeriod: 10,
    riskLevel: 'high',
    lastAnalyzed: "2024-01-12",
    trendData: [
      { month: "2024-01", savings: 60000 },
      { month: "2024-04", savings: 140000 },
      { month: "2024-07", savings: 240000 },
      { month: "2024-10", savings: 380000 },
      { month: "2025-01", savings: 520000 }
    ],
    facilitiesInvolved: [
      {
        facilityId: "CTC001",
        facilityName: "Cancer Treatment Center",
        currentVolume: 280,
        projectedVolume: 320,
        savings: 650000
      },
      {
        facilityId: "MH001",
        facilityName: "Memorial Hospital",
        currentVolume: 150,
        projectedVolume: 180,
        savings: 300000
      }
    ],
    serviceLines: [
      {
        serviceLineId: "ONC001",
        serviceLineName: "Medical Oncology",
        currentRate: 12500,
        optimizedRate: 14200,
        volumeImpact: 320,
        savings: 544000
      },
      {
        serviceLineId: "ONC002",
        serviceLineName: "Radiation Oncology",
        currentRate: 18000,
        optimizedRate: 19800,
        volumeImpact: 180,
        savings: 324000
      }
    ],
    payers: [
      {
        payerId: "BC001",
        payerName: "BlueCross BlueShield",
        currentContractValue: 3200000,
        optimizedContractValue: 3550000,
        renegotiationDate: "2024-10-31",
        leverage: 'high'
      },
      {
        payerId: "MA001",
        payerName: "Medicare Advantage",
        currentContractValue: 2800000,
        optimizedContractValue: 3100000,
        renegotiationDate: "2024-12-15",
        leverage: 'medium'
      },
      {
        payerId: "UH001",
        payerName: "UnitedHealth",
        currentContractValue: 1900000,
        optimizedContractValue: 2100000,
        renegotiationDate: "2025-02-28",
        leverage: 'low'
      },
      {
        payerId: "AET001",
        payerName: "Aetna",
        currentContractValue: 1000000,
        optimizedContractValue: 1100000,
        renegotiationDate: "2025-06-30",
        leverage: 'low'
      }
    ],
    marketConditions: {
      competitorRates: 13800,
      marketGrowth: 6.8,
      seasonalFactors: [
        { month: "Q1", factor: 1.02 },
        { month: "Q2", factor: 0.98 },
        { month: "Q3", factor: 1.01 },
        { month: "Q4", factor: 1.05 }
      ]
    }
  }
];

// Historical optimization recommendations (completed)
export const mockHistoricalOptimizations: OptimizationRecommendation[] = [
  {
    id: "OPT_H001",
    title: "Surgical Services Rate Adjustment",
    description: "Completed optimization of general surgery rates across network",
    priority: 'high',
    facilitiesCount: 3,
    serviceLinesCount: 2,
    payersCount: 2,
    projectedSavings: 1800000,
    currentRevenue: 15200000,
    optimizedRevenue: 17000000,
    confidence: 95,
    paybackPeriod: 6,
    riskLevel: 'low',
    lastAnalyzed: "2023-12-15",
    trendData: [],
    facilitiesInvolved: [],
    serviceLines: [],
    payers: [],
    marketConditions: {
      competitorRates: 0,
      marketGrowth: 0,
      seasonalFactors: []
    }
  },
  {
    id: "OPT_H002",
    title: "Imaging Services Portfolio Restructure",
    description: "Successfully renegotiated radiology contracts with improved margins",
    priority: 'medium',
    facilitiesCount: 4,
    serviceLinesCount: 3,
    payersCount: 3,
    projectedSavings: 1200000,
    currentRevenue: 12400000,
    optimizedRevenue: 13600000,
    confidence: 88,
    paybackPeriod: 8,
    riskLevel: 'medium',
    lastAnalyzed: "2023-11-30",
    trendData: [],
    facilitiesInvolved: [],
    serviceLines: [],
    payers: [],
    marketConditions: {
      competitorRates: 0,
      marketGrowth: 0,
      seasonalFactors: []
    }
  }
];