import { Zone, SystemKpis, ResponseActionCard, MitigationStrategy, ApprovalLogEntry } from '../types/heatwave';

export const INITIAL_KPIS: SystemKpis = {
  hotspots: 14,
  hotspotsDelta: '+18% vs 24h baseline',
  maxTemp: 47.8,
  maxTempUnit: '°C',
  maxTempLocation: 'Downtown Commercial Core (Z-01)',
  exposedPopulation: 284500,
  criticalZones: 4,
  gridStatus: 'CRITICAL',
  activeAlertLevel: 'LEVEL 4 - SEVERE HEATWAVE EMERGENCY',
  lastUpdated: '10:15:00 UTC (LIVE SYNC)'
};

export const MOCK_ZONES: Zone[] = [
  {
    id: 'z-01',
    name: 'Downtown Commercial Core',
    code: 'Z-01',
    lat: 33.4484,
    lng: -112.0740,
    polygon: [
      [33.4560, -112.0820],
      [33.4560, -112.0660],
      [33.4400, -112.0660],
      [33.4400, -112.0820]
    ],
    temperature: 47.8,
    airTemperature: 43.2,
    feelsLike: 51.4,
    heatSeverity: 'Critical',
    heatSeverityScore: 96,
    heatDanger: 'Extreme Danger',
    heatDangerIndex: 94,
    elderlyPercentage: 22.4,
    acAccess: 78.5,
    coolingCenterDistance: 1.2,
    coolingCenterWalkTime: 14,
    serviceLoad: {
      gridStress: 94,
      emsLoad: 88,
      waterDemand: 82
    },
    populationAtRisk: 42100,
    hourlyForecast: [
      { time: '08:00', temp: 36.2, heatIndex: 39.1, gridLoad: 68 },
      { time: '10:00', temp: 40.5, heatIndex: 44.2, gridLoad: 79 },
      { time: '12:00', temp: 44.8, heatIndex: 48.6, gridLoad: 89 },
      { time: '14:00', temp: 47.8, heatIndex: 51.4, gridLoad: 94 },
      { time: '16:00', temp: 46.5, heatIndex: 50.1, gridLoad: 92 },
      { time: '18:00', temp: 43.1, heatIndex: 46.8, gridLoad: 84 },
      { time: '20:00', temp: 39.8, heatIndex: 42.5, gridLoad: 75 }
    ],
    aiExplanation: {
      summary: 'Extreme urban heat sink driven by 84% impervious surface cover, high traffic density, and severe building waste heat accumulation.',
      primaryDriver: 'Paved surfaces (84% asphalt/concrete cover) retaining solar radiation combined with high anthropogenic HVAC exhaust emissions.',
      demographicImpact: '42,100 dense daytime workers & commuters exposed to prolonged outdoor heat stress without shade infrastructure.',
      infrastructureRisk: 'Substation #4 operating at 94% thermal threshold; elevated risk of localized brownouts disrupting HVAC networks.',
      recommendedIntervention: 'Deploy mobile shade misting trailers along main transit corridors; initiate peak load shedding protocol for high-rise offices.',
      confidenceScore: 98
    }
  },
  {
    id: 'z-02',
    name: 'Eastside Residential Corridor',
    code: 'Z-02',
    lat: 33.4580,
    lng: -112.0300,
    polygon: [
      [33.4680, -112.0420],
      [33.4680, -112.0180],
      [33.4480, -112.0180],
      [33.4480, -112.0420]
    ],
    temperature: 46.2,
    airTemperature: 42.1,
    feelsLike: 52.8,
    heatSeverity: 'Severe',
    heatSeverityScore: 91,
    heatDanger: 'Extreme Danger',
    heatDangerIndex: 98, // Extremely dangerous due to elderly + low AC
    elderlyPercentage: 34.2,
    acAccess: 41.5, // low AC coverage
    coolingCenterDistance: 4.5,
    coolingCenterWalkTime: 54,
    serviceLoad: {
      gridStress: 82,
      emsLoad: 95, // EMS calls spiking
      waterDemand: 89
    },
    populationAtRisk: 68500,
    hourlyForecast: [
      { time: '08:00', temp: 35.1, heatIndex: 38.5, gridLoad: 62 },
      { time: '10:00', temp: 39.2, heatIndex: 43.1, gridLoad: 72 },
      { time: '12:00', temp: 43.6, heatIndex: 48.9, gridLoad: 81 },
      { time: '14:00', temp: 46.2, heatIndex: 52.8, gridLoad: 82 },
      { time: '16:00', temp: 45.1, heatIndex: 51.5, gridLoad: 80 },
      { time: '18:00', temp: 42.0, heatIndex: 47.2, gridLoad: 74 },
      { time: '20:00', temp: 39.1, heatIndex: 43.8, gridLoad: 68 }
    ],
    aiExplanation: {
      summary: 'Highest human vulnerability profile in city: 34.2% senior demographics paired with 58.5% AC deficit and distant cooling shelters.',
      primaryDriver: 'Severe socio-economic AC deficit (only 41.5% functioning central AC) and high un-shaded multi-family housing units.',
      demographicImpact: 'Seniors aged 65+ comprise 34.2% of residents; severe danger of indoor heat accumulation exceeding 39°C indoors overnight.',
      infrastructureRisk: 'EMS ambulance dispatch response times approaching 28-min delay due to heat stroke emergency call surge.',
      recommendedIntervention: 'Immediate activation of door-to-door welfare check teams and dispatch of emergency shuttle buses to Eastside Shelter.',
      confidenceScore: 96
    }
  },
  {
    id: 'z-03',
    name: 'South Transit & Freight Hub',
    code: 'Z-03',
    lat: 33.4250,
    lng: -112.0650,
    polygon: [
      [33.4350, -112.0780],
      [33.4350, -112.0520],
      [33.4150, -112.0520],
      [33.4150, -112.0780]
    ],
    temperature: 46.9,
    airTemperature: 42.8,
    feelsLike: 49.8,
    heatSeverity: 'Critical',
    heatSeverityScore: 94,
    heatDanger: 'Danger',
    heatDangerIndex: 82,
    elderlyPercentage: 14.8,
    acAccess: 64.0,
    coolingCenterDistance: 3.2,
    coolingCenterWalkTime: 38,
    serviceLoad: {
      gridStress: 88,
      emsLoad: 76,
      waterDemand: 70
    },
    populationAtRisk: 29400,
    hourlyForecast: [
      { time: '08:00', temp: 35.8, heatIndex: 38.2, gridLoad: 60 },
      { time: '10:00', temp: 40.1, heatIndex: 43.5, gridLoad: 74 },
      { time: '12:00', temp: 44.2, heatIndex: 47.5, gridLoad: 85 },
      { time: '14:00', temp: 46.9, heatIndex: 49.8, gridLoad: 88 },
      { time: '16:00', temp: 45.8, heatIndex: 48.9, gridLoad: 86 },
      { time: '18:00', temp: 42.5, heatIndex: 45.2, gridLoad: 78 },
      { time: '20:00', temp: 39.0, heatIndex: 41.5, gridLoad: 70 }
    ],
    aiExplanation: {
      summary: 'Industrial concrete and shipping logistics basin creating high localized radiant heat flux impacting outdoor logistics personnel.',
      primaryDriver: 'Un-shaded asphalt loading docks and diesel engine thermal emissions raising localized micro-climate by +4.2°C.',
      demographicImpact: 'Heavy outdoor logistics workforce exposed to 8+ hours of direct solar exposure under extreme WBGT conditions.',
      infrastructureRisk: 'Heavy power demand for cold storage warehouses stressing regional feeder lines.',
      recommendedIntervention: 'Mandate 15-min hydration rest breaks for freight workers; pre-position water supply trucks at terminal bays.',
      confidenceScore: 92
    }
  },
  {
    id: 'z-04',
    name: 'North Suburb Heights',
    code: 'Z-04',
    lat: 33.5100,
    lng: -112.0800,
    polygon: [
      [33.5250, -112.0950],
      [33.5250, -112.0650],
      [33.4950, -112.0650],
      [33.4950, -112.0950]
    ],
    temperature: 38.5,
    airTemperature: 36.4,
    feelsLike: 40.2,
    heatSeverity: 'Moderate',
    heatSeverityScore: 42,
    heatDanger: 'Watch',
    heatDangerIndex: 35,
    elderlyPercentage: 19.5,
    acAccess: 94.8,
    coolingCenterDistance: 1.8,
    coolingCenterWalkTime: 22,
    serviceLoad: {
      gridStress: 52,
      emsLoad: 24,
      waterDemand: 58
    },
    populationAtRisk: 12500,
    hourlyForecast: [
      { time: '08:00', temp: 30.2, heatIndex: 31.5, gridLoad: 40 },
      { time: '10:00', temp: 33.5, heatIndex: 35.1, gridLoad: 46 },
      { time: '12:00', temp: 36.8, heatIndex: 38.5, gridLoad: 50 },
      { time: '14:00', temp: 38.5, heatIndex: 40.2, gridLoad: 52 },
      { time: '16:00', temp: 37.9, heatIndex: 39.5, gridLoad: 51 },
      { time: '18:00', temp: 35.2, heatIndex: 36.8, gridLoad: 47 },
      { time: '20:00', temp: 32.8, heatIndex: 34.0, gridLoad: 42 }
    ],
    aiExplanation: {
      summary: 'Stable suburban microclimate buffered by 32% urban tree canopy density, low building mass, and near-universal AC installation.',
      primaryDriver: 'Vegetation evapotranspiration reducing ambient air temperature by 3.5°C relative to city center.',
      demographicImpact: 'Low vulnerability profile due to high home cooling capacity and accessible neighborhood parks.',
      infrastructureRisk: 'Grid operating in normal range; low risk of power disruptions.',
      recommendedIntervention: 'Maintain routine grid monitoring; serve as regional cooling shelter overflow destination.',
      confidenceScore: 99
    }
  },
  {
    id: 'z-05',
    name: 'Westside Industrial District',
    code: 'Z-05',
    lat: 33.4400,
    lng: -112.1300,
    polygon: [
      [33.4520, -112.1450],
      [33.4520, -112.1150],
      [33.4280, -112.1150],
      [33.4280, -112.1450]
    ],
    temperature: 45.9,
    airTemperature: 41.8,
    feelsLike: 48.6,
    heatSeverity: 'Severe',
    heatSeverityScore: 89,
    heatDanger: 'Danger',
    heatDangerIndex: 86,
    elderlyPercentage: 31.0,
    acAccess: 52.0,
    coolingCenterDistance: 5.4, // furthest cooling center distance
    coolingCenterWalkTime: 65,
    serviceLoad: {
      gridStress: 84,
      emsLoad: 82,
      waterDemand: 76
    },
    populationAtRisk: 53200,
    hourlyForecast: [
      { time: '08:00', temp: 34.5, heatIndex: 37.2, gridLoad: 58 },
      { time: '10:00', temp: 38.8, heatIndex: 42.0, gridLoad: 70 },
      { time: '12:00', temp: 43.1, heatIndex: 46.8, gridLoad: 79 },
      { time: '14:00', temp: 45.9, heatIndex: 48.6, gridLoad: 84 },
      { time: '16:00', temp: 44.8, heatIndex: 47.9, gridLoad: 82 },
      { time: '18:00', temp: 41.5, heatIndex: 44.8, gridLoad: 76 },
      { time: '20:00', temp: 38.2, heatIndex: 41.0, gridLoad: 68 }
    ],
    aiExplanation: {
      summary: 'Critical cooling shelter deficit zone: 5.4 km walking distance to nearest shelter poses severe risk to mobility-impaired residents.',
      primaryDriver: 'Large warehouse roof mass and lack of municipal cooling infrastructure combined with low vegetation index (6%).',
      demographicImpact: '53,200 residents with 31% seniors trapped in high-heat residential pockets with restricted cooling access.',
      infrastructureRisk: 'High distribution losses on long rural-suburban feeder lines during peak thermal load hours.',
      recommendedIntervention: 'Deploy mobile emergency cooling buses and set up temporary shelter at Westside Community Center.',
      confidenceScore: 94
    }
  },
  {
    id: 'z-06',
    name: 'Central Healthcare & Campus',
    code: 'Z-06',
    lat: 33.4650,
    lng: -112.0700,
    polygon: [
      [33.4750, -112.0800],
      [33.4750, -112.0600],
      [33.4550, -112.0600],
      [33.4550, -112.0800]
    ],
    temperature: 44.1,
    airTemperature: 40.5,
    feelsLike: 46.8,
    heatSeverity: 'High',
    heatSeverityScore: 78,
    heatDanger: 'Warning',
    heatDangerIndex: 72,
    elderlyPercentage: 27.5,
    acAccess: 88.0,
    coolingCenterDistance: 0.8,
    coolingCenterWalkTime: 10,
    serviceLoad: {
      gridStress: 91,
      emsLoad: 98, // ER admittance at peak
      waterDemand: 85
    },
    populationAtRisk: 38000,
    hourlyForecast: [
      { time: '08:00', temp: 33.8, heatIndex: 36.2, gridLoad: 65 },
      { time: '10:00', temp: 37.9, heatIndex: 41.0, gridLoad: 78 },
      { time: '12:00', temp: 41.8, heatIndex: 44.9, gridLoad: 86 },
      { time: '14:00', temp: 44.1, heatIndex: 46.8, gridLoad: 91 },
      { time: '16:00', temp: 43.2, heatIndex: 45.8, gridLoad: 89 },
      { time: '18:00', temp: 40.1, heatIndex: 42.9, gridLoad: 82 },
      { time: '20:00', temp: 37.2, heatIndex: 39.5, gridLoad: 73 }
    ],
    aiExplanation: {
      summary: 'Emergency services saturation zone: Regional Trauma Center experiencing 98% ER admittance capacity from heat stroke admissions.',
      primaryDriver: 'High pedestrian movement between medical facilities and transit stations without continuous shaded pathways.',
      demographicImpact: 'Inpatient vulnerability + outdoor student population creating dual emergency response demands.',
      infrastructureRisk: 'Hospital back-up generators on standby due to grid voltage fluctuations.',
      recommendedIntervention: 'Establish shaded cooling triage tents outside ER entrance; prioritize electrical grid stability for Hospital Feeder A.',
      confidenceScore: 97
    }
  },
  {
    id: 'z-07',
    name: 'South Riverfront Basin',
    code: 'Z-07',
    lat: 33.4100,
    lng: -112.0200,
    polygon: [
      [33.4220, -112.0350],
      [33.4220, -112.0050],
      [33.3980, -112.0050],
      [33.3980, -112.0350]
    ],
    temperature: 45.4,
    airTemperature: 41.2,
    feelsLike: 53.5, // High humidity + temp
    heatSeverity: 'Severe',
    heatSeverityScore: 88,
    heatDanger: 'Extreme Danger',
    heatDangerIndex: 93,
    elderlyPercentage: 29.8,
    acAccess: 48.2,
    coolingCenterDistance: 3.8,
    coolingCenterWalkTime: 46,
    serviceLoad: {
      gridStress: 80,
      emsLoad: 86,
      waterDemand: 94
    },
    populationAtRisk: 41800,
    hourlyForecast: [
      { time: '08:00', temp: 34.2, heatIndex: 39.0, gridLoad: 56 },
      { time: '10:00', temp: 38.5, heatIndex: 44.8, gridLoad: 68 },
      { time: '12:00', temp: 42.8, heatIndex: 50.2, gridLoad: 77 },
      { time: '14:00', temp: 45.4, heatIndex: 53.5, gridLoad: 80 },
      { time: '16:00', temp: 44.2, heatIndex: 52.0, gridLoad: 79 },
      { time: '18:00', temp: 41.0, heatIndex: 47.8, gridLoad: 73 },
      { time: '20:00', temp: 38.0, heatIndex: 43.5, gridLoad: 66 }
    ],
    aiExplanation: {
      summary: 'High humidity thermal micro-basin causing extreme Wet-Bulb Globe Temperature (WBGT) values exceeding critical safety limits.',
      primaryDriver: 'Trapped riverbed moisture combined with high ambient heat creating severe apparent heat index spike to 53.5°C.',
      demographicImpact: '41,800 residents facing heightened metabolic heat dissipation stress.',
      infrastructureRisk: 'Water distribution pumping station operating at 94% capacity due to peak municipal cooling tower consumption.',
      recommendedIntervention: 'Deploy high-volume water misting cannons along riverfront residential plazas and open relief centers.',
      confidenceScore: 95
    }
  },
  {
    id: 'z-08',
    name: 'Northeast Park & Hills',
    code: 'Z-08',
    lat: 33.5200,
    lng: -112.0000,
    polygon: [
      [33.5350, -112.0150],
      [33.5350, -111.9850],
      [33.5050, -111.9850],
      [33.5050, -112.0150]
    ],
    temperature: 36.1,
    airTemperature: 34.8,
    feelsLike: 37.4,
    heatSeverity: 'Low',
    heatSeverityScore: 28,
    heatDanger: 'Safe',
    heatDangerIndex: 22,
    elderlyPercentage: 18.2,
    acAccess: 96.5,
    coolingCenterDistance: 1.5,
    coolingCenterWalkTime: 18,
    serviceLoad: {
      gridStress: 45,
      emsLoad: 18,
      waterDemand: 50
    },
    populationAtRisk: 8200,
    hourlyForecast: [
      { time: '08:00', temp: 28.5, heatIndex: 29.8, gridLoad: 35 },
      { time: '10:00', temp: 31.8, heatIndex: 33.0, gridLoad: 40 },
      { time: '12:00', temp: 34.5, heatIndex: 35.8, gridLoad: 43 },
      { time: '14:00', temp: 36.1, heatIndex: 37.4, gridLoad: 45 },
      { time: '16:00', temp: 35.4, heatIndex: 36.6, gridLoad: 44 },
      { time: '18:00', temp: 33.0, heatIndex: 34.2, gridLoad: 40 },
      { time: '20:00', temp: 30.5, heatIndex: 31.8, gridLoad: 36 }
    ],
    aiExplanation: {
      summary: 'Elevated parkland topography with 45% natural desert canopy vegetation; minimal heat island accumulation.',
      primaryDriver: 'Natural terrain elevation and unpaved native desert soils allowing rapid heat dissipation.',
      demographicImpact: 'Minimal risk profile.',
      infrastructureRisk: 'Power and water utilities operating well within safe margins.',
      recommendedIntervention: 'No active emergency interventions required; monitor baseline telemetry.',
      confidenceScore: 99
    }
  }
];

export const MOCK_RESPONSE_CARDS: ResponseActionCard[] = [
  {
    id: 'act-101',
    zoneId: 'z-02',
    zoneName: 'Eastside Residential Corridor (Z-02)',
    title: 'Deploy Mobile Cooling Buses & Hydration Units',
    description: 'Dispatch 6 climate-controlled municipal buses equipped with hydration stations & medical staff to Sector 4 plaza.',
    priority: 'CRITICAL (P1)',
    status: 'READY',
    targetPopulation: 14200,
    resourceAssigned: 'Transit Fleet #4 + Red Cross Paramedics',
    estimatedEta: '15 mins post-approval'
  },
  {
    id: 'act-102',
    zoneId: 'z-02',
    zoneName: 'Eastside Residential Corridor (Z-02)',
    title: 'Open Emergency Cooling Shelter at Eastside High',
    description: 'Activate auxiliary generators and open 24/7 cooling shelter with 450-bed capacity and medical triage.',
    priority: 'CRITICAL (P1)',
    status: 'READY',
    targetPopulation: 28500,
    resourceAssigned: 'Parks & Rec Staff + CERT Volunteers',
    estimatedEta: '25 mins post-approval'
  },
  {
    id: 'act-103',
    zoneId: 'z-01',
    zoneName: 'Downtown Commercial Core (Z-01)',
    title: 'Trigger Automated Misting Systems & Transit Shading',
    description: 'Activate street-level evaporative cooling cannons at 12 major transit stops along 1st Ave.',
    priority: 'HIGH (P2)',
    status: 'READY',
    targetPopulation: 18400,
    resourceAssigned: 'Public Works Utilities Division',
    estimatedEta: '10 mins post-approval'
  },
  {
    id: 'act-104',
    zoneId: 'z-05',
    zoneName: 'Westside Industrial District (Z-05)',
    title: 'Initiate Senior Door-to-Door Welfare Checks',
    description: 'Dispatch 10 emergency response teams to perform wellness checks on non-responsive vulnerable seniors.',
    priority: 'HIGH (P2)',
    status: 'READY',
    targetPopulation: 9800,
    resourceAssigned: 'Fire Dept Community Outreach Units',
    estimatedEta: '30 mins post-approval'
  }
];

export const MOCK_MITIGATION_STRATEGIES: MitigationStrategy[] = [
  {
    id: 'mit-01',
    name: 'Urban Tree Canopy Expansion (+25%)',
    category: 'Canopy',
    tempReduction: -2.8,
    costMillion: 14.5,
    targetZones: ['Z-01', 'Z-02', 'Z-05'],
    timelineMonths: 24,
    roiRatio: '3.4x',
    mortalityReductionPct: 32,
    coBenefits: ['Air quality improvement', 'Stormwater retention', 'Carbon sequestration']
  },
  {
    id: 'mit-02',
    name: 'High-Albedo Reflective Cool Roof Retrofit',
    category: 'Cool Roof',
    tempReduction: -1.9,
    costMillion: 8.2,
    targetZones: ['Z-01', 'Z-03', 'Z-06'],
    timelineMonths: 12,
    roiRatio: '4.1x',
    mortalityReductionPct: 24,
    coBenefits: ['HVAC energy load -18%', 'Grid peak stress relief', 'Roof longevity']
  },
  {
    id: 'mit-03',
    name: 'Permeable Cool Pavement Installation',
    category: 'Pavement',
    tempReduction: -1.5,
    costMillion: 11.0,
    targetZones: ['Z-02', 'Z-03', 'Z-07'],
    timelineMonths: 18,
    roiRatio: '2.8x',
    mortalityReductionPct: 18,
    coBenefits: ['Groundwater recharge', 'Glare reduction', 'Reduced surface runoff']
  },
  {
    id: 'mit-04',
    name: 'Solar-Powered Smart Misting & Shade Corridors',
    category: 'Shade Structure',
    tempReduction: -3.2,
    costMillion: 6.4,
    targetZones: ['Z-01', 'Z-02', 'Z-05', 'Z-07'],
    timelineMonths: 8,
    roiRatio: '5.2x',
    mortalityReductionPct: 41,
    coBenefits: ['Immediate microclimate relief', 'Public transport adoption', 'Pedestrian safety']
  }
];

export const INITIAL_APPROVAL_LOGS: ApprovalLogEntry[] = [
  {
    id: 'log-801',
    timestamp: '09:30:14 UTC',
    zoneId: 'z-06',
    zoneName: 'Central Healthcare & Campus (Z-06)',
    authorizedBy: 'Dr. Elena Vance (Chief Emergency Commander)',
    role: 'Municipal Emergency Director',
    actionCount: 2,
    status: 'APPROVED'
  }
];
