/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect } from "react";
import { 
  Activity, 
  AlertTriangle, 
  Cpu, 
  Settings2, 
  Zap, 
  CheckCircle, 
  XCircle, 
  ArrowRight, 
  RefreshCw, 
  Radio, 
  Eye, 
  Sliders, 
  Wrench,
  CheckCircle2,
  Tv,
  CornerDownRight,
  ShieldCheck,
  ChevronLeft,
  ChevronRight
} from "lucide-react";
import { LiveDashboardState, AnomalyLog } from "../types";

export default function Dashboard() {
  // Main state simulation
  const [state, setState] = useState<LiveDashboardState>({
    isSimulating: true,
    activeTab: "overview",
    sensors: {
      temperature: 75.2,
      vibration: 3.8,
      pressure: 3.8,
      energy: 780,
      leakRate: 0.41,
      efficiency: 89,
      unitsTarget: 7500,
      unitsActual: 5432
    },
    vision: {
      partName: "F28-Engine Crankcase",
      crackConfidence: 98.7,
      scratchDetected: true,
      passStatus: false,
      analysisGrid: [
        [0, 1, 0, 0, 0],
        [0, 2, 0, 0, 0],
        [0, 0, 0, 1, 0],
        [0, 0, 0, 0, 0],
        [0, 0, 0, 0, 0]
      ]
    },
    pokaYoke: {
      currentStep: 1,
      steps: [
        { text: "Confirm hardware calibration standards", done: true },
        { text: "Scan barcodes & verify components safety limit", done: false },
        { text: "Inspect high-pressure seal alignment values", done: false },
        { text: "Complete secondary torque fit assessment log", done: false }
      ],
      voiceStatus: "VOICE OF CUSTOMER - VALVE ASSEMBLY DETECTED"
    },
    rfidLogistics: [
      { containerId: "RFID-06039", location: "Shelf Bin Alpha", status: "Loaded", carrierRobot: "AGV-01" },
      { containerId: "RFID-06037", location: "Bin Area Bravo", status: "Moving", carrierRobot: "AGV-04" },
      { containerId: "RFID-06833", location: "Inspection Dock", status: "Arrived", carrierRobot: "AGV-02" }
    ],
    anomalies: [
      {
        id: "AL-1901",
        timestamp: "04:10:12",
        machineId: "Weld-Robot-H4",
        sensorType: "vibration",
        value: "6.8 mm/s",
        severity: "warning",
        status: "active",
        message: "Continuous bearing vibration exceeds limit 5.0 mm/s"
      },
      {
        id: "AL-1904",
        timestamp: "04:22:01",
        machineId: "SMT-Inference-V1",
        sensorType: "vision",
        value: "98.7% Crack",
        severity: "critical",
        status: "active",
        message: "Vision Inspection detected severe surface micro-fracture"
      }
    ]
  });

  // Cycle station selector carousel
  const [activeStationIndex, setActiveStationIndex] = useState(0);
  const stations = [
    { name: "Assembly Station B12", location: "Main Factory - Bay 2", ip: "10.140.23.41", meshId: "NODE-832" },
    { name: "Crack AI Vision Rig V1", location: "Quality Gate - Bay 1", ip: "10.140.23.45", meshId: "NODE-112" },
    { name: "AETTOM Pneumatic Rig", location: "Leak Testing Area", ip: "10.140.23.51", meshId: "NODE-891" },
    { name: "Logistics RFID Transit Zone", location: "Warehouse Core", ip: "10.140.24.12", meshId: "NODE-402" }
  ];

  // Helper arrays for live animated graphs
  const [vibrationHistory, setVibrationHistory] = useState<number[]>([3.2, 3.5, 3.8, 3.4, 3.6, 3.8, 4.0, 3.8, 3.5]);
  const [temperatureHistory, setTemperatureHistory] = useState<number[]>([74.1, 74.5, 75.2, 75.0, 75.2, 75.5, 76.0, 75.2]);

  // Handle continuous simulation streams
  useEffect(() => {
    if (!state.isSimulating) return;

    const interval = setInterval(() => {
      // Fluctuate standard sensor readings slightly
      setState(prev => {
        const dTemp = (Math.random() - 0.5) * 0.4;
        const dVib = (Math.random() - 0.5) * 0.3;
        const dPress = (Math.random() - 0.5) * 0.1;
        const dEnergy = Math.floor((Math.random() - 0.5) * 10);
        
        let newTemp = Math.min(Math.max(prev.sensors.temperature + dTemp, 70), 92);
        let newVib = Math.max(prev.sensors.vibration + dVib, 1.2);
        let newPress = Math.max(prev.sensors.pressure + dPress, 1);
        let newEnergy = Math.min(Math.max(prev.sensors.energy + dEnergy, 720), 820);

        // Advance simulation actual units
        const unitsDelta = Math.random() > 0.65 ? 1 : 0;
        const targetDelta = 1;

        // Auto report high temperatures/vibrations if they exceed limits
        let additionalAnomalies = [...prev.anomalies];
        if (newVib > 5.5 && !prev.anomalies.some(a => a.sensorType === "vibration" && a.status === "active")) {
          additionalAnomalies.unshift({
            id: `AL-${Math.floor(1000 + Math.random() * 9000)}`,
            timestamp: new Date().toLocaleTimeString(),
            machineId: "Weld-Robot-H4",
            sensorType: "vibration",
            value: `${newVib.toFixed(1)} mm/s`,
            severity: "critical",
            status: "active",
            message: "Critical high speed rotor balance threshold exceeded"
          });
        }

        return {
          ...prev,
          sensors: {
            ...prev.sensors,
            temperature: parseFloat(newTemp.toFixed(1)),
            vibration: parseFloat(newVib.toFixed(1)),
            pressure: parseFloat(newPress.toFixed(1)),
            energy: newEnergy,
            unitsActual: prev.sensors.unitsActual + unitsDelta,
            unitsTarget: prev.sensors.unitsTarget + targetDelta
          },
          anomalies: additionalAnomalies
        };
      });

      // Update local history arrays
      setVibrationHistory(h => [...h.slice(1), parseFloat(state.sensors.vibration.toFixed(1))]);
      setTemperatureHistory(h => [...h.slice(1), parseFloat(state.sensors.temperature.toFixed(1))]);

    }, 3000);

    return () => clearInterval(interval);
  }, [state.isSimulating, state.sensors]);

  // Action Button 1: Trigger Test Anomaly Alert
  const triggerAnomaly = () => {
    setState(prev => {
      const isAlreadyActive = prev.anomalies.some(a => a.id === "AL-STRESS-99");
      if (isAlreadyActive) return prev;
      
      const testAnomaly: AnomalyLog = {
        id: "AL-STRESS-99",
        timestamp: new Date().toLocaleTimeString(),
        machineId: "Hydraulic Forging-Press P2",
        sensorType: "temperature",
        value: "92.5 °C",
        severity: "critical",
        status: "active",
        message: "Heater thermal core overshoot detected during stress test"
      };

      return {
        ...prev,
        sensors: {
          ...prev.sensors,
          temperature: 92.5,
          vibration: 5.8
        },
        anomalies: [testAnomaly, ...prev.anomalies]
      };
    });
  };

  // Action Button 2: Diagnose Vision Quality Rig
  const diagnoseVision = () => {
    // SMT scan simulated outcome
    setState(prev => {
      const isOk = Math.random() > 0.5;
      const confidence = isOk ? 99.4 : 98.7;
      return {
        ...prev,
        vision: {
          partName: isOk ? "F28 HF-Rail Fitment" : "Body-Hydraulic Forging Panel",
          crackConfidence: parseFloat(confidence.toFixed(1)),
          scratchDetected: !isOk,
          passStatus: isOk,
          analysisGrid: Array.from({ length: 5 }, () => 
            Array.from({ length: 5 }, () => (Math.random() > 0.85 ? (isOk ? 1 : 2) : 0))
          )
        }
      };
    });
  };

  // Action Button 3: Acknowledge Active Alerts
  const acknowledgeAlerts = () => {
    setState(prev => ({
      ...prev,
      anomalies: prev.anomalies.map(ano => 
        ano.status === "active" ? { ...ano, status: "acknowledged" } : ano
      )
    }));
  };

  // Action Button 4: Guide Assembly SOP Step
  const nextSopStep = () => {
    setState(prev => {
      const current = prev.pokaYoke.currentStep;
      const total = prev.pokaYoke.steps.length;
      
      const newSteps = prev.pokaYoke.steps.map((st, i) => {
        if (i < current) return { ...st, done: true };
        return st;
      });

      if (current >= total) {
        // Reset checklist to loop again
        return {
          ...prev,
          pokaYoke: {
            currentStep: 1,
            steps: prev.pokaYoke.steps.map(s => ({ ...s, done: false })),
            voiceStatus: "CHECKLIST DISPATCHED SUCCESSFULLY - ENTERING CALIBRATION RUN"
          }
        };
      }

      return {
        ...prev,
        pokaYoke: {
          ...prev.pokaYoke,
          currentStep: current + 1,
          steps: newSteps,
          voiceStatus: `STEP 0${current + 1} CONFIRMED BY COGNITIVE SENSORS`
        }
      };
    });
  };

  // Action Button 5: Calibrate Air Leak Station
  const calibrateLeakStation = () => {
    setState(prev => ({
      ...prev,
      sensors: {
        ...prev.sensors,
        leakRate: 0.12,
        pressure: 3.8
      }
    }));
  };

  const getSeverityBadge = (sev: string) => {
    if (sev === "critical") {
      return <span className="px-1.5 py-0.5 text-[9px] font-bold font-mono bg-red-50 border border-red-200 text-red-650 rounded">CRITICAL</span>;
    }
    return <span className="px-1.5 py-0.5 text-[9px] font-bold font-mono bg-yellow-50 border border-yellow-200 text-yellow-600 rounded">WARNING</span>;
  };

  const getStatusBadge = (status: string) => {
    switch (status) {
      case "active":
        return <span className="flex items-center gap-1 text-red-600 font-mono text-[10px] animate-pulse font-bold">● ACTIVE</span>;
      case "acknowledged":
        return <span className="text-yellow-600 font-mono text-[10px] font-bold">● ACKNOWLEDGED</span>;
      default:
        return <span className="text-emerald-600 font-mono text-[10px] font-bold">● RESOLVED</span>;
    }
  };

  // Active alarms count
  const activeAlarms = state.anomalies.filter(a => a.status === "active").length;

  return (
    <section id="interactive-dashboard-section" className="py-24 bg-[#F7FAFC] relative overflow-hidden border-t border-gray-150">
      <div className="absolute inset-0 cyber-grid-dense opacity-10 pointer-events-none" />
      <div className="absolute left-1/2 -translate-x-1/2 top-10 w-full max-w-7xl h-96 bg-blue-50/40 blur-[160px] pointer-events-none rounded-full" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Banner Section Title */}
        <div className="flex flex-col md:flex-row md:items-end md:justify-between mb-12">
          <div>
            <span className="text-xs font-bold font-mono uppercase tracking-[0.2em] text-primary px-3.5 py-1.5 bg-blue-50 border border-blue-100 rounded-full">
              INTERACTIVE DEMO LAB
            </span>
            <h2 className="mt-4 text-3xl sm:text-4xl lg:text-5xl font-extrabold font-display text-gray-905 tracking-tight leading-tight">
              IoT Anomaly Detection & Control HMI
            </h2>
          </div>
          <div className="mt-4 md:mt-0 flex items-center gap-3">
            <span className="text-xs text-gray-500">Telemetry Engine:</span>
            <button
              onClick={() => setState(prev => ({ ...prev, isSimulating: !prev.isSimulating }))}
              className={`px-3 py-1.5 rounded-lg text-xs font-mono font-bold flex items-center gap-1.5 border transition-all cursor-pointer ${
                state.isSimulating 
                  ? "bg-emerald-50 border-emerald-250 text-emerald-700 hover:bg-emerald-100" 
                  : "bg-white border-gray-300 text-gray-500 hover:bg-gray-50"
              }`}
            >
              <RefreshCw className={`w-3.5 h-3.5 ${state.isSimulating ? "animate-spin" : ""}`} />
              {state.isSimulating ? "LIVE FEED INJECTING" : "FEED PAUSED"}
            </button>
          </div>
        </div>

        {/* Station Navigation Carousel */}
        <div className="bg-white border border-gray-200/80 p-4 rounded-xl mb-6 flex items-center justify-between gap-4 shadow-xs">
          <button 
            onClick={() => setActiveStationIndex(prev => (prev === 0 ? stations.length - 1 : prev - 1))}
            className="p-2 bg-gray-50 hover:bg-gray-100 border border-gray-250 rounded-lg text-gray-500 hover:text-gray-900 transition-colors cursor-pointer"
          >
            <ChevronLeft className="w-5 h-5" />
          </button>

          <div className="text-center font-display flex flex-col sm:flex-row sm:items-center sm:gap-6 justify-center">
            <div>
              <span className="text-[10px] font-mono tracking-widest text-primary uppercase block font-bold">ACTIVE STATION</span>
              <strong className="text-sm sm:text-base text-gray-900">{stations[activeStationIndex].name}</strong>
            </div>
            <div className="h-[20px] w-[1px] bg-gray-200 hidden sm:block" />
            <div>
              <span className="text-[10px] font-mono tracking-widest text-gray-400 uppercase block font-bold">LOCATED INDEX</span>
              <span className="text-xs text-gray-600 font-mono">{stations[activeStationIndex].location}</span>
            </div>
            <div className="h-[20px] w-[1px] bg-gray-200 hidden sm:block" />
            <div>
              <span className="text-[10px] font-mono tracking-widest text-gray-400 uppercase block font-bold">OT IP PROTOCOL</span>
              <span className="text-xs text-gray-600 font-mono tracking-wider">{stations[activeStationIndex].ip}</span>
            </div>
          </div>

          <button 
            onClick={() => setActiveStationIndex(prev => (prev === stations.length - 1 ? 0 : prev + 1))}
            className="p-2 bg-gray-50 hover:bg-gray-100 border border-gray-250 rounded-lg text-gray-500 hover:text-gray-900 transition-colors cursor-pointer"
          >
            <ChevronRight className="w-5 h-5" />
          </button>
        </div>

        {/* Dashboard Panels Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
          
          {/* LEFT SIDE: Active SCADA Telemetry Stream (Colspan 8) */}
          <div className="lg:col-span-8 flex flex-col justify-between gap-6">
            
            {/* 4 Sensor Telemetry Cards */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              
              <div className="bg-white border border-gray-150 p-5 rounded-xl text-left relative overflow-hidden group shadow-xs">
                <div className="absolute right-2 top-2 h-2 w-2 rounded-full bg-primary animate-pulse" />
                <span className="text-[10px] font-mono font-bold text-gray-500 uppercase">Core Vibration</span>
                <div className="text-2xl font-extrabold text-gray-900 mt-1 font-mono">
                  {state.sensors.vibration} <span className="text-xs text-gray-400 font-normal">mm/s</span>
                </div>
                <p className="text-[10px] text-gray-400 mt-1">Normal Level &lt; 5.0</p>
              </div>

              <div className="bg-white border border-gray-150 p-5 rounded-xl text-left relative overflow-hidden group shadow-xs">
                <div className="absolute right-2 top-2 h-2 w-2 rounded-full bg-[#FF7A00] animate-pulse" />
                <span className="text-[10px] font-mono font-bold text-gray-500 uppercase">Heat Temperature</span>
                <div className="text-2xl font-extrabold text-gray-900 mt-1 font-mono">
                  {state.sensors.temperature}°C
                </div>
                <p className="text-[10px] text-gray-400 mt-1">SLA Safe Limit: 85°C</p>
              </div>

              <div className="bg-white border border-gray-150 p-5 rounded-xl text-left relative overflow-hidden group shadow-xs">
                <div className="absolute right-2 top-2 h-2 w-2 rounded-full bg-primary animate-pulse" />
                <span className="text-[10px] font-mono font-bold text-gray-500 uppercase">Pneumatic Leak</span>
                <div className="text-2xl font-extrabold text-gray-900 mt-1 font-mono">
                  {state.sensors.leakRate} <span className="text-xs text-gray-400 font-normal">cc/m</span>
                </div>
                <p className="text-[10px] text-gray-400 mt-1">Seal status: PASS</p>
              </div>

              <div className="bg-white border border-gray-150 p-5 rounded-xl text-left relative overflow-hidden group shadow-xs">
                <div className="absolute right-2 top-2 h-2 w-2 rounded-full bg-purple-500 animate-pulse" />
                <span className="text-[10px] font-mono font-bold text-gray-500 uppercase">Energy Drawn</span>
                <div className="text-2xl font-extrabold text-gray-900 mt-1 font-mono">
                  {state.sensors.energy} kW
                </div>
                <p className="text-[10px] text-gray-400 mt-1">Power Factor: 0.94</p>
              </div>

            </div>

            {/* Simulated Live Visuals Grid (Vision Rig vs. Custom Sensor Trends) */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              
              {/* Vision Quality Rig Check (Image 1 Visual) */}
              <div className="bg-white border border-gray-150 rounded-xl p-5 flex flex-col justify-between min-h-[300px] shadow-xs">
                <div>
                  <div className="flex items-center justify-between mb-4 border-b border-gray-200 pb-2">
                    <span className="text-xs font-bold text-gray-900 uppercase flex items-center gap-1">
                      <Eye className="w-4 h-4 text-primary" /> SMT AI Vision Scanner
                    </span>
                    <span className="text-[10px] font-mono pr-2 text-emerald-600 font-bold uppercase animate-pulse">
                      DEPLOYED
                    </span>
                  </div>

                  <div className="text-left py-2.5">
                    <span className="text-[9px] font-mono text-gray-500 block uppercase font-bold">ACTIVE TARGETED COMPONENT</span>
                    <strong className="text-sm text-gray-800">{state.vision.partName}</strong>
                  </div>

                  {/* Matrix scanner mockup */}
                  <div className="grid grid-cols-5 gap-1.5 p-3.5 bg-gray-105-0 rounded-lg border border-gray-200/60 font-mono text-center relative overflow-hidden max-w-sm mx-auto my-3">
                    <div className="absolute inset-x-0 h-[2px] bg-primary animate-scan pointer-events-none opacity-80" />
                    {state.vision.analysisGrid.map((row, r_i) => 
                      row.map((val, c_i) => (
                        <div 
                          key={`${r_i}-${c_i}`}
                          className={`aspect-square sm:h-5 text-[8px] font-bold flex items-center justify-center rounded border transition-colors ${
                            val === 2 
                              ? "bg-red-50 border-red-200 text-red-650" 
                              : val === 1 
                                ? "bg-blue-50 border-blue-150 text-primary" 
                                : "bg-white border-gray-200 text-gray-400"
                          }`}
                        >
                          {val === 2 ? "CRK" : val === 1 ? "SCR" : "OK"}
                        </div>
                      ))
                    )}
                  </div>
                </div>

                <div className="pt-3 border-t border-gray-150 flex items-center justify-between text-left">
                  <div>
                    <span className="text-[9px] font-mono text-gray-400 block uppercase font-bold">Vision confidence</span>
                    <span className="text-xs text-gray-900 font-mono font-bold leading-none">{state.vision.crackConfidence}% Match</span>
                  </div>
                  <div>
                    <span className="text-[9px] font-mono text-gray-400 block uppercase font-bold">PASS Status</span>
                    {state.vision.passStatus ? (
                      <span className="text-xs font-bold font-mono text-emerald-600 uppercase">PASS OK</span>
                    ) : (
                      <span className="text-xs font-bold font-mono text-red-600 uppercase">FAIL (Crack detected)</span>
                    )}
                  </div>
                </div>
              </div>

              {/* Sensor Waves Trend Tracking Widget */}
              <div className="bg-white border border-gray-150 rounded-xl p-5 flex flex-col justify-between min-h-[300px] shadow-xs">
                <div>
                  <div className="flex items-center justify-between mb-4 border-b border-gray-200 pb-2">
                    <span className="text-xs font-bold text-gray-900 uppercase flex items-center gap-1">
                      <Sliders className="w-4 h-4 text-primary animate-ping" /> Real-time Anomaly Waves
                    </span>
                    <span className="text-[10px] px-2 py-0.5 bg-blue-50 text-primary rounded border border-blue-100 font-mono font-bold">Telemetry</span>
                  </div>

                  <p className="text-gray-500 text-xs text-left mb-4">
                    Tracking continuous Fast Fourier vibration parameters (cyan line) & thermodynamic heat levels (slate line):
                  </p>

                  {/* SVG Line Graph Mockup */}
                  <div className="h-28 w-full border border-gray-200 bg-gray-50 rounded-lg p-2.5 relative">
                    <svg className="w-full h-full" viewBox="0 0 100 40" preserveAspectRatio="none">
                      {/* Grid guideline accents */}
                      <line x1="0" y1="10" x2="100" y2="10" stroke="rgba(0,0,0,0.06)" strokeWidth="0.5" />
                      <line x1="0" y1="20" x2="100" y2="20" stroke="rgba(0,0,0,0.06)" strokeWidth="0.5" />
                      <line x1="0" y1="30" x2="100" y2="30" stroke="rgba(0,0,0,0.06)" strokeWidth="0.5" />

                      {/* Vibration line path (frequently update) */}
                      <path 
                        d={`M 0 30 Q 15 20 30 ${38 - vibrationHistory[3] * 5} T 60 ${38 - vibrationHistory[6] * 5} T 100 ${38 - vibrationHistory[8] * 5}`}
                        fill="none" 
                        stroke="#0066CC" 
                        strokeWidth="1.5" 
                      />

                      {/* Temperature line path */}
                      <path 
                        d={`M 0 15 Q 25 ${temperatureHistory[2] / 4} 50 18 T 100 ${temperatureHistory[6] / 4}`}
                        fill="none" 
                        stroke="#00B8A9" 
                        strokeWidth="1.2" 
                        strokeOpacity="0.8"
                      />
                    </svg>
                    <div className="absolute top-1 left-2 text-[9px] font-mono text-primary uppercase font-bold">
                      Active High: {state.sensors.vibration} mm/s
                    </div>
                  </div>
                </div>

                <div className="pt-3 border-t border-gray-150 flex items-center justify-between text-left">
                  <div>
                    <span className="text-[9px] font-mono text-gray-400 block uppercase font-bold">OEE efficiency</span>
                    <strong className="text-sm font-mono text-gray-900 tracking-widest">{state.sensors.efficiency}%</strong>
                  </div>
                  <div>
                    <span className="text-[9px] font-mono text-gray-400 block uppercase font-bold">UNITS AUDITED</span>
                    <span className="text-xs font-mono font-bold text-gray-700">
                      {state.sensors.unitsActual} / {state.sensors.unitsTarget}
                    </span>
                  </div>
                </div>
              </div>

                       {/* Active Alert Matrix Log Board */}
            <div className="bg-white border border-gray-150 rounded-xl p-5 text-left shadow-xs">
              <div className="flex items-center justify-between mb-4 border-b border-gray-200 pb-2">
                <span className="text-xs font-bold text-gray-905 uppercase flex items-center gap-1">
                  <AlertTriangle className="w-4 h-4 text-red-500" /> Automated Alert Workflow Matrix
                </span>
                <span className="text-[10px] font-mono px-2 py-0.5 bg-red-50 text-red-700 border border-red-150 rounded font-bold">
                  {activeAlarms} Active Alerts Detected
                </span>
              </div>

              <div className="overflow-x-auto no-scrollbar max-h-48 overflow-y-auto industrial-scrollbar">
                <table className="w-full border-collapse">
                  <thead>
                    <tr className="border-b border-gray-250 font-mono text-[10px] text-gray-500 uppercase bg-gray-50/60">
                      <th className="py-2.5 px-3 text-left">ID CODE</th>
                      <th className="py-2.5 px-3 text-left">TIMESTAMP</th>
                      <th className="py-2.5 px-3 text-left">MACHINE NODE</th>
                      <th className="py-2.5 px-3 text-left">METRIC</th>
                      <th className="py-2.5 px-3 text-left">STATUS</th>
                      <th className="py-2.5 px-3 text-right">ACTION</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-150 font-sans text-xs">
                    {state.anomalies.map((ano) => (
                      <tr key={ano.id} className="hover:bg-gray-50/50 transition-colors">
                        <td className="py-3 px-3 font-mono font-semibold text-gray-700">{ano.id}</td>
                        <td className="py-3 px-3 text-gray-500">{ano.timestamp}</td>
                        <td className="py-3 px-3 font-semibold text-gray-900">{ano.machineId}</td>
                        <td className="py-3 px-3 font-mono text-primary font-bold">{ano.value}</td>
                        <td className="py-3 px-3">{getStatusBadge(ano.status)}</td>
                        <td className="py-3 px-3 text-right">
                          {ano.status === "active" ? (
                            <button
                              onClick={() => {
                                setState(prev => ({
                                  ...prev,
                                  anomalies: prev.anomalies.map(a => 
                                    a.id === ano.id ? { ...a, status: "acknowledged" } : a
                                  )
                                }));
                              }}
                              className="px-2.5 py-1 bg-blue-50 hover:bg-primary hover:text-white rounded text-[9px] font-mono font-bold text-primary border border-blue-200 uppercase transition-all cursor-pointer"
                            >
                              Acknowledge
                            </button>
                          ) : ano.status === "acknowledged" ? (
                            <button
                              onClick={() => {
                                setState(prev => ({
                                  ...prev,
                                  anomalies: prev.anomalies.map(a => 
                                    a.id === ano.id ? { ...a, status: "resolved" } : a
                                  )
                                }));
                              }}
                              className="px-2.5 py-1 bg-emerald-50 hover:bg-emerald-600 hover:text-white rounded text-[9px] font-mono font-bold text-emerald-700 border border-emerald-250 uppercase transition-all cursor-pointer"
                            >
                              Resolve
                            </button>
                          ) : (
                            <span className="text-[10px] text-gray-400 font-mono">RESOLVED</span>
                          )}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>

          </div>

          {/* RIGHT SIDE: Interactive Assembly SOP, Simulation Buttons (Colspan 4) */}
          <div className="lg:col-span-4 flex flex-col justify-between gap-6">
            
            {/* 5 Physical Simulation Trigger Buttons */}
            <div className="bg-white border border-gray-150 rounded-xl p-5 text-left space-y-4 shadow-xs">
              <div className="border-b border-gray-200 pb-2">
                <span className="text-xs font-bold text-gray-905 uppercase flex items-center gap-1.5">
                  <Sliders className="w-4 h-4 text-primary" /> Simulation Matrix Triggers
                </span>
                <span className="text-[9px] text-gray-450 font-mono font-bold">OT TESTING BENCH</span>
              </div>

              <div className="flex flex-col gap-2 pt-2">
                
                <button
                  onClick={triggerAnomaly}
                  className="w-full text-left p-3 rounded-lg bg-red-50 hover:bg-red-100/80 border border-red-200 text-red-750 transition-colors flex items-center justify-between group cursor-pointer"
                >
                  <div>
                    <span className="block text-xs font-extrabold uppercase font-sans tracking-wide">01 - Trigger Rotor Anomaly</span>
                    <span className="text-[10px] text-red-650/80 font-medium">Stress thermodynamic heat & vibration</span>
                  </div>
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </button>

                <button
                  onClick={diagnoseVision}
                  className="w-full text-left p-3 rounded-lg bg-blue-50 hover:bg-blue-105-0 border border-blue-200 text-primary transition-colors flex items-center justify-between group cursor-pointer"
                >
                  <div>
                    <span className="block text-xs font-extrabold uppercase font-sans tracking-wide">02 - Cycle Vision Module</span>
                    <span className="text-[10px] text-primary/80 font-medium">Trigger convolutional part analysis scan</span>
                  </div>
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </button>

                <button
                  onClick={nextSopStep}
                  className="w-full text-left p-3 rounded-lg bg-emerald-50 hover:bg-emerald-100/70 border border-emerald-250 text-emerald-750 transition-colors flex items-center justify-between group cursor-pointer"
                >
                  <div>
                    <span className="block text-xs font-extrabold uppercase font-sans tracking-wide">03 - Step Poka-Yoke SOP</span>
                    <span className="text-[10px] text-emerald-650/80 font-medium">Coordinate assembly validation logs</span>
                  </div>
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </button>

                <button
                  onClick={acknowledgeAlerts}
                  className="w-full text-left p-3 rounded-lg bg-yellow-50/60 hover:bg-yellow-101-0 border border-yellow-250 text-yellow-750 transition-colors flex items-center justify-between group cursor-pointer"
                >
                  <div>
                    <span className="block text-xs font-extrabold uppercase font-sans tracking-wide">04 - Acknowledge Feed</span>
                    <span className="text-[10px] text-yellow-650/80 font-medium">Batch resolve active warning alerts</span>
                  </div>
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </button>

                <button
                  onClick={calibrateLeakStation}
                  className="w-full text-left p-3 rounded-lg bg-gray-50 hover:bg-gray-100 border border-gray-200 text-gray-750 transition-colors flex items-center justify-between group cursor-pointer"
                >
                  <div>
                    <span className="block text-xs font-extrabold uppercase font-sans tracking-wide">05 - Reset Leak Sensors</span>
                    <span className="text-[10px] text-gray-500">Zero pressure offset testing margins</span>
                  </div>
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </button>

              </div>
            </div>

            {/* Digital Checklist Assembly SOP Checkpoint (Image 12, 16 visual) */}
            <div className="bg-white border border-gray-150 rounded-xl p-5 text-left flex-1 flex flex-col justify-between shadow-xs">
              <div>
                <div className="flex items-center justify-between mb-4 border-b border-gray-200 pb-2">
                  <span className="text-xs font-bold text-gray-905 uppercase flex items-center gap-1.5">
                    <CheckCircle className="w-4 h-4 text-primary" /> Digital Checklist (Poka-Yoke)
                  </span>
                  <span className="text-[9px] font-mono text-gray-400 font-bold">LINE-1 LOG</span>
                </div>

                <div className="space-y-3.5 pt-2">
                  {state.pokaYoke.steps.map((st, i) => (
                    <div 
                      key={st.text}
                      className="flex items-start gap-2.5 text-xs text-gray-750 bg-gray-50/70 p-2.5 rounded border border-gray-150"
                    >
                      <button
                        onClick={() => {
                          setState(prev => {
                            const u = prev.pokaYoke.steps.map((step, idx) => 
                              idx === i ? { ...step, done: !step.done } : step
                            );
                            return { ...prev, pokaYoke: { ...prev.pokaYoke, steps: u } };
                          });
                        }}
                        className={`mt-0.5 rounded flex items-center justify-center border w-4 h-4 transition-colors cursor-pointer ${
                          st.done 
                            ? "bg-primary border-primary text-white" 
                            : "bg-white border-gray-300"
                        }`}
                      >
                        {st.done && <CheckCircle2 className="w-3.5 h-3.5 text-white" />}
                      </button>
                      <div>
                        <span className={`leading-snug block font-medium ${st.done ? "line-through text-gray-400" : "text-gray-800"}`}>{st.text}</span>
                        <span className="text-[8px] font-mono text-gray-400 uppercase mt-0.5 block font-bold">CALIBRATION STANDARD: +/- 0.05</span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Bottom system broadcast audio feed simulation */}
              <div className="mt-4 pt-3 border-t border-gray-200">
                <span className="text-[8px] font-mono uppercase tracking-widest text-gray-400 font-bold block">BROADCAST SOUND ALERT FEED</span>
                <p className="text-[10px] text-primary font-mono mt-1 font-bold animate-pulse line-clamp-1 flex items-center gap-1">
                  <Radio className="w-3.5 h-3.5 flex-shrink-0" /> {state.pokaYoke.voiceStatus}
                </p>
              </div>
            </div>

          </div>   </div>

        </div>

      </div>
    </section>
  );
}
