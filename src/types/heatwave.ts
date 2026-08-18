export type MapMode = 'HEAT_SEVERITY' | 'HEAT_DANGER';

export type HeatSeverityLevel = 'Low' | 'Moderate' | 'High' | 'Severe' | 'Critical';
export type HeatDangerLevel = 'Safe' | 'Watch' | 'Warning' | 'Danger' | 'Extreme Danger';

export interface HourlyData {
  time: string;
  temp: number;
  heatIndex: number;
  gridLoad: number;
}

export interface ServiceLoad {
  gridStress: number; // percentage 0-100
  emsLoad: number;    // percentage 0-100
  waterDemand: number; // percentage 0-100
}

export interface AiExplanation {
  summary: string;
  primaryDriver: string;
  demographicImpact: string;
  infrastructureRisk: string;
  recommendedIntervention: string;
  confidenceScore: number;
}

export interface Zone {
  id: string;
  name: string;
  code: string;
  lat: number;
  lng: number;
  polygon: [number, number][];
  temperature: number;      // Surface °C
  airTemperature: number;   // Air °C
  feelsLike: number;        // Heat index °C
  heatSeverity: HeatSeverityLevel;
  heatSeverityScore: number; // 0 - 100
  heatDanger: HeatDangerLevel;
  heatDangerIndex: number;   // 0 - 100
  elderlyPercentage: number; // %
  acAccess: number;          // %
  coolingCenterDistance: number; // km
  coolingCenterWalkTime: number; // minutes
  serviceLoad: ServiceLoad;
  populationAtRisk: number;
  hourlyForecast: HourlyData[];
  aiExplanation: AiExplanation;
}

export interface SystemKpis {
  hotspots: number;
  hotspotsDelta: string;
  maxTemp: number;
  maxTempUnit: string;
  maxTempLocation: string;
  exposedPopulation: number;
  criticalZones: number;
  gridStatus: 'NORMAL' | 'ELEVATED' | 'CRITICAL';
  activeAlertLevel: string;
  lastUpdated: string;
}

export interface ResponseActionCard {
  id: string;
  zoneId: string;
  zoneName: string;
  title: string;
  description: string;
  priority: 'CRITICAL (P1)' | 'HIGH (P2)' | 'MEDIUM (P3)';
  status: 'READY' | 'DISPATCHED' | 'ACTIVE' | 'COMPLETED';
  targetPopulation: number;
  resourceAssigned: string;
  estimatedEta: string;
}

export interface MitigationStrategy {
  id: string;
  name: string;
  category: 'Canopy' | 'Cool Roof' | 'Pavement' | 'Water' | 'Shade Structure';
  tempReduction: number; // °C Delta
  costMillion: number;   // $M USD
  targetZones: string[];
  timelineMonths: number;
  roiRatio: string;
  mortalityReductionPct: number;
  coBenefits: string[];
}

export interface ApprovalLogEntry {
  id: string;
  timestamp: string;
  zoneId: string;
  zoneName: string;
  authorizedBy: string;
  role: string;
  actionCount: number;
  status: 'APPROVED' | 'DISPATCHED';
}
