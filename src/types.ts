/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export interface Solution {
  id: string;
  title: string;
  icon: string;
  shortDesc: string;
  longDesc: string;
  features: string[];
  kpis: { label: string; value: string }[];
}

export interface Industry {
  id: string;
  name: string;
  icon: string;
  desc: string;
  useCase: string;
  kpi: string;
}

export interface CaseStudy {
  id: string;
  title: string;
  industry: string;
  image: string;
  kpiLabel: string;
  kpiValue: string;
  results: string[];
  client: string;
  summary: string;
}

export interface BlogPost {
  id: string;
  title: string;
  category: string;
  readTime: string;
  date: string;
  summary: string;
  content: string;
}

export interface SensorReading {
  timestamp: string;
  temperature: number;
  vibration: number;
  pressure: number;
  energy: number;
  leakRate: number;
}

export interface AnomalyLog {
  id: string;
  timestamp: string;
  machineId: string;
  sensorType: "temperature" | "vibration" | "pressure" | "leakRate" | "vision";
  value: number | string;
  severity: "warning" | "critical";
  status: "active" | "acknowledged" | "resolved";
  message: string;
}

export interface LiveDashboardState {
  isSimulating: boolean;
  activeTab: "overview" | "vision" | "poka_yoke" | "predictive" | "rfid" | "leak";
  sensors: {
    temperature: number;
    vibration: number;
    pressure: number;
    energy: number;
    leakRate: number;
    efficiency: number;
    unitsTarget: number;
    unitsActual: number;
  };
  vision: {
    partName: string;
    crackConfidence: number;
    scratchDetected: boolean;
    passStatus: boolean;
    analysisGrid: number[][];
  };
  pokaYoke: {
    currentStep: number;
    steps: { text: string; done: boolean }[];
    voiceStatus: string;
  };
  rfidLogistics: {
    containerId: string;
    location: string;
    status: string;
    carrierRobot: string;
  }[];
  anomalies: AnomalyLog[];
}
