/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from "react";
import { 
  SOLUTIONS 
} from "../data";
import { 
  Network, 
  Cpu, 
  Activity, 
  Wrench, 
  Eye, 
  Zap, 
  Sliders, 
  Radio, 
  BarChart3, 
  LayoutDashboard, 
  CheckSquare, 
  BrainCircuit,
  ArrowRight,
  ShieldCheck,
  X
} from "lucide-react";

interface SolutionsProps {
  onSelectSolution: (page: string) => void;
}

export default function Solutions({ onSelectSolution }: SolutionsProps) {
  const [selectedId, setSelectedId] = useState<string | null>(null);

  const getSolutionIcon = (iconName: string, sizeClass = "w-6 h-6") => {
    switch (iconName) {
      case "Network": return <Network className={`${sizeClass} text-primary`} />;
      case "Cpu": return <Cpu className={`${sizeClass} text-emerald-600`} />;
      case "Activity": return <Activity className={`${sizeClass} text-primary`} />;
      case "Wrench": return <Wrench className={`${sizeClass} text-[#FF7A00]`} />;
      case "Eye": return <Eye className={`${sizeClass} text-purple-600`} />;
      case "Zap": return <Zap className={`${sizeClass} text-[#FF7A00]`} />;
      case "Sliders": return <Sliders className={`${sizeClass} text-primary`} />;
      case "Radio": return <Radio className={`${sizeClass} text-indigo-600`} />;
      case "BarChart3": return <BarChart3 className={`${sizeClass} text-primary`} />;
      case "LayoutDashboard": return <LayoutDashboard className={`${sizeClass} text-teal-600`} />;
      case "CheckSquare": return <CheckSquare className={`${sizeClass} text-rose-600`} />;
      case "BrainCircuit": return <BrainCircuit className={`${sizeClass} text-secondary`} />;
      default: return <Cpu className={`${sizeClass} text-gray-400`} />;
    }
  };

  return (
    <section id="solutions-section" className="py-24 bg-[#F7FAFC] cyber-grid relative border-t border-gray-100">
      {/* Subtle glow items */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-full max-w-7xl h-96 bg-blue-50/40 blur-[150px] rounded-full pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-xs font-bold font-mono uppercase tracking-[0.2em] text-primary px-3.5 py-1.5 bg-blue-50 border border-blue-100 rounded-full">
            Engineering Excellence
          </span>
          <h2 className="mt-4 text-3xl sm:text-4xl lg:text-5xl font-extrabold font-display text-gray-900 tracking-tight leading-tight">
            Comprehensive Industry 4.0 Solutions
          </h2>
          <p className="mt-4 text-gray-600 text-sm sm:text-base leading-relaxed">
            From smart high-speed sensors to machine learning pipelines, SenWorx integrates legacy architectures with autonomous cloud dashboards.
          </p>
        </div>

        {/* 12 Solutions Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {SOLUTIONS.map((sol) => {
            const isExpanded = selectedId === sol.id;
            return (
              <div 
                key={sol.id}
                id={`sol-card-${sol.id}`}
                className={`group relative rounded-xl border p-6 transition-all duration-300 transform ${
                  isExpanded 
                    ? "bg-white border-primary/30 shadow-xl col-span-1 md:col-span-2 lg:col-span-3 scale-[0.99]" 
                    : "bg-white border-gray-200/85 hover:border-primary/20 hover:-translate-y-1 hover:shadow-md"
                }`}
              >
                {/* Background light gradient on hover */}
                <div className="absolute -inset-px rounded-xl bg-gradient-to-br from-blue-50 to-emerald-50 opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none" />

                {/* Normal State Card Layout */}
                <div className="flex flex-col h-full justify-between relative z-10">
                  <div>
                    <div className="flex items-center justify-between mb-4">
                      <div className="p-3 bg-[#F7FAFC] border border-gray-100 rounded-lg group-hover:bg-blue-50 group-hover:border-primary/20 transition-colors">
                        {getSolutionIcon(sol.icon)}
                      </div>
                      <span className="text-[10px] font-mono uppercase text-gray-400 tracking-wider font-bold">
                        SECURE OT SYSTEM
                      </span>
                    </div>

                    <h3 className="text-lg font-bold text-gray-900 group-hover:text-primary transition-colors duration-200">
                      {sol.title}
                    </h3>
                    <p className="mt-2 text-xs sm:text-sm text-gray-650 leading-relaxed line-clamp-3">
                      {sol.shortDesc}
                    </p>
                  </div>

                  {/* Expanded Detailed Layout (inline) */}
                  {isExpanded && (
                    <div className="mt-6 pt-6 border-t border-gray-100 grid grid-cols-1 lg:grid-cols-3 gap-6 animate-fade-in text-left">
                      <div className="lg:col-span-2 space-y-4">
                        <h4 className="text-sm font-semibold tracking-wide uppercase text-primary font-display">TECHNICAL PROFILE SUMMARY</h4>
                        <p className="text-xs sm:text-sm text-gray-650 leading-relaxed">
                          {sol.longDesc}
                        </p>
                        
                        <div className="space-y-2">
                          <h4 className="text-xs font-semibold uppercase tracking-wider text-gray-500">Core Features & Integrations</h4>
                          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                            {sol.features.map((feat) => (
                              <div key={feat} className="flex items-start gap-2 text-xs text-gray-600">
                                <ShieldCheck className="w-4 h-4 text-secondary flex-shrink-0 mt-0.5" />
                                <span>{feat}</span>
                              </div>
                            ))}
                          </div>
                        </div>
                      </div>

                      <div className="bg-gray-50 rounded-lg p-4 border border-gray-100 flex flex-col justify-between">
                        <div>
                          <h4 className="text-xs font-bold text-gray-500 uppercase tracking-widest mb-3 font-mono">CLIENT SLA EXPECTATIONS</h4>
                          <div className="divide-y divide-gray-150">
                            {sol.kpis.map((kpi) => (
                              <div key={kpi.label} className="py-2.5 flex justify-between items-center">
                                <span className="text-xs text-gray-500">{kpi.label}</span>
                                <span className="text-sm font-bold text-gray-800 font-mono">{kpi.value}</span>
                              </div>
                            ))}
                          </div>
                        </div>
                        <div className="mt-4 flex gap-2">
                          <button 
                            onClick={(e) => {
                              e.stopPropagation();
                              onSelectSolution(`solution-${sol.id}`);
                            }}
                            className="flex-1 px-4 py-2 bg-gradient-to-r from-primary to-brand-blue-600 rounded-lg text-xs font-bold text-white hover:opacity-90 text-center uppercase tracking-wider cursor-pointer shadow-xs"
                          >
                            Explore Solution Webpage
                          </button>
                        </div>
                      </div>
                    </div>
                  )}

                  <div className="mt-6 flex justify-between items-center relative z-10">
                    <button 
                      onClick={() => setSelectedId(isExpanded ? null : sol.id)}
                      className={`text-xs font-bold uppercase tracking-wider flex items-center gap-1.5 transition-colors duration-200 cursor-pointer ${
                        isExpanded ? "text-primary hover:text-brand-blue-600" : "text-gray-800 group-hover:text-primary"
                      }`}
                    >
                      {isExpanded ? (
                        <>
                          <X className="w-4 h-4" /> Collapse Spec
                        </>
                      ) : (
                        <>
                          Build Spec <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                        </>
                      )}
                    </button>
                    {!isExpanded && (
                      <span className="text-[10px] text-gray-400 font-mono">
                        [ID: {sol.id.slice(0, 4).toUpperCase()}]
                      </span>
                    )}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
