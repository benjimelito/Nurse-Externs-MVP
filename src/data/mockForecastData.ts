import type { PatientVolumeForecast } from './forecastTypes';

export const mockPatientVolumeForecasts: PatientVolumeForecast[] = [
  {
    id: 'forecast-001',
    serviceLineName: 'Cardiology',
    forecasted_growth_percentage: 15.2,
    facilities: [
      {
        facilityId: 'FAC001',
        facilityName: 'Memorial Hospital',
        currentVolume: 1250,
        forecastedVolume: 1440,
        payers: [
          { payerId: 'PAY001', payerName: 'Blue Cross Blue Shield', currentVolume: 450, forecastedVolume: 518 },
          { payerId: 'PAY002', payerName: 'Medicare', currentVolume: 380, forecastedVolume: 437 },
          { payerId: 'PAY003', payerName: 'Aetna', currentVolume: 290, forecastedVolume: 334 },
          { payerId: 'PAY004', payerName: 'UnitedHealthcare', currentVolume: 130, forecastedVolume: 151 }
        ]
      },
      {
        facilityId: 'FAC003',
        facilityName: 'City Medical Center',
        currentVolume: 890,
        forecastedVolume: 1025,
        payers: [
          { payerId: 'PAY001', payerName: 'Blue Cross Blue Shield', currentVolume: 320, forecastedVolume: 369 },
          { payerId: 'PAY002', payerName: 'Medicare', currentVolume: 270, forecastedVolume: 311 },
          { payerId: 'PAY003', payerName: 'Aetna', currentVolume: 210, forecastedVolume: 242 },
          { payerId: 'PAY004', payerName: 'UnitedHealthcare', currentVolume: 90, forecastedVolume: 103 }
        ]
      },
      {
        facilityId: 'FAC007',
        facilityName: 'Regional Heart Institute',
        currentVolume: 2100,
        forecastedVolume: 2419,
        payers: [
          { payerId: 'PAY001', payerName: 'Blue Cross Blue Shield', currentVolume: 750, forecastedVolume: 864 },
          { payerId: 'PAY002', payerName: 'Medicare', currentVolume: 630, forecastedVolume: 726 },
          { payerId: 'PAY003', payerName: 'Aetna', currentVolume: 490, forecastedVolume: 565 },
          { payerId: 'PAY004', payerName: 'UnitedHealthcare', currentVolume: 230, forecastedVolume: 264 }
        ]
      }
    ],
    timeframe: 'next 6 months',
    currentTimeframe: 'last 6 months',
    confidence: 87,
    lastAnalyzed: 'Dec 15, 2023',
    trendData: [
      { month: 'Jan', volume: 4240 },
      { month: 'Feb', volume: 4180 },
      { month: 'Mar', volume: 4320 },
      { month: 'Apr', volume: 4410 },
      { month: 'May', volume: 4590 },
      { month: 'Jun', volume: 4884 }
    ],
    factors: [
      {
        factor: 'Aging Population',
        impact: 'positive',
        description: 'Growing elderly population in service area driving increased cardiac care needs'
      },
      {
        factor: 'New Cardiac Surgeon',
        impact: 'positive',
        description: 'Recent addition of renowned cardiac surgeon expected to attract more complex cases'
      },
      {
        factor: 'Seasonal Patterns',
        impact: 'neutral',
        description: 'Historical data shows consistent seasonal uptick in Q1-Q2'
      }
    ]
  },
  {
    id: 'forecast-002',
    serviceLineName: 'Orthopedics',
    forecasted_growth_percentage: 23.8,
    facilities: [
      {
        facilityId: 'FAC002',
        facilityName: 'Regional Medical Center',
        currentVolume: 1850,
        forecastedVolume: 2290,
        payers: [
          { payerId: 'PAY001', payerName: 'Blue Cross Blue Shield', currentVolume: 665, forecastedVolume: 823 },
          { payerId: 'PAY002', payerName: 'Medicare', currentVolume: 555, forecastedVolume: 687 },
          { payerId: 'PAY003', payerName: 'Aetna', currentVolume: 407, forecastedVolume: 504 },
          { payerId: 'PAY004', payerName: 'UnitedHealthcare', currentVolume: 223, forecastedVolume: 276 }
        ]
      },
      {
        facilityId: 'FAC005',
        facilityName: 'Sports Medicine Center',
        currentVolume: 1200,
        forecastedVolume: 1486,
        payers: [
          { payerId: 'PAY001', payerName: 'Blue Cross Blue Shield', currentVolume: 432, forecastedVolume: 535 },
          { payerId: 'PAY002', payerName: 'Medicare', currentVolume: 360, forecastedVolume: 446 },
          { payerId: 'PAY003', payerName: 'Aetna', currentVolume: 264, forecastedVolume: 327 },
          { payerId: 'PAY004', payerName: 'UnitedHealthcare', currentVolume: 144, forecastedVolume: 178 }
        ]
      }
    ],
    timeframe: 'next 12 months',
    currentTimeframe: 'last 12 months',
    confidence: 92,
    lastAnalyzed: 'Dec 18, 2023',
    trendData: [
      { month: 'Jan', volume: 3050 },
      { month: 'Feb', volume: 3120 },
      { month: 'Mar', volume: 3280 },
      { month: 'Apr', volume: 3450 },
      { month: 'May', volume: 3610 },
      { month: 'Jun', volume: 3776 }
    ],
    factors: [
      {
        factor: 'New Orthopedic Wing',
        impact: 'positive',
        description: 'Expanded orthopedic facilities will accommodate increased patient volume'
      },
      {
        factor: 'Sports Partnership',
        impact: 'positive',
        description: 'Partnership with local sports teams driving referrals for sports medicine'
      }
    ]
  },
  {
    id: 'forecast-003',
    serviceLineName: 'Emergency Medicine',
    forecasted_growth_percentage: 8.5,
    facilities: [
      {
        facilityId: 'FAC001',
        facilityName: 'Memorial Hospital',
        currentVolume: 2400,
        forecastedVolume: 2604,
        payers: [
          { payerId: 'PAY001', payerName: 'Blue Cross Blue Shield', currentVolume: 864, forecastedVolume: 937 },
          { payerId: 'PAY002', payerName: 'Medicare', currentVolume: 720, forecastedVolume: 781 },
          { payerId: 'PAY003', payerName: 'Aetna', currentVolume: 528, forecastedVolume: 573 },
          { payerId: 'PAY004', payerName: 'UnitedHealthcare', currentVolume: 288, forecastedVolume: 313 }
        ]
      },
      {
        facilityId: 'FAC004',
        facilityName: 'Downtown Emergency Center',
        currentVolume: 1800,
        forecastedVolume: 1953,
        payers: [
          { payerId: 'PAY001', payerName: 'Blue Cross Blue Shield', currentVolume: 648, forecastedVolume: 703 },
          { payerId: 'PAY002', payerName: 'Medicare', currentVolume: 540, forecastedVolume: 586 },
          { payerId: 'PAY003', payerName: 'Aetna', currentVolume: 396, forecastedVolume: 430 },
          { payerId: 'PAY004', payerName: 'UnitedHealthcare', currentVolume: 216, forecastedVolume: 234 }
        ]
      },
      {
        facilityId: 'FAC006',
        facilityName: 'Suburban Medical Center',
        currentVolume: 1600,
        forecastedVolume: 1736,
        payers: [
          { payerId: 'PAY001', payerName: 'Blue Cross Blue Shield', currentVolume: 576, forecastedVolume: 625 },
          { payerId: 'PAY002', payerName: 'Medicare', currentVolume: 480, forecastedVolume: 521 },
          { payerId: 'PAY003', payerName: 'Aetna', currentVolume: 352, forecastedVolume: 382 },
          { payerId: 'PAY004', payerName: 'UnitedHealthcare', currentVolume: 192, forecastedVolume: 208 }
        ]
      }
    ],
    timeframe: 'next 6 months',
    currentTimeframe: 'last 6 months',
    confidence: 78,
    lastAnalyzed: 'Dec 20, 2023',
    trendData: [
      { month: 'Jan', volume: 5800 },
      { month: 'Feb', volume: 5750 },
      { month: 'Mar', volume: 5920 },
      { month: 'Apr', volume: 6050 },
      { month: 'May', volume: 6180 },
      { month: 'Jun', volume: 6293 }
    ],
    factors: [
      {
        factor: 'Population Growth',
        impact: 'positive',
        description: 'Steady population growth in service area increasing demand'
      },
      {
        factor: 'Flu Season',
        impact: 'neutral',
        description: 'Seasonal variations expected based on historical patterns'
      }
    ]
  },
  {
    id: 'forecast-004',
    serviceLineName: 'Oncology',
    forecasted_growth_percentage: 12.3,
    facilities: [
      {
        facilityId: 'FAC008',
        facilityName: 'Cancer Treatment Center',
        currentVolume: 950,
        forecastedVolume: 1067,
        payers: [
          { payerId: 'PAY001', payerName: 'Blue Cross Blue Shield', currentVolume: 342, forecastedVolume: 384 },
          { payerId: 'PAY002', payerName: 'Medicare', currentVolume: 285, forecastedVolume: 320 },
          { payerId: 'PAY003', payerName: 'Aetna', currentVolume: 209, forecastedVolume: 235 },
          { payerId: 'PAY004', payerName: 'UnitedHealthcare', currentVolume: 114, forecastedVolume: 128 }
        ]
      },
      {
        facilityId: 'FAC001',
        facilityName: 'Memorial Hospital',
        currentVolume: 650,
        forecastedVolume: 730,
        payers: [
          { payerId: 'PAY001', payerName: 'Blue Cross Blue Shield', currentVolume: 234, forecastedVolume: 263 },
          { payerId: 'PAY002', payerName: 'Medicare', currentVolume: 195, forecastedVolume: 219 },
          { payerId: 'PAY003', payerName: 'Aetna', currentVolume: 143, forecastedVolume: 161 },
          { payerId: 'PAY004', payerName: 'UnitedHealthcare', currentVolume: 78, forecastedVolume: 87 }
        ]
      }
    ],
    timeframe: 'next 9 months',
    currentTimeframe: 'last 9 months',
    confidence: 85,
    lastAnalyzed: 'Dec 17, 2023',
    trendData: [
      { month: 'Jan', volume: 1600 },
      { month: 'Feb', volume: 1620 },
      { month: 'Mar', volume: 1680 },
      { month: 'Apr', volume: 1720 },
      { month: 'May', volume: 1750 },
      { month: 'Jun', volume: 1797 }
    ],
    factors: [
      {
        factor: 'Early Detection Programs',
        impact: 'positive',
        description: 'Improved screening programs leading to earlier diagnosis and treatment'
      },
      {
        factor: 'New Treatment Protocols',
        impact: 'positive',
        description: 'Advanced treatment options attracting patients from wider geographic area'
      }
    ]
  },
  {
    id: 'forecast-005',
    serviceLineName: 'Maternal & Child Health',
    forecasted_growth_percentage: 6.8,
    facilities: [
      {
        facilityId: 'FAC009',
        facilityName: "Women's Health Center",
        currentVolume: 1100,
        forecastedVolume: 1175,
        payers: [
          { payerId: 'PAY001', payerName: 'Blue Cross Blue Shield', currentVolume: 396, forecastedVolume: 423 },
          { payerId: 'PAY002', payerName: 'Medicare', currentVolume: 330, forecastedVolume: 353 },
          { payerId: 'PAY003', payerName: 'Aetna', currentVolume: 242, forecastedVolume: 259 },
          { payerId: 'PAY004', payerName: 'UnitedHealthcare', currentVolume: 132, forecastedVolume: 140 }
        ]
      },
      {
        facilityId: 'FAC002',
        facilityName: 'Regional Medical Center',
        currentVolume: 800,
        forecastedVolume: 854,
        payers: [
          { payerId: 'PAY001', payerName: 'Blue Cross Blue Shield', currentVolume: 288, forecastedVolume: 307 },
          { payerId: 'PAY002', payerName: 'Medicare', currentVolume: 240, forecastedVolume: 256 },
          { payerId: 'PAY003', payerName: 'Aetna', currentVolume: 176, forecastedVolume: 188 },
          { payerId: 'PAY004', payerName: 'UnitedHealthcare', currentVolume: 96, forecastedVolume: 103 }
        ]
      }
    ],
    timeframe: 'next 12 months',
    currentTimeframe: 'last 12 months',
    confidence: 82,
    lastAnalyzed: 'Dec 19, 2023',
    trendData: [
      { month: 'Jan', volume: 1900 },
      { month: 'Feb', volume: 1880 },
      { month: 'Mar', volume: 1920 },
      { month: 'Apr', volume: 1960 },
      { month: 'May', volume: 1985 },
      { month: 'Jun', volume: 2029 }
    ],
    factors: [
      {
        factor: 'Birth Rate Trends',
        impact: 'neutral',
        description: 'Regional birth rates showing modest but steady growth'
      },
      {
        factor: 'NICU Expansion',
        impact: 'positive',
        description: 'Enhanced NICU capabilities attracting high-risk pregnancies from wider area'
      }
    ]
  }
];