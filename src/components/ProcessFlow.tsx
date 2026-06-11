/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from "react";
import { 
  Cpu, 
  Database, 
  CloudSun, 
  Brain, 
  AreaChart, 
  Sparkles,
  ArrowRight
} from "lucide-react";

interface WorkflowStep {
  id: number;
  label: string;
  sub: string;
  icon: any;
  desc: string;
  techStack: string;
}

export default function ProcessFlow() {
  const [activeStep, setActiveStep] = useState(0);

  const steps: WorkflowStep[] = [
    {
      id: 0,
      label: "Sensors & Edge",
      sub: "Physical Layer",
      icon: Cpu,
      desc: "Physical installation of high-frequency vibration sensors, digital calipers, thermodynamic sensors, and smart meters directly onto active manufacturing lines.",
      techStack: "OPC-UA gateway, Modbus TCP, IO-Link nodes"
    },
    {
      id: 1,
      label: "Data Ingestion",
      sub: "Edge Processing",
      icon: Database,
      desc: "Continuous sub-second scanning and edge-buffering lines. Aggregating high-volume telemetry packets, filtering static noise, and validating schemas.",
      techStack: "Apache Kafka, SQLite caches, MQTT Broker"
    },
    {
      id: 2,
      label: "Cloud Integration",
      sub: "Unified Data Model",
      icon: CloudSun,
      desc: "Inbound secure streaming to our centralized cloud lake. Building structured time-series schemas that correspond to fully mapped digital twins.",
      techStack: "TLS 1.3, TimeScaleDB / Firestore clusters, OPC Unified"
    },
    {
      id: 3,
      label: "Industrial AI Analytics",
      sub: "Smart Inference",
      icon: Brain,
      desc: "Deploying deep convolutional neural networks and Fast Fourier vibration spectrum models to monitor active components and calculate deterioration curves.",
      techStack: "TensorFlow RT, Custom Vibration FFT models, Anomaly Net"
    },
    {
      id: 4,
      label: "Smart Decison Matrix",
      sub: "Automated Workflows",
      icon: AreaChart,
      desc: "Closed-loop feedback loops pushing corrective parameters to PLC controllers, sending alert actions, and scheduling preventative maintenance.",
      techStack: "Bidirectional SCADA websockets, SAP alert queues"
    },
    {
      id: 5,
      label: "Enhanced Productivity",
      sub: "Tangible Returns",
      icon: Sparkles,
      desc: "Achieve near-perfect asset uptime, eliminate catastrophic failure incidents, streamline inventory replenishment, and maximize overall OEE.",
      techStack: "+18% Output, 0 ppm Defects, 85% less downtime"
    }
  ];

  return (
    <section id="process-section" className="py-24 bg-[#F7FAFC] border-t border-gray-100 relative overflow-hidden">
      <div className="absolute left-0 top-0 w-80 h-80 bg-blue-50/50 blur-[120px] rounded-full pointer-events-none" />
      <div className="absolute right-0 bottom-0 w-96 h-96 bg-emerald-53-5 blur-[150px] rounded-full pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-20">
          <span className="text-xs font-bold font-mono uppercase tracking-[0.2em] text-primary px-3.5 py-1.5 bg-blue-50 border border-blue-100 rounded-full">
            The Industry 4.0 Blueprint
          </span>
          <h2 className="mt-4 text-3xl sm:text-4xl lg:text-5xl font-extrabold font-display text-gray-905 tracking-tight">
            How Operational Technology Meets IT
          </h2>
          <p className="mt-4 text-gray-600 text-sm sm:text-base leading-relaxed">
            Follow our fully integrated automated data cycle journey below, running from your physical machines to predictive smart workflows.
          </p>
        </div>

        {/* Workflow Diagram */}
        <div className="relative mb-16 px-4 py-8 bg-white rounded-2xl border border-gray-150 shadow-sm">
          
          {/* Animated Connecting SVG Path (Desktop only) */}
          <div className="absolute top-[48px] left-[10%] right-[10%] h-[3px] pointer-events-none hidden lg:block">
            <svg className="w-full h-full" overflow="visible">
              <line 
                x1="0%" y1="50%" x2="100%" y2="50%" 
                stroke="rgba(0, 102, 204, 0.1)" strokeWidth="3" 
              />
              <line 
                x1="0%" y1="50%" x2="100%" y2="50%" 
                stroke="rgb(0, 102, 204)" strokeWidth="3.5" 
                className="animate-flow-dash"
              />
            </svg>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6 relative z-10">
            {steps.map((step, idx) => {
              const IconComp = step.icon;
              const isActive = activeStep === idx;
              return (
                <button
                  key={step.id}
                  onClick={() => setActiveStep(idx)}
                  className="flex flex-col items-center group cursor-pointer text-center relative focus:outline-none"
                >
                  {/* Step bubble */}
                  <div className={`relative flex items-center justify-center w-14 h-14 rounded-full border transition-all duration-300 ${
                    isActive 
                      ? "bg-primary border-primary text-white scale-110 shadow-lg shadow-primary/20" 
                      : "bg-gray-50 border-gray-150 text-gray-500 group-hover:border-primary/30 group-hover:text-primary"
                  }`}>
                    <IconComp className="w-6 h-6" />
                    
                    {/* Pulsing glow ring on active */}
                    {isActive && (
                      <span className="absolute -inset-1 rounded-full border border-primary/40 animate-ping opacity-60" />
                    )}

                    {/* Step marker count indicator */}
                    <span className="absolute -top-1 -right-1 text-[9px] font-mono leading-none bg-gray-105-0 px-1 border border-gray-200 text-gray-600 rounded">
                      0{step.id + 1}
                    </span>
                  </div>

                  <h3 className={`mt-4 text-xs font-bold font-display tracking-wide uppercase transition-colors ${
                    isActive ? "text-primary" : "text-gray-800 group-hover:text-primary"
                  }`}>
                    {step.label}
                  </h3>
                  
                  <span className="text-[10px] text-gray-400 font-mono mt-0.5 uppercase tracking-widest">{step.sub}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Active Step Details Card */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 bg-white border border-gray-150 rounded-xl p-8 shadow-md relative overflow-hidden">
          {/* Active node grid glow background */}
          <div className="absolute right-0 bottom-0 w-80 h-80 bg-gradient-to-tr from-primary/5 to-secondary/5 pointer-events-none rounded-full blur-3xl opacity-40" />

          <div className="md:col-span-2 space-y-4">
            <div className="flex items-center gap-2">
              <span className="text-xs font-mono px-2 py-0.5 bg-blue-50 text-primary border border-blue-100 rounded">
                STAGE 0{steps[activeStep].id + 1}
              </span>
              <span className="text-xs font-mono text-gray-400 uppercase font-bold">
                ACTIVE CONTROLLER PIPELINE
              </span>
            </div>
            
            <h3 className="text-2xl font-bold font-display text-gray-905">
              {steps[activeStep].label} &mdash; <span className="text-gray-500 font-normal">{steps[activeStep].sub}</span>
            </h3>
            
            <p className="text-gray-600 text-sm sm:text-base leading-relaxed max-w-2xl">
              {steps[activeStep].desc}
            </p>
          </div>

          <div className="flex flex-col justify-end p-5 bg-gray-50 border border-gray-100 rounded-lg">
            <span className="text-[10px] font-mono text-gray-400 uppercase tracking-widest font-bold">OT INTEGRATION TECH</span>
            <div className="text-sm font-bold text-primary font-mono mt-1">
              {steps[activeStep].techStack}
            </div>
            <div className="mt-4 pt-4 border-t border-gray-200 flex items-center justify-between text-[11px] text-gray-500">
              <span>Automatic data retry locks</span>
              <span className="font-mono text-emerald-600 font-bold">ACTIVE</span>
            </div>
          </div>
        </div>

      </div>
    </section>
  );
}
