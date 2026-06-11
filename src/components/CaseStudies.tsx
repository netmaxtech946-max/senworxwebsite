/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from "react";
import { CASE_STUDIES } from "../data";
import { ArrowRight, CheckCircle2, ChevronRight, BarChart3, TrendingUp } from "lucide-react";

interface CaseStudiesProps {
  onSelectCaseStudy: (page: string) => void;
}

export default function CaseStudies({ onSelectCaseStudy }: CaseStudiesProps) {
  const [activeCase, setActiveCase] = useState(0);

  return (
    <section id="case-studies-section" className="py-24 bg-[#F7FAFC] relative overflow-hidden border-t border-gray-150">
      <div className="absolute inset-0 cyber-grid opacity-10 pointer-events-none" />
      <div className="absolute right-0 top-0 w-96 h-96 bg-blue-100/10 blur-[120px] rounded-full pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="mb-16">
          <span className="text-xs font-bold font-mono uppercase tracking-[0.2em] text-primary px-3.5 py-1.5 bg-blue-50 border border-blue-100 rounded-full">
            IMPACT IN METRICS
          </span>
          <h2 className="mt-4 text-3xl sm:text-4xl lg:text-5xl font-extrabold font-display text-gray-905 tracking-tight leading-tight">
            Proven Industrial Case Histories
          </h2>
          <p className="mt-4 text-gray-500 text-sm sm:text-base leading-relaxed max-w-2xl">
            See how international manufacturing organizations implemented SenWorx smart frameworks to resolve downtime bottlenecks, optimize power surges, and achieve near-zero defects.
          </p>
        </div>

        {/* Case Studies Tabs Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Quick-choice Switcher list */}
          <div className="lg:col-span-4 space-y-3">
            {CASE_STUDIES.map((study, idx) => (
              <button
                key={study.id}
                onClick={() => setActiveCase(idx)}
                className={`w-full text-left p-5 rounded-xl border transition-all duration-300 flex items-center justify-between group cursor-pointer ${
                  activeCase === idx 
                    ? "bg-white border-primary shadow-sm shadow-primary/5" 
                    : "bg-gray-50/50 border-gray-200 hover:bg-white"
                }`}
              >
                <div>
                  <span className="text-[9px] font-mono uppercase text-gray-400 tracking-widest block mb-1 font-bold">
                    {study.industry}
                  </span>
                  <h3 className={`text-sm sm:text-base font-bold font-display ${
                    activeCase === idx ? "text-primary" : "text-gray-700 group-hover:text-primary transition-colors"
                  }`}>
                    {study.client}
                  </h3>
                </div>
                <ChevronRight className={`w-4 h-4 transition-transform ${
                  activeCase === idx ? "text-primary translate-x-1" : "text-gray-400 group-hover:text-gray-600"
                }`} />
              </button>
            ))}
          </div>

          {/* Active Case Study Detailed Card */}
          <div className="lg:col-span-8 bg-white border border-gray-150 rounded-2xl overflow-hidden p-6 sm:p-8 grid grid-cols-1 md:grid-cols-12 gap-8 relative shadow-xs">
            <div className="absolute right-0 top-0 w-80 h-80 bg-blue-105-0/10 blur-3xl pointer-events-none rounded-full" />

            {/* Left side info block */}
            <div className="md:col-span-7 flex flex-col justify-between space-y-6 text-left">
              
              <div className="space-y-4">
                <div className="flex items-center gap-2">
                  <span className="text-[10px] uppercase font-mono tracking-wider px-2 py-0.5 bg-gray-50 border border-gray-200 text-gray-600 rounded font-bold">
                    {CASE_STUDIES[activeCase].industry}
                  </span>
                  <span className="text-xs text-gray-500">&bull; Verified Deployment</span>
                </div>
                
                <h3 className="text-xl sm:text-2xl font-bold font-display text-gray-950">
                  {CASE_STUDIES[activeCase].title}
                </h3>
                
                <p className="text-xs sm:text-sm text-gray-600 leading-relaxed font-sans">
                  {CASE_STUDIES[activeCase].summary}
                </p>

                {/* Bullets */}
                <div className="space-y-2 pt-2">
                  <h4 className="text-[10px] font-mono uppercase tracking-widest text-gray-400 font-bold">Key Audit Achievements</h4>
                  {CASE_STUDIES[activeCase].results.map((res) => (
                    <div key={res} className="flex items-start gap-2.5 text-xs text-gray-500">
                      <CheckCircle2 className="w-4 h-4 text-[#00B8A9] flex-shrink-0 mt-0.5" />
                      <span>{res}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Dynamic click-navigation info link */}
              <div className="mt-4">
                <button 
                  onClick={() => onSelectCaseStudy(`case-study-${CASE_STUDIES[activeCase].id}`)}
                  className="px-4 py-2 text-xs font-bold uppercase tracking-wider bg-primary text-white border border-primary rounded-lg hover:bg-blue-700 hover:shadow-xs transition-all flex items-center gap-1.5 cursor-pointer animate-fade-in"
                >
                  Read Detailed Integration Report <ArrowRight className="w-4 h-4" />
                </button>
              </div>

            </div>

            {/* Right side metric summary visualizer */}
            <div className="md:col-span-5 flex flex-col justify-center items-center bg-gray-50 border border-gray-200 rounded-xl p-6 text-center min-h-[220px]">
              
              <div className="p-3 bg-white border border-gray-150 rounded-full mb-3 shadow-xs">
                <TrendingUp className="w-8 h-8 text-primary animate-pulse" />
              </div>
              
              <span className="text-[10px] font-mono uppercase text-gray-400 tracking-wider font-bold">
                {CASE_STUDIES[activeCase].kpiLabel}
              </span>
              
              <span className="text-4xl sm:text-5xl font-extrabold font-display text-[#FF7A00] mt-2 font-mono">
                {CASE_STUDIES[activeCase].kpiValue}
              </span>
              
              <span className="text-xs font-mono text-emerald-700 uppercase mt-4 block leading-tight px-3 py-1 bg-emerald-50 border border-emerald-150 rounded-full tracking-wider font-bold">
                Audited ROI Target Achieved
              </span>
              
              <p className="mt-4 text-[10px] font-sans text-gray-400 leading-snug">
                Reporting system securely audited by third-party industrial validation teams.
              </p>

            </div>

          </div>

        </div>

      </div>
    </section>
  );
}
