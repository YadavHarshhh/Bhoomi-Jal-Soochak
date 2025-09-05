// DWLR Station Data - Digital Water Level Recorder Network
// Realistic groundwater monitoring data across India

export interface DWLRStation {
  id: string;
  dwlrId: string;
  name: string;
  location: string;
  district: string;
  state: string;
  coordinates: {
    lat: number;
    lng: number;
  };
  // Water level data
  currentLevel: number;
  staticWaterLevel: number;
  depthToWater: number;
  wellDepth: number;
  // Status and thresholds
  status: 'safe' | 'moderate' | 'critical' | 'dry';
  safeThreshold: number;
  criticalThreshold: number;
  // Aquifer information
  aquiferType: 'alluvial' | 'hard_rock' | 'coastal' | 'volcanic';
  aquiferDepth: number;
  // Station metadata
  installationDate: string;
  lastUpdated: string;
  dataFrequency: 'hourly' | '6hourly' | 'daily';
  // Enhanced water quality parameters
  waterQuality: {
    ph: number;
    tds: number; // Total Dissolved Solids (mg/L)
    ec: number; // Electrical Conductivity (μS/cm)
    chloride: number; // mg/L
    fluoride: number; // mg/L
    nitrate: number; // mg/L
    iron: number; // mg/L
    arsenic: number; // mg/L
    hardness: number; // mg/L as CaCO3
    alkalinity: number; // mg/L as CaCO3
    turbidity: number; // NTU
    temperature: number; // °C
    dissolvedOxygen: number; // mg/L
    quality: 'excellent' | 'good' | 'acceptable' | 'poor';
    lastTested: string;
  };
  // Enhanced trend analysis
  trend: 'rising' | 'stable' | 'declining';
  monthlyChange: number; // in meters
  yearlyChange: number; // in meters
  seasonalTrend: {
    preMonsoon: number;
    monsoon: number;
    postMonsoon: number;
    winter: number;
  };
  rechargeStatus: 'active' | 'moderate' | 'poor' | 'none';
  // Station health and maintenance
  stationHealth: {
    batteryLevel: number; // percentage
    signalStrength: number; // percentage
    lastMaintenance: string;
    nextMaintenance: string;
    maintenanceStatus: 'good' | 'warning' | 'critical';
    dataQuality: 'excellent' | 'good' | 'fair' | 'poor';
    connectivityStatus: 'online' | 'offline' | 'intermittent';
  };
  // Environmental factors
  environmentalFactors: {
    rainfall: number; // mm (last 30 days)
    temperature: number; // °C (average)
    humidity: number; // percentage
    evapotranspiration: number; // mm/day
    landUse: 'agricultural' | 'urban' | 'industrial' | 'forest' | 'mixed';
    populationDensity: number; // persons/km²
  };
  // Historical data availability
  dataAvailability: {
    hourly: number; // percentage
    daily: number; // percentage
    monthly: number; // percentage
    yearly: number; // percentage
    totalRecords: number;
    dataGaps: number; // number of gaps
  };
}

export interface WaterLevelReading {
  timestamp: string;
  level: number;
  temperature?: number;
  batteryLevel?: number;
}

export const dwlrStations: DWLRStation[] = [
  {
    id: 'DWLR_001',
    dwlrId: 'RJ-JAI-001',
    name: 'Jaipur DWLR Station',
    location: 'Sanganer Block, Jaipur',
    district: 'Jaipur',
    state: 'Rajasthan',
    coordinates: { lat: 26.8467, lng: 75.8056 },
    currentLevel: 12.45,
    staticWaterLevel: 11.80,
    depthToWater: 24.55,
    wellDepth: 45.0,
    status: 'moderate',
    safeThreshold: 15.0,
    criticalThreshold: 8.0,
    aquiferType: 'alluvial',
    aquiferDepth: 65.0,
    installationDate: '2019-03-15',
    lastUpdated: '2024-01-15T14:30:00Z',
    dataFrequency: 'hourly',
    waterQuality: {
      ph: 7.2,
      tds: 480,
      ec: 750,
      chloride: 85,
      fluoride: 0.8,
      nitrate: 12.5,
      iron: 0.3,
      arsenic: 0.01,
      hardness: 180,
      alkalinity: 120,
      turbidity: 2.1,
      temperature: 24.5,
      dissolvedOxygen: 6.8,
      quality: 'good',
      lastTested: '2024-01-10T10:00:00Z'
    },
    trend: 'declining',
    monthlyChange: -0.15,
    yearlyChange: -1.2,
    seasonalTrend: {
      preMonsoon: 10.2,
      monsoon: 14.8,
      postMonsoon: 12.1,
      winter: 11.5
    },
    rechargeStatus: 'poor',
    stationHealth: {
      batteryLevel: 78,
      signalStrength: 85,
      lastMaintenance: '2023-12-15',
      nextMaintenance: '2024-03-15',
      maintenanceStatus: 'good',
      dataQuality: 'excellent',
      connectivityStatus: 'online'
    },
    environmentalFactors: {
      rainfall: 45.2,
      temperature: 28.5,
      humidity: 65,
      evapotranspiration: 4.2,
      landUse: 'urban',
      populationDensity: 850
    },
    dataAvailability: {
      hourly: 98.5,
      daily: 99.2,
      monthly: 100,
      yearly: 100,
      totalRecords: 43800,
      dataGaps: 12
    }
  },
  {
    id: 'DWLR_002',
    dwlrId: 'GJ-AHM-002',
    name: 'Ahmedabad DWLR Station',
    location: 'Vatva Industrial Area',
    district: 'Ahmedabad',
    state: 'Gujarat',
    coordinates: { lat: 23.0225, lng: 72.5714 },
    currentLevel: 8.20,
    staticWaterLevel: 7.95,
    depthToWater: 31.80,
    wellDepth: 55.0,
    status: 'critical',
    safeThreshold: 12.0,
    criticalThreshold: 6.0,
    aquiferType: 'alluvial',
    aquiferDepth: 80.0,
    installationDate: '2018-11-20',
    lastUpdated: '2024-01-15T14:15:00Z',
    dataFrequency: 'hourly',
    waterQuality: {
      ph: 6.8,
      tds: 1250,
      ec: 1950,
      chloride: 320,
      fluoride: 1.2,
      nitrate: 45.8,
      iron: 0.8,
      arsenic: 0.05,
      hardness: 420,
      alkalinity: 180,
      turbidity: 5.2,
      temperature: 26.8,
      dissolvedOxygen: 4.2,
      quality: 'poor',
      lastTested: '2024-01-08T14:30:00Z'
    },
    trend: 'declining',
    monthlyChange: -0.25,
    yearlyChange: -2.1,
    seasonalTrend: {
      preMonsoon: 6.8,
      monsoon: 11.2,
      postMonsoon: 8.5,
      winter: 7.2
    },
    rechargeStatus: 'none',
    stationHealth: {
      batteryLevel: 45,
      signalStrength: 72,
      lastMaintenance: '2023-10-20',
      nextMaintenance: '2024-01-20',
      maintenanceStatus: 'warning',
      dataQuality: 'fair',
      connectivityStatus: 'intermittent'
    },
    environmentalFactors: {
      rainfall: 12.8,
      temperature: 32.1,
      humidity: 45,
      evapotranspiration: 5.8,
      landUse: 'industrial',
      populationDensity: 1200
    },
    dataAvailability: {
      hourly: 89.2,
      daily: 94.5,
      monthly: 98.8,
      yearly: 99.5,
      totalRecords: 45600,
      dataGaps: 45
    }
  },
  {
    id: 'DWLR_003',
    dwlrId: 'PB-LDH-003',
    name: 'Ludhiana DWLR Station',
    location: 'Khanna Block, Ludhiana',
    district: 'Ludhiana',
    state: 'Punjab',
    coordinates: { lat: 30.9010, lng: 75.8573 },
    currentLevel: 6.75,
    staticWaterLevel: 6.20,
    depthToWater: 18.25,
    wellDepth: 35.0,
    status: 'critical',
    safeThreshold: 10.0,
    criticalThreshold: 5.0,
    aquiferType: 'alluvial',
    aquiferDepth: 45.0,
    installationDate: '2020-01-10',
    lastUpdated: '2024-01-15T14:45:00Z',
    dataFrequency: 'hourly',
    waterQuality: {
      ph: 7.8,
      tds: 680,
      ec: 1100,
      chloride: 145,
      fluoride: 0.6,
      nitrate: 28.5,
      iron: 0.4,
      arsenic: 0.02,
      hardness: 220,
      alkalinity: 150,
      turbidity: 3.2,
      temperature: 22.8,
      dissolvedOxygen: 5.8,
      quality: 'acceptable',
      lastTested: '2024-01-12T09:15:00Z'
    },
    trend: 'declining',
    monthlyChange: -0.08,
    yearlyChange: -0.95,
    seasonalTrend: {
      preMonsoon: 5.2,
      monsoon: 8.8,
      postMonsoon: 6.9,
      winter: 6.1
    },
    rechargeStatus: 'poor',
    stationHealth: {
      batteryLevel: 82,
      signalStrength: 91,
      lastMaintenance: '2023-11-10',
      nextMaintenance: '2024-02-10',
      maintenanceStatus: 'good',
      dataQuality: 'excellent',
      connectivityStatus: 'online'
    },
    environmentalFactors: {
      rainfall: 38.5,
      temperature: 25.2,
      humidity: 58,
      evapotranspiration: 3.8,
      landUse: 'agricultural',
      populationDensity: 650
    },
    dataAvailability: {
      hourly: 96.8,
      daily: 98.5,
      monthly: 99.8,
      yearly: 100,
      totalRecords: 35040,
      dataGaps: 18
    }
  },
  {
    id: 'DWLR_004',
    dwlrId: 'MH-PUN-004',
    name: 'Pune DWLR Station',
    location: 'Khed Taluka, Pune Rural',
    district: 'Pune',
    state: 'Maharashtra',
    coordinates: { lat: 18.5204, lng: 73.8567 },
    currentLevel: 18.90,
    staticWaterLevel: 17.65,
    depthToWater: 16.10,
    wellDepth: 42.0,
    status: 'safe',
    safeThreshold: 15.0,
    criticalThreshold: 8.0,
    aquiferType: 'hard_rock',
    aquiferDepth: 55.0,
    installationDate: '2019-08-25',
    lastUpdated: '2024-01-15T14:20:00Z',
    dataFrequency: 'hourly',
    waterQuality: {
      ph: 7.4,
      tds: 320,
      ec: 520,
      chloride: 55,
      fluoride: 0.3,
      nitrate: 8.2,
      iron: 0.1,
      arsenic: 0.005,
      hardness: 120,
      alkalinity: 85,
      turbidity: 1.2,
      temperature: 23.5,
      dissolvedOxygen: 7.5,
      quality: 'excellent',
      lastTested: '2024-01-14T11:30:00Z'
    },
    trend: 'stable',
    monthlyChange: 0.02,
    yearlyChange: 0.15,
    seasonalTrend: {
      preMonsoon: 16.8,
      monsoon: 22.5,
      postMonsoon: 19.2,
      winter: 18.1
    },
    rechargeStatus: 'active',
    stationHealth: {
      batteryLevel: 95,
      signalStrength: 88,
      lastMaintenance: '2023-12-20',
      nextMaintenance: '2024-03-20',
      maintenanceStatus: 'good',
      dataQuality: 'excellent',
      connectivityStatus: 'online'
    },
    environmentalFactors: {
      rainfall: 68.5,
      temperature: 26.8,
      humidity: 72,
      evapotranspiration: 3.2,
      landUse: 'mixed',
      populationDensity: 420
    },
    dataAvailability: {
      hourly: 99.2,
      daily: 99.8,
      monthly: 100,
      yearly: 100,
      totalRecords: 39480,
      dataGaps: 5
    }
  },
  {
    id: 'DWLR_005',
    dwlrId: 'TN-CHE-005',
    name: 'Chennai DWLR Station',
    location: 'Ambattur Industrial Estate',
    district: 'Chennai',
    state: 'Tamil Nadu',
    coordinates: { lat: 13.0827, lng: 80.2707 },
    currentLevel: 4.25,
    staticWaterLevel: 3.80,
    depthToWater: 8.75,
    wellDepth: 25.0,
    status: 'critical',
    safeThreshold: 8.0,
    criticalThreshold: 3.0,
    aquiferType: 'coastal',
    aquiferDepth: 35.0,
    installationDate: '2021-02-14',
    lastUpdated: '2024-01-15T14:10:00Z',
    dataFrequency: 'hourly',
    waterQuality: {
      ph: 6.5,
      tds: 2200,
      ec: 3500,
      chloride: 890,
      fluoride: 1.8,
      nitrate: 65.2,
      iron: 1.2,
      arsenic: 0.08,
      hardness: 680,
      alkalinity: 220,
      turbidity: 8.5,
      temperature: 29.2,
      dissolvedOxygen: 3.8,
      quality: 'poor',
      lastTested: '2024-01-05T16:45:00Z'
    },
    trend: 'declining',
    monthlyChange: -0.18,
    yearlyChange: -1.8,
    seasonalTrend: {
      preMonsoon: 3.2,
      monsoon: 6.8,
      postMonsoon: 4.8,
      winter: 3.9
    },
    rechargeStatus: 'none',
    stationHealth: {
      batteryLevel: 38,
      signalStrength: 65,
      lastMaintenance: '2023-09-14',
      nextMaintenance: '2024-01-14',
      maintenanceStatus: 'critical',
      dataQuality: 'poor',
      connectivityStatus: 'offline'
    },
    environmentalFactors: {
      rainfall: 8.5,
      temperature: 31.5,
      humidity: 78,
      evapotranspiration: 6.2,
      landUse: 'industrial',
      populationDensity: 1500
    },
    dataAvailability: {
      hourly: 76.8,
      daily: 85.2,
      monthly: 92.5,
      yearly: 96.8,
      totalRecords: 26280,
      dataGaps: 78
    }
  },
  {
    id: 'DWLR_006',
    dwlrId: 'KA-BLR-006',
    name: 'Bangalore DWLR Station',
    location: 'Whitefield Tech Park',
    district: 'Bengaluru Urban',
    state: 'Karnataka',
    coordinates: { lat: 12.9716, lng: 77.5946 },
    currentLevel: 22.30,
    staticWaterLevel: 21.45,
    depthToWater: 28.70,
    wellDepth: 65.0,
    status: 'safe',
    safeThreshold: 18.0,
    criticalThreshold: 12.0,
    aquiferType: 'hard_rock',
    aquiferDepth: 85.0,
    installationDate: '2020-06-30',
    lastUpdated: '2024-01-15T14:25:00Z',
    dataFrequency: 'hourly',
    waterQuality: {
      ph: 7.1,
      tds: 410,
      ec: 680,
      chloride: 78,
      fluoride: 0.4,
      nitrate: 15.8,
      iron: 0.2,
      arsenic: 0.008,
      hardness: 160,
      alkalinity: 95,
      turbidity: 1.8,
      temperature: 25.8,
      dissolvedOxygen: 6.9,
      quality: 'good',
      lastTested: '2024-01-13T13:20:00Z'
    },
    trend: 'rising',
    monthlyChange: 0.12,
    yearlyChange: 0.85,
    seasonalTrend: {
      preMonsoon: 19.8,
      monsoon: 26.5,
      postMonsoon: 23.2,
      winter: 21.5
    },
    rechargeStatus: 'active',
    stationHealth: {
      batteryLevel: 88,
      signalStrength: 92,
      lastMaintenance: '2023-12-30',
      nextMaintenance: '2024-03-30',
      maintenanceStatus: 'good',
      dataQuality: 'excellent',
      connectivityStatus: 'online'
    },
    environmentalFactors: {
      rainfall: 52.8,
      temperature: 27.2,
      humidity: 68,
      evapotranspiration: 4.5,
      landUse: 'urban',
      populationDensity: 950
    },
    dataAvailability: {
      hourly: 97.5,
      daily: 98.8,
      monthly: 99.5,
      yearly: 100,
      totalRecords: 32160,
      dataGaps: 8
    }
  },
  // Additional stations for expanded network - covering all major Indian states
  {
    id: 'DWLR_007',
    dwlrId: 'UP-LKO-007',
    name: 'Lucknow DWLR Station',
    location: 'Gomti Nagar, Lucknow',
    district: 'Lucknow',
    state: 'Uttar Pradesh',
    coordinates: { lat: 26.8467, lng: 80.9462 },
    currentLevel: 15.20,
    staticWaterLevel: 14.85,
    depthToWater: 22.15,
    wellDepth: 50.0,
    status: 'safe',
    safeThreshold: 12.0,
    criticalThreshold: 6.0,
    aquiferType: 'alluvial',
    aquiferDepth: 70.0,
    installationDate: '2020-03-20',
    lastUpdated: '2024-01-15T14:35:00Z',
    dataFrequency: 'hourly',
    waterQuality: {
      ph: 7.6,
      tds: 520,
      ec: 820,
      chloride: 95,
      fluoride: 0.7,
      nitrate: 18.5,
      iron: 0.4,
      arsenic: 0.015,
      hardness: 200,
      alkalinity: 140,
      turbidity: 2.5,
      temperature: 24.2,
      dissolvedOxygen: 6.5,
      quality: 'good',
      lastTested: '2024-01-11T10:45:00Z'
    },
    trend: 'stable',
    monthlyChange: 0.05,
    yearlyChange: 0.25,
    seasonalTrend: {
      preMonsoon: 13.8,
      monsoon: 18.5,
      postMonsoon: 15.8,
      winter: 14.2
    },
    rechargeStatus: 'active',
    stationHealth: {
      batteryLevel: 75,
      signalStrength: 87,
      lastMaintenance: '2023-11-20',
      nextMaintenance: '2024-02-20',
      maintenanceStatus: 'good',
      dataQuality: 'excellent',
      connectivityStatus: 'online'
    },
    environmentalFactors: {
      rainfall: 55.2,
      temperature: 26.5,
      humidity: 62,
      evapotranspiration: 4.0,
      landUse: 'urban',
      populationDensity: 780
    },
    dataAvailability: {
      hourly: 95.8,
      daily: 97.5,
      monthly: 99.2,
      yearly: 99.8,
      totalRecords: 35040,
      dataGaps: 22
    }
  },
  {
    id: 'DWLR_011',
    dwlrId: 'MH-MUM-011',
    name: 'Mumbai DWLR Station',
    location: 'Bandra West, Mumbai',
    district: 'Mumbai Suburban',
    state: 'Maharashtra',
    coordinates: { lat: 19.0596, lng: 72.8295 },
    currentLevel: 8.45,
    staticWaterLevel: 8.10,
    depthToWater: 15.90,
    wellDepth: 35.0,
    status: 'moderate',
    safeThreshold: 10.0,
    criticalThreshold: 5.0,
    aquiferType: 'coastal',
    aquiferDepth: 45.0,
    installationDate: '2019-07-15',
    lastUpdated: '2024-01-15T14:40:00Z',
    dataFrequency: 'hourly',
    waterQuality: {
      ph: 7.1,
      tds: 850,
      ec: 1350,
      chloride: 280,
      fluoride: 0.9,
      nitrate: 25.5,
      iron: 0.6,
      arsenic: 0.03,
      hardness: 320,
      alkalinity: 180,
      turbidity: 4.2,
      temperature: 28.5,
      dissolvedOxygen: 5.2,
      quality: 'acceptable',
      lastTested: '2024-01-10T11:20:00Z'
    },
    trend: 'declining',
    monthlyChange: -0.08,
    yearlyChange: -0.65,
    seasonalTrend: {
      preMonsoon: 7.8,
      monsoon: 12.2,
      postMonsoon: 9.5,
      winter: 8.1
    },
    rechargeStatus: 'poor',
    stationHealth: {
      batteryLevel: 68,
      signalStrength: 79,
      lastMaintenance: '2023-10-15',
      nextMaintenance: '2024-01-15',
      maintenanceStatus: 'warning',
      dataQuality: 'good',
      connectivityStatus: 'online'
    },
    environmentalFactors: {
      rainfall: 68.5,
      temperature: 29.8,
      humidity: 78,
      evapotranspiration: 5.2,
      landUse: 'urban',
      populationDensity: 2100
    },
    dataAvailability: {
      hourly: 92.5,
      daily: 95.8,
      monthly: 98.2,
      yearly: 99.5,
      totalRecords: 37200,
      dataGaps: 35
    }
  },
  {
    id: 'DWLR_012',
    dwlrId: 'WB-KOL-012',
    name: 'Kolkata DWLR Station',
    location: 'Salt Lake City, Kolkata',
    district: 'Kolkata',
    state: 'West Bengal',
    coordinates: { lat: 22.5726, lng: 88.3639 },
    currentLevel: 3.45,
    staticWaterLevel: 2.95,
    depthToWater: 6.55,
    wellDepth: 20.0,
    status: 'critical',
    safeThreshold: 8.0,
    criticalThreshold: 3.0,
    aquiferType: 'coastal',
    aquiferDepth: 30.0,
    installationDate: '2021-05-10',
    lastUpdated: '2024-01-15T14:50:00Z',
    dataFrequency: 'hourly',
    waterQuality: {
      ph: 6.9,
      tds: 1850,
      ec: 2950,
      chloride: 650,
      fluoride: 1.5,
      nitrate: 55.2,
      iron: 1.0,
      arsenic: 0.12,
      hardness: 580,
      alkalinity: 280,
      turbidity: 6.8,
      temperature: 28.5,
      dissolvedOxygen: 4.5,
      quality: 'poor',
      lastTested: '2024-01-07T12:30:00Z'
    },
    trend: 'declining',
    monthlyChange: -0.22,
    yearlyChange: -2.5,
    seasonalTrend: {
      preMonsoon: 2.8,
      monsoon: 5.2,
      postMonsoon: 3.8,
      winter: 3.1
    },
    rechargeStatus: 'none',
    stationHealth: {
      batteryLevel: 42,
      signalStrength: 71,
      lastMaintenance: '2023-08-10',
      nextMaintenance: '2024-02-10',
      maintenanceStatus: 'critical',
      dataQuality: 'fair',
      connectivityStatus: 'intermittent'
    },
    environmentalFactors: {
      rainfall: 15.2,
      temperature: 30.2,
      humidity: 82,
      evapotranspiration: 5.5,
      landUse: 'urban',
      populationDensity: 1800
    },
    dataAvailability: {
      hourly: 84.5,
      daily: 89.8,
      monthly: 94.2,
      yearly: 97.5,
      totalRecords: 26280,
      dataGaps: 52
    }
  },
  {
    id: 'DWLR_013',
    dwlrId: 'TN-CHE-013',
    name: 'Chennai DWLR Station',
    location: 'T. Nagar, Chennai',
    district: 'Chennai',
    state: 'Tamil Nadu',
    coordinates: { lat: 13.0827, lng: 80.2707 },
    currentLevel: 4.25,
    staticWaterLevel: 3.80,
    depthToWater: 8.75,
    wellDepth: 25.0,
    status: 'critical',
    safeThreshold: 8.0,
    criticalThreshold: 3.0,
    aquiferType: 'coastal',
    aquiferDepth: 35.0,
    installationDate: '2021-02-14',
    lastUpdated: '2024-01-15T14:10:00Z',
    dataFrequency: 'hourly',
    waterQuality: {
      ph: 6.5,
      tds: 2200,
      ec: 3500,
      chloride: 890,
      fluoride: 1.8,
      nitrate: 65.2,
      iron: 1.2,
      arsenic: 0.08,
      hardness: 680,
      alkalinity: 220,
      turbidity: 8.5,
      temperature: 29.2,
      dissolvedOxygen: 3.8,
      quality: 'poor',
      lastTested: '2024-01-05T16:45:00Z'
    },
    trend: 'declining',
    monthlyChange: -0.18,
    yearlyChange: -1.8,
    seasonalTrend: {
      preMonsoon: 3.2,
      monsoon: 6.8,
      postMonsoon: 4.8,
      winter: 3.9
    },
    rechargeStatus: 'none',
    stationHealth: {
      batteryLevel: 38,
      signalStrength: 65,
      lastMaintenance: '2023-09-14',
      nextMaintenance: '2024-01-14',
      maintenanceStatus: 'critical',
      dataQuality: 'poor',
      connectivityStatus: 'offline'
    },
    environmentalFactors: {
      rainfall: 8.5,
      temperature: 31.5,
      humidity: 78,
      evapotranspiration: 6.2,
      landUse: 'urban',
      populationDensity: 1500
    },
    dataAvailability: {
      hourly: 76.8,
      daily: 85.2,
      monthly: 92.5,
      yearly: 96.8,
      totalRecords: 26280,
      dataGaps: 78
    }
  },
  {
    id: 'DWLR_014',
    dwlrId: 'DL-DLH-014',
    name: 'Delhi DWLR Station',
    location: 'Karol Bagh, Delhi',
    district: 'Central Delhi',
    state: 'Delhi',
    coordinates: { lat: 28.6139, lng: 77.2090 },
    currentLevel: 7.85,
    staticWaterLevel: 7.40,
    depthToWater: 14.60,
    wellDepth: 30.0,
    status: 'moderate',
    safeThreshold: 10.0,
    criticalThreshold: 5.0,
    aquiferType: 'alluvial',
    aquiferDepth: 50.0,
    installationDate: '2018-12-10',
    lastUpdated: '2024-01-15T14:55:00Z',
    dataFrequency: 'hourly',
    waterQuality: {
      ph: 7.3,
      tds: 1200,
      ec: 1900,
      chloride: 350,
      fluoride: 1.1,
      nitrate: 42.5,
      iron: 0.8,
      arsenic: 0.04,
      hardness: 450,
      alkalinity: 200,
      turbidity: 5.5,
      temperature: 26.8,
      dissolvedOxygen: 4.8,
      quality: 'poor',
      lastTested: '2024-01-09T13:15:00Z'
    },
    trend: 'declining',
    monthlyChange: -0.12,
    yearlyChange: -1.2,
    seasonalTrend: {
      preMonsoon: 6.8,
      monsoon: 11.5,
      postMonsoon: 8.8,
      winter: 7.2
    },
    rechargeStatus: 'poor',
    stationHealth: {
      batteryLevel: 55,
      signalStrength: 73,
      lastMaintenance: '2023-09-10',
      nextMaintenance: '2024-01-10',
      maintenanceStatus: 'warning',
      dataQuality: 'fair',
      connectivityStatus: 'intermittent'
    },
    environmentalFactors: {
      rainfall: 25.8,
      temperature: 27.5,
      humidity: 58,
      evapotranspiration: 4.8,
      landUse: 'urban',
      populationDensity: 1200
    },
    dataAvailability: {
      hourly: 88.5,
      daily: 92.8,
      monthly: 96.2,
      yearly: 98.5,
      totalRecords: 37200,
      dataGaps: 45
    }
  },
  {
    id: 'DWLR_015',
    dwlrId: 'KA-BLR-015',
    name: 'Bangalore DWLR Station',
    location: 'Whitefield, Bangalore',
    district: 'Bengaluru Urban',
    state: 'Karnataka',
    coordinates: { lat: 12.9716, lng: 77.5946 },
    currentLevel: 22.30,
    staticWaterLevel: 21.45,
    depthToWater: 28.70,
    wellDepth: 65.0,
    status: 'safe',
    safeThreshold: 18.0,
    criticalThreshold: 12.0,
    aquiferType: 'hard_rock',
    aquiferDepth: 85.0,
    installationDate: '2020-06-30',
    lastUpdated: '2024-01-15T14:25:00Z',
    dataFrequency: 'hourly',
    waterQuality: {
      ph: 7.1,
      tds: 410,
      ec: 680,
      chloride: 78,
      fluoride: 0.4,
      nitrate: 15.8,
      iron: 0.2,
      arsenic: 0.008,
      hardness: 160,
      alkalinity: 95,
      turbidity: 1.8,
      temperature: 25.8,
      dissolvedOxygen: 6.9,
      quality: 'good',
      lastTested: '2024-01-13T13:20:00Z'
    },
    trend: 'rising',
    monthlyChange: 0.12,
    yearlyChange: 0.85,
    seasonalTrend: {
      preMonsoon: 19.8,
      monsoon: 26.5,
      postMonsoon: 23.2,
      winter: 21.5
    },
    rechargeStatus: 'active',
    stationHealth: {
      batteryLevel: 88,
      signalStrength: 92,
      lastMaintenance: '2023-12-30',
      nextMaintenance: '2024-03-30',
      maintenanceStatus: 'good',
      dataQuality: 'excellent',
      connectivityStatus: 'online'
    },
    environmentalFactors: {
      rainfall: 52.8,
      temperature: 27.2,
      humidity: 68,
      evapotranspiration: 4.5,
      landUse: 'urban',
      populationDensity: 950
    },
    dataAvailability: {
      hourly: 97.5,
      daily: 98.8,
      monthly: 99.5,
      yearly: 100,
      totalRecords: 32160,
      dataGaps: 8
    }
  },
  {
    id: 'DWLR_016',
    dwlrId: 'AP-HYD-016',
    name: 'Hyderabad DWLR Station',
    location: 'Banjara Hills, Hyderabad',
    district: 'Hyderabad',
    state: 'Telangana',
    coordinates: { lat: 17.3850, lng: 78.4867 },
    currentLevel: 16.75,
    staticWaterLevel: 16.20,
    depthToWater: 24.80,
    wellDepth: 55.0,
    status: 'safe',
    safeThreshold: 15.0,
    criticalThreshold: 8.0,
    aquiferType: 'hard_rock',
    aquiferDepth: 75.0,
    installationDate: '2019-09-25',
    lastUpdated: '2024-01-15T15:00:00Z',
    dataFrequency: 'hourly',
    waterQuality: {
      ph: 7.4,
      tds: 580,
      ec: 950,
      chloride: 110,
      fluoride: 0.8,
      nitrate: 22.5,
      iron: 0.3,
      arsenic: 0.02,
      hardness: 240,
      alkalinity: 160,
      turbidity: 2.8,
      temperature: 27.5,
      dissolvedOxygen: 6.2,
      quality: 'acceptable',
      lastTested: '2024-01-12T14:30:00Z'
    },
    trend: 'stable',
    monthlyChange: 0.03,
    yearlyChange: 0.15,
    seasonalTrend: {
      preMonsoon: 15.2,
      monsoon: 20.8,
      postMonsoon: 17.5,
      winter: 16.1
    },
    rechargeStatus: 'moderate',
    stationHealth: {
      batteryLevel: 82,
      signalStrength: 89,
      lastMaintenance: '2023-11-25',
      nextMaintenance: '2024-02-25',
      maintenanceStatus: 'good',
      dataQuality: 'excellent',
      connectivityStatus: 'online'
    },
    environmentalFactors: {
      rainfall: 42.5,
      temperature: 28.8,
      humidity: 65,
      evapotranspiration: 5.0,
      landUse: 'urban',
      populationDensity: 850
    },
    dataAvailability: {
      hourly: 96.2,
      daily: 98.5,
      monthly: 99.8,
      yearly: 100,
      totalRecords: 39480,
      dataGaps: 15
    }
  },
  {
    id: 'DWLR_017',
    dwlrId: 'OR-BBS-017',
    name: 'Bhubaneswar DWLR Station',
    location: 'Patia, Bhubaneswar',
    district: 'Khordha',
    state: 'Odisha',
    coordinates: { lat: 20.2961, lng: 85.8245 },
    currentLevel: 11.25,
    staticWaterLevel: 10.80,
    depthToWater: 19.75,
    wellDepth: 45.0,
    status: 'safe',
    safeThreshold: 10.0,
    criticalThreshold: 5.0,
    aquiferType: 'alluvial',
    aquiferDepth: 65.0,
    installationDate: '2020-09-25',
    lastUpdated: '2024-01-15T14:55:00Z',
    dataFrequency: 'hourly',
    waterQuality: {
      ph: 7.5,
      tds: 450,
      ec: 720,
      chloride: 75,
      fluoride: 0.6,
      nitrate: 14.2,
      iron: 0.25,
      arsenic: 0.008,
      hardness: 170,
      alkalinity: 125,
      turbidity: 2.2,
      temperature: 26.8,
      dissolvedOxygen: 6.2,
      quality: 'good',
      lastTested: '2024-01-12T15:10:00Z'
    },
    trend: 'rising',
    monthlyChange: 0.08,
    yearlyChange: 0.45,
    seasonalTrend: {
      preMonsoon: 9.8,
      monsoon: 15.2,
      postMonsoon: 12.5,
      winter: 10.8
    },
    rechargeStatus: 'active',
    stationHealth: {
      batteryLevel: 85,
      signalStrength: 89,
      lastMaintenance: '2023-12-25',
      nextMaintenance: '2024-03-25',
      maintenanceStatus: 'good',
      dataQuality: 'excellent',
      connectivityStatus: 'online'
    },
    environmentalFactors: {
      rainfall: 68.5,
      temperature: 28.2,
      humidity: 75,
      evapotranspiration: 4.2,
      landUse: 'urban',
      populationDensity: 480
    },
    dataAvailability: {
      hourly: 97.2,
      daily: 98.8,
      monthly: 99.5,
      yearly: 99.9,
      totalRecords: 29280,
      dataGaps: 12
    }
  },
  {
    id: 'DWLR_018',
    dwlrId: 'HR-GUR-018',
    name: 'Gurugram DWLR Station',
    location: 'Sector 29, Gurugram',
    district: 'Gurugram',
    state: 'Haryana',
    coordinates: { lat: 28.4595, lng: 77.0266 },
    currentLevel: 9.65,
    staticWaterLevel: 9.20,
    depthToWater: 17.80,
    wellDepth: 40.0,
    status: 'moderate',
    safeThreshold: 12.0,
    criticalThreshold: 6.0,
    aquiferType: 'alluvial',
    aquiferDepth: 60.0,
    installationDate: '2019-05-20',
    lastUpdated: '2024-01-15T15:05:00Z',
    dataFrequency: 'hourly',
    waterQuality: {
      ph: 7.2,
      tds: 680,
      ec: 1100,
      chloride: 145,
      fluoride: 0.9,
      nitrate: 28.5,
      iron: 0.5,
      arsenic: 0.025,
      hardness: 280,
      alkalinity: 165,
      turbidity: 3.5,
      temperature: 25.5,
      dissolvedOxygen: 5.8,
      quality: 'acceptable',
      lastTested: '2024-01-11T12:45:00Z'
    },
    trend: 'declining',
    monthlyChange: -0.10,
    yearlyChange: -0.95,
    seasonalTrend: {
      preMonsoon: 8.5,
      monsoon: 13.2,
      postMonsoon: 10.8,
      winter: 9.1
    },
    rechargeStatus: 'moderate',
    stationHealth: {
      batteryLevel: 72,
      signalStrength: 84,
      lastMaintenance: '2023-10-20',
      nextMaintenance: '2024-01-20',
      maintenanceStatus: 'good',
      dataQuality: 'good',
      connectivityStatus: 'online'
    },
    environmentalFactors: {
      rainfall: 35.2,
      temperature: 26.8,
      humidity: 60,
      evapotranspiration: 4.5,
      landUse: 'urban',
      populationDensity: 1100
    },
    dataAvailability: {
      hourly: 94.5,
      daily: 96.8,
      monthly: 98.5,
      yearly: 99.2,
      totalRecords: 37200,
      dataGaps: 28
    }
  },
  {
    id: 'DWLR_019',
    dwlrId: 'JK-SGR-019',
    name: 'Srinagar DWLR Station',
    location: 'Dal Lake Area, Srinagar',
    district: 'Srinagar',
    state: 'Jammu and Kashmir',
    coordinates: { lat: 34.0837, lng: 74.7973 },
    currentLevel: 25.80,
    staticWaterLevel: 25.25,
    depthToWater: 32.75,
    wellDepth: 70.0,
    status: 'safe',
    safeThreshold: 20.0,
    criticalThreshold: 15.0,
    aquiferType: 'alluvial',
    aquiferDepth: 90.0,
    installationDate: '2020-08-15',
    lastUpdated: '2024-01-15T15:10:00Z',
    dataFrequency: 'hourly',
    waterQuality: {
      ph: 7.8,
      tds: 280,
      ec: 450,
      chloride: 45,
      fluoride: 0.2,
      nitrate: 8.5,
      iron: 0.1,
      arsenic: 0.005,
      hardness: 120,
      alkalinity: 85,
      turbidity: 1.5,
      temperature: 18.5,
      dissolvedOxygen: 8.2,
      quality: 'excellent',
      lastTested: '2024-01-14T10:30:00Z'
    },
    trend: 'stable',
    monthlyChange: 0.02,
    yearlyChange: 0.12,
    seasonalTrend: {
      preMonsoon: 24.5,
      monsoon: 29.8,
      postMonsoon: 26.5,
      winter: 25.2
    },
    rechargeStatus: 'active',
    stationHealth: {
      batteryLevel: 90,
      signalStrength: 95,
      lastMaintenance: '2023-12-15',
      nextMaintenance: '2024-03-15',
      maintenanceStatus: 'good',
      dataQuality: 'excellent',
      connectivityStatus: 'online'
    },
    environmentalFactors: {
      rainfall: 85.5,
      temperature: 22.8,
      humidity: 55,
      evapotranspiration: 3.2,
      landUse: 'mixed',
      populationDensity: 320
    },
    dataAvailability: {
      hourly: 98.5,
      daily: 99.2,
      monthly: 99.8,
      yearly: 100,
      totalRecords: 32160,
      dataGaps: 6
    }
  },
  {
    id: 'DWLR_020',
    dwlrId: 'AS-GHY-020',
    name: 'Guwahati DWLR Station',
    location: 'Pan Bazaar, Guwahati',
    district: 'Kamrup Metropolitan',
    state: 'Assam',
    coordinates: { lat: 26.1445, lng: 91.7362 },
    currentLevel: 14.35,
    staticWaterLevel: 13.90,
    depthToWater: 21.10,
    wellDepth: 48.0,
    status: 'safe',
    safeThreshold: 12.0,
    criticalThreshold: 6.0,
    aquiferType: 'alluvial',
    aquiferDepth: 68.0,
    installationDate: '2020-11-10',
    lastUpdated: '2024-01-15T15:15:00Z',
    dataFrequency: 'hourly',
    waterQuality: {
      ph: 7.3,
      tds: 380,
      ec: 620,
      chloride: 65,
      fluoride: 0.3,
      nitrate: 12.5,
      iron: 0.2,
      arsenic: 0.01,
      hardness: 150,
      alkalinity: 110,
      turbidity: 2.1,
      temperature: 24.8,
      dissolvedOxygen: 6.8,
      quality: 'good',
      lastTested: '2024-01-13T11:45:00Z'
    },
    trend: 'stable',
    monthlyChange: 0.04,
    yearlyChange: 0.28,
    seasonalTrend: {
      preMonsoon: 12.8,
      monsoon: 17.5,
      postMonsoon: 15.2,
      winter: 13.8
    },
    rechargeStatus: 'active',
    stationHealth: {
      batteryLevel: 78,
      signalStrength: 86,
      lastMaintenance: '2023-11-10',
      nextMaintenance: '2024-02-10',
      maintenanceStatus: 'good',
      dataQuality: 'excellent',
      connectivityStatus: 'online'
    },
    environmentalFactors: {
      rainfall: 178.5,
      temperature: 25.2,
      humidity: 72,
      evapotranspiration: 3.8,
      landUse: 'urban',
      populationDensity: 580
    },
    dataAvailability: {
      hourly: 96.8,
      daily: 98.2,
      monthly: 99.5,
      yearly: 99.8,
      totalRecords: 29280,
      dataGaps: 18
    }
  },
  {
    id: 'DWLR_008',
    dwlrId: 'MP-BHO-008',
    name: 'Bhopal DWLR Station',
    location: 'Kolar Road, Bhopal',
    district: 'Bhopal',
    state: 'Madhya Pradesh',
    coordinates: { lat: 23.2599, lng: 77.4126 },
    currentLevel: 9.85,
    staticWaterLevel: 9.20,
    depthToWater: 18.15,
    wellDepth: 40.0,
    status: 'moderate',
    safeThreshold: 12.0,
    criticalThreshold: 6.0,
    aquiferType: 'hard_rock',
    aquiferDepth: 60.0,
    installationDate: '2019-11-15',
    lastUpdated: '2024-01-15T14:40:00Z',
    dataFrequency: 'hourly',
    waterQuality: {
      ph: 7.3,
      tds: 380,
      ec: 620,
      chloride: 65,
      fluoride: 0.5,
      nitrate: 12.8,
      iron: 0.3,
      arsenic: 0.012,
      hardness: 150,
      alkalinity: 110,
      turbidity: 1.8,
      temperature: 25.8,
      dissolvedOxygen: 6.8,
      quality: 'good',
      lastTested: '2024-01-09T14:20:00Z'
    },
    trend: 'declining',
    monthlyChange: -0.12,
    yearlyChange: -0.85,
    seasonalTrend: {
      preMonsoon: 8.2,
      monsoon: 13.5,
      postMonsoon: 10.8,
      winter: 9.1
    },
    rechargeStatus: 'moderate',
    stationHealth: {
      batteryLevel: 68,
      signalStrength: 79,
      lastMaintenance: '2023-10-15',
      nextMaintenance: '2024-01-15',
      maintenanceStatus: 'warning',
      dataQuality: 'good',
      connectivityStatus: 'online'
    },
    environmentalFactors: {
      rainfall: 42.8,
      temperature: 27.8,
      humidity: 58,
      evapotranspiration: 4.8,
      landUse: 'mixed',
      populationDensity: 520
    },
    dataAvailability: {
      hourly: 92.5,
      daily: 95.8,
      monthly: 98.2,
      yearly: 99.5,
      totalRecords: 37200,
      dataGaps: 35
    }
  },
  {
    id: 'DWLR_009',
    dwlrId: 'WB-KOL-009',
    name: 'Kolkata DWLR Station',
    location: 'Salt Lake City, Kolkata',
    district: 'Kolkata',
    state: 'West Bengal',
    coordinates: { lat: 22.5726, lng: 88.3639 },
    currentLevel: 3.45,
    staticWaterLevel: 2.95,
    depthToWater: 6.55,
    wellDepth: 20.0,
    status: 'critical',
    safeThreshold: 8.0,
    criticalThreshold: 3.0,
    aquiferType: 'coastal',
    aquiferDepth: 30.0,
    installationDate: '2021-05-10',
    lastUpdated: '2024-01-15T14:50:00Z',
    dataFrequency: 'hourly',
    waterQuality: {
      ph: 6.9,
      tds: 1850,
      ec: 2950,
      chloride: 650,
      fluoride: 1.5,
      nitrate: 55.2,
      iron: 1.0,
      arsenic: 0.12,
      hardness: 580,
      alkalinity: 280,
      turbidity: 6.8,
      temperature: 28.5,
      dissolvedOxygen: 4.5,
      quality: 'poor',
      lastTested: '2024-01-07T12:30:00Z'
    },
    trend: 'declining',
    monthlyChange: -0.22,
    yearlyChange: -2.5,
    seasonalTrend: {
      preMonsoon: 2.8,
      monsoon: 5.2,
      postMonsoon: 3.8,
      winter: 3.1
    },
    rechargeStatus: 'none',
    stationHealth: {
      batteryLevel: 42,
      signalStrength: 71,
      lastMaintenance: '2023-08-10',
      nextMaintenance: '2024-02-10',
      maintenanceStatus: 'critical',
      dataQuality: 'fair',
      connectivityStatus: 'intermittent'
    },
    environmentalFactors: {
      rainfall: 15.2,
      temperature: 30.2,
      humidity: 82,
      evapotranspiration: 5.5,
      landUse: 'urban',
      populationDensity: 1800
    },
    dataAvailability: {
      hourly: 84.5,
      daily: 89.8,
      monthly: 94.2,
      yearly: 97.5,
      totalRecords: 26280,
      dataGaps: 52
    }
  },
  {
    id: 'DWLR_010',
    dwlrId: 'OR-BBS-010',
    name: 'Bhubaneswar DWLR Station',
    location: 'Patia, Bhubaneswar',
    district: 'Khordha',
    state: 'Odisha',
    coordinates: { lat: 20.2961, lng: 85.8245 },
    currentLevel: 11.25,
    staticWaterLevel: 10.80,
    depthToWater: 19.75,
    wellDepth: 45.0,
    status: 'safe',
    safeThreshold: 10.0,
    criticalThreshold: 5.0,
    aquiferType: 'alluvial',
    aquiferDepth: 65.0,
    installationDate: '2020-09-25',
    lastUpdated: '2024-01-15T14:55:00Z',
    dataFrequency: 'hourly',
    waterQuality: {
      ph: 7.5,
      tds: 450,
      ec: 720,
      chloride: 75,
      fluoride: 0.6,
      nitrate: 14.2,
      iron: 0.25,
      arsenic: 0.008,
      hardness: 170,
      alkalinity: 125,
      turbidity: 2.2,
      temperature: 26.8,
      dissolvedOxygen: 6.2,
      quality: 'good',
      lastTested: '2024-01-12T15:10:00Z'
    },
    trend: 'rising',
    monthlyChange: 0.08,
    yearlyChange: 0.45,
    seasonalTrend: {
      preMonsoon: 9.8,
      monsoon: 15.2,
      postMonsoon: 12.5,
      winter: 10.8
    },
    rechargeStatus: 'active',
    stationHealth: {
      batteryLevel: 85,
      signalStrength: 89,
      lastMaintenance: '2023-12-25',
      nextMaintenance: '2024-03-25',
      maintenanceStatus: 'good',
      dataQuality: 'excellent',
      connectivityStatus: 'online'
    },
    environmentalFactors: {
      rainfall: 68.5,
      temperature: 28.2,
      humidity: 75,
      evapotranspiration: 4.2,
      landUse: 'mixed',
      populationDensity: 480
    },
    dataAvailability: {
      hourly: 97.2,
      daily: 98.8,
      monthly: 99.5,
      yearly: 99.9,
      totalRecords: 29280,
      dataGaps: 12
    }
  }
];

// Generate realistic hourly data for the last 24 hours
export const generateHourlyData = (station: DWLRStation): WaterLevelReading[] => {
  const data: WaterLevelReading[] = [];
  const now = new Date();
  const baseLevel = station.currentLevel;
  const trend = station.trend === 'rising' ? 0.02 : station.trend === 'declining' ? -0.02 : 0;
  
  for (let i = 23; i >= 0; i--) {
    const timestamp = new Date(now.getTime() - i * 60 * 60 * 1000);
    const seasonalVariation = Math.sin((timestamp.getHours() / 24) * Math.PI * 2) * 0.05;
    const randomVariation = (Math.random() - 0.5) * 0.1;
    const trendEffect = trend * (23 - i) / 24;
    
    data.push({
      timestamp: timestamp.toISOString(),
      level: Number((baseLevel + seasonalVariation + randomVariation + trendEffect).toFixed(2)),
      temperature: 18 + Math.sin((timestamp.getHours() / 24) * Math.PI * 2) * 8 + Math.random() * 2,
      batteryLevel: 85 + Math.random() * 10
    });
  }
  
  return data;
};

// Generate weekly data
export const generateWeeklyData = (station: DWLRStation): WaterLevelReading[] => {
  const data: WaterLevelReading[] = [];
  const now = new Date();
  const baseLevel = station.currentLevel;
  const trend = station.trend === 'rising' ? 0.01 : station.trend === 'declining' ? -0.01 : 0;
  
  for (let i = 6; i >= 0; i--) {
    const timestamp = new Date(now.getTime() - i * 24 * 60 * 60 * 1000);
    const randomVariation = (Math.random() - 0.5) * 0.2;
    const trendEffect = trend * (6 - i);
    
    data.push({
      timestamp: timestamp.toISOString(),
      level: Number((baseLevel + randomVariation + trendEffect).toFixed(2)),
      temperature: 22 + Math.random() * 4,
      batteryLevel: 80 + Math.random() * 15
    });
  }
  
  return data;
};

// Enhanced network statistics
export const getNetworkStatistics = () => {
  const total = dwlrStations.length;
  const online = dwlrStations.filter(s => s.stationHealth.connectivityStatus === 'online').length;
  const safe = dwlrStations.filter(s => s.status === 'safe').length;
  const moderate = dwlrStations.filter(s => s.status === 'moderate').length;
  const critical = dwlrStations.filter(s => s.status === 'critical').length;
  const dry = dwlrStations.filter(s => s.status === 'dry').length;
  const avgLevel = dwlrStations.reduce((sum, s) => sum + s.currentLevel, 0) / total;
  const declining = dwlrStations.filter(s => s.trend === 'declining').length;
  const poorRecharge = dwlrStations.filter(s => s.rechargeStatus === 'poor' || s.rechargeStatus === 'none').length;
  
  // Enhanced statistics
  const avgDataQuality = dwlrStations.reduce((sum, s) => {
    const qualityScore = s.stationHealth.dataQuality === 'excellent' ? 4 : 
                        s.stationHealth.dataQuality === 'good' ? 3 :
                        s.stationHealth.dataQuality === 'fair' ? 2 : 1;
    return sum + qualityScore;
  }, 0) / total;
  
  const avgBatteryLevel = dwlrStations.reduce((sum, s) => sum + s.stationHealth.batteryLevel, 0) / total;
  const maintenanceDue = dwlrStations.filter(s => {
    const nextMaintenance = new Date(s.stationHealth.nextMaintenance);
    const today = new Date();
    return nextMaintenance <= today;
  }).length;
  
  const excellentQuality = dwlrStations.filter(s => s.waterQuality.quality === 'excellent').length;
  const poorQuality = dwlrStations.filter(s => s.waterQuality.quality === 'poor').length;
  
  return {
    total,
    online,
    safe,
    moderate, 
    critical,
    dry,
    avgLevel: Number(avgLevel.toFixed(2)),
    declining,
    poorRecharge,
    states: [...new Set(dwlrStations.map(s => s.state))].length,
    districts: [...new Set(dwlrStations.map(s => s.district))].length,
    avgDataQuality: Number(avgDataQuality.toFixed(2)),
    avgBatteryLevel: Number(avgBatteryLevel.toFixed(1)),
    maintenanceDue,
    excellentQuality,
    poorQuality,
    networkHealth: online / total * 100
  };
};

// Network analysis functions
export const getNetworkHealth = () => {
  const stats = getNetworkStatistics();
  const healthScore = (
    (stats.online / stats.total) * 0.3 +
    (stats.safe / stats.total) * 0.25 +
    (stats.avgDataQuality / 4) * 0.2 +
    (stats.avgBatteryLevel / 100) * 0.15 +
    (1 - stats.maintenanceDue / stats.total) * 0.1
  ) * 100;
  
  return {
    score: Number(healthScore.toFixed(1)),
    status: healthScore >= 80 ? 'excellent' : 
            healthScore >= 60 ? 'good' : 
            healthScore >= 40 ? 'fair' : 'poor',
    recommendations: generateRecommendations(stats)
  };
};

export const generateRecommendations = (stats: any) => {
  const recommendations = [];
  
  if (stats.maintenanceDue > 0) {
    recommendations.push(`${stats.maintenanceDue} stations require immediate maintenance`);
  }
  
  if (stats.avgBatteryLevel < 50) {
    recommendations.push('Low battery levels detected across network');
  }
  
  if (stats.poorRecharge > stats.total * 0.3) {
    recommendations.push('Poor recharge conditions in multiple regions');
  }
  
  if (stats.critical > stats.total * 0.2) {
    recommendations.push('High number of critical water level stations');
  }
  
  if (stats.poorQuality > stats.total * 0.15) {
    recommendations.push('Water quality issues in several stations');
  }
  
  return recommendations;
};

// Regional analysis
export const getRegionalAnalysis = () => {
  const regions = dwlrStations.reduce((acc, station) => {
    const state = station.state;
    if (!acc[state]) {
      acc[state] = {
        state,
        stations: [],
        avgLevel: 0,
        statusCounts: { safe: 0, moderate: 0, critical: 0, dry: 0 },
        avgQuality: 0,
        avgBattery: 0
      };
    }
    acc[state].stations.push(station);
    return acc;
  }, {} as any);
  
  Object.keys(regions).forEach(state => {
    const region = regions[state];
    region.avgLevel = region.stations.reduce((sum: number, s: DWLRStation) => sum + s.currentLevel, 0) / region.stations.length;
    region.avgBattery = region.stations.reduce((sum: number, s: DWLRStation) => sum + s.stationHealth.batteryLevel, 0) / region.stations.length;
    
    region.stations.forEach((station: DWLRStation) => {
      region.statusCounts[station.status]++;
    });
    
    const qualityScore = region.stations.reduce((sum: number, s: DWLRStation) => {
      const score = s.waterQuality.quality === 'excellent' ? 4 : 
                   s.waterQuality.quality === 'good' ? 3 :
                   s.waterQuality.quality === 'acceptable' ? 2 : 1;
      return sum + score;
    }, 0);
    region.avgQuality = qualityScore / region.stations.length;
  });
  
  return regions;
};

// Alert system
export const getNetworkAlerts = () => {
  const alerts = [];
  
  dwlrStations.forEach(station => {
    // Critical water level alerts
    if (station.status === 'critical' || station.status === 'dry') {
      alerts.push({
        type: 'critical',
        station: station.name,
        message: `Critical water level: ${station.currentLevel}m (threshold: ${station.criticalThreshold}m)`,
        priority: 'high',
        timestamp: station.lastUpdated
      });
    }
    
    // Maintenance alerts
    const nextMaintenance = new Date(station.stationHealth.nextMaintenance);
    const today = new Date();
    const daysUntilMaintenance = Math.ceil((nextMaintenance.getTime() - today.getTime()) / (1000 * 60 * 60 * 24));
    
    if (daysUntilMaintenance <= 7) {
      alerts.push({
        type: 'maintenance',
        station: station.name,
        message: `Maintenance due in ${daysUntilMaintenance} days`,
        priority: daysUntilMaintenance <= 3 ? 'high' : 'medium',
        timestamp: station.lastUpdated
      });
    }
    
    // Battery alerts
    if (station.stationHealth.batteryLevel < 30) {
      alerts.push({
        type: 'battery',
        station: station.name,
        message: `Low battery: ${station.stationHealth.batteryLevel}%`,
        priority: 'high',
        timestamp: station.lastUpdated
      });
    }
    
    // Connectivity alerts
    if (station.stationHealth.connectivityStatus === 'offline') {
      alerts.push({
        type: 'connectivity',
        station: station.name,
        message: 'Station offline - no data transmission',
        priority: 'high',
        timestamp: station.lastUpdated
      });
    }
    
    // Water quality alerts
    if (station.waterQuality.quality === 'poor') {
      alerts.push({
        type: 'quality',
        station: station.name,
        message: 'Poor water quality detected',
        priority: 'medium',
        timestamp: station.waterQuality.lastTested
      });
    }
  });
  
  return alerts.sort((a, b) => {
    const priorityOrder = { high: 3, medium: 2, low: 1 };
    return priorityOrder[b.priority as keyof typeof priorityOrder] - priorityOrder[a.priority as keyof typeof priorityOrder];
  });
};