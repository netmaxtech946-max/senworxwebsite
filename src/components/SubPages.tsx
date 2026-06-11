/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { 
  ArrowLeft, 
  Globe2, 
  CheckSquare, 
  Cpu, 
  Award, 
  ShieldCheck, 
  Lock,
  Terminal,
  Activity,
  LifeBuoy
} from "lucide-react";
import { SOLUTIONS, CASE_STUDIES } from "../data";

interface SubPagesProps {
  pageName: string;
  onBackToHome: () => void;
  setCurrentPage: (page: string) => void;
}

export default function SubPages({ pageName, onBackToHome, setCurrentPage }: SubPagesProps) {
  
  // Render ABOUT US
  if (pageName === "about") {
    return (
      <div className="pt-28 pb-20 bg-[#F7FAFC] min-h-screen relative overflow-hidden border-t border-gray-150 text-left">
        <div className="absolute inset-0 cyber-grid opacity-10 pointer-events-none" />
        <div className="absolute right-0 top-0 w-96 h-96 bg-blue-100/10 blur-[120px] rounded-full pointer-events-none" />
        
        <div className="max-w-5xl mx-auto px-4 relative z-10">
          <button 
            onClick={onBackToHome}
            className="inline-flex items-center gap-2 text-xs font-mono text-primary hover:text-secondary uppercase mb-8 cursor-pointer font-bold"
          >
            <ArrowLeft className="w-4 h-4" /> Back to Main Site
          </button>

          <span className="text-[10px] uppercase font-mono tracking-widest text-primary block mb-2 font-bold">Corporate profile</span>
          <h1 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-gray-905 tracking-tight leading-none mb-6">
            SenWorx Technologies Inc.
          </h1>

          <p className="text-gray-650 text-sm sm:text-base leading-relaxed max-w-3xl mb-12">
            Established in 2018, SenWorx stands as a pioneering force in the Industry 4.0 software landscape. We deliver end-to-end cyber-physical software platforms to un-bottle shop floor performance and minimize thermal energy waste.
          </p>

          {/* Mission & Vision */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-16">
            <div className="p-6 bg-white border border-gray-150 rounded-xl space-y-3 shadow-xs">
              <div className="p-2.5 bg-blue-50 border border-blue-100 rounded text-primary w-11 flex items-center justify-center shadow-xs">
                <Globe2 className="w-5 h-5" />
              </div>
              <h3 className="text-lg font-bold text-gray-900 font-display">Our Mission</h3>
              <p className="text-xs sm:text-sm text-gray-600 leading-relaxed font-sans">
                To connect physical manufacturing systems with intelligent digital workflows, empowering engineers with absolute data transparency and proactive machine-failure warnings.
              </p>
            </div>

            <div className="p-6 bg-white border border-gray-150 rounded-xl space-y-3 shadow-xs">
              <div className="p-2.5 bg-blue-50 border border-blue-100 rounded text-primary w-11 flex items-center justify-center shadow-xs">
                <Cpu className="w-5 h-5" />
              </div>
              <h3 className="text-lg font-bold text-gray-900 font-display">Our Vision</h3>
              <p className="text-xs sm:text-sm text-gray-600 leading-relaxed font-sans">
                A fully synchronized, carbon-conscious industrial global network where physical defects are eliminated inline, downtime is resolved prior to occurrence, and energy cycles stagger automatically.
              </p>
            </div>
          </div>

          {/* Leadership and Journey */}
          <div className="space-y-6 mb-16">
            <h3 className="text-2xl font-bold text-gray-900 font-display">Executive Leadership Panel</h3>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
              
              <div className="p-5 bg-white border border-gray-150 rounded-lg text-left shadow-xs">
                <div className="h-12 w-12 rounded-full bg-blue-50 border border-blue-100 flex items-center justify-center text-primary font-bold mb-3 font-mono">
                  AS
                </div>
                <h4 className="text-sm font-bold text-gray-950 font-display">Dr. Anton Schmidt</h4>
                <p className="text-[10px] font-mono text-primary uppercase font-bold">Chief Executive & Cybernetics Architect</p>
                <p className="text-xs text-gray-600 mt-2 leading-relaxed">Former Smart Manufacturing Director at Continental AG.</p>
              </div>

              <div className="p-5 bg-white border border-gray-150 rounded-lg text-left shadow-xs">
                <div className="h-12 w-12 rounded-full bg-teal-50 border border-teal-100 flex items-center justify-center text-secondary font-bold mb-3 font-mono">
                  DP
                </div>
                <h4 className="text-sm font-bold text-gray-950 font-display">Devesh Patel</h4>
                <p className="text-[10px] font-mono text-primary uppercase font-bold">VP of Engineering & OT Security</p>
                <p className="text-xs text-gray-600 mt-2 leading-relaxed">Specialist in Modbus / OPC-UA low-latency ingestion protocols.</p>
              </div>

              <div className="p-5 bg-white border border-gray-150 rounded-lg text-left shadow-xs">
                <div className="h-12 w-12 rounded-full bg-orange-50 border border-orange-100 flex items-center justify-center text-[#FF7A00] font-bold mb-3 font-mono">
                  MD
                </div>
                <h4 className="text-sm font-bold text-gray-950 font-display">Marc-Antoine Dubois</h4>
                <p className="text-[10px] font-mono text-primary uppercase font-bold">Global Customer Success Lead</p>
                <p className="text-xs text-gray-600 mt-2 leading-relaxed">Oversees SLA compliance for 50+ smart factories across Europe.</p>
              </div>

            </div>
          </div>

          {/* Plant Certifications and Compliance */}
          <div className="p-6 bg-white border border-gray-200 rounded-xl flex flex-col sm:flex-row items-center justify-between gap-6 shadow-xs text-left">
            <div className="space-y-2 max-w-2xl">
              <span className="text-xs font-mono text-primary font-bold">CERTIFICATE VERIFICATION</span>
              <h4 className="text-lg font-bold text-gray-905 font-display">Standardized Industrial Cybersecurity Compliance</h4>
              <p className="text-xs text-gray-500 font-sans">
                Our platform architectures adhere strictly to ISO/IEC 27001 data protection and NERC CIP critical infrastructure guidelines.
              </p>
            </div>
            <div className="flex gap-2 flex-wrap">
              <span className="px-2.5 py-1 bg-gray-50 border border-gray-200 text-[9px] font-mono font-bold text-gray-700 shadow-3xs">ISO 27001</span>
              <span className="px-2.5 py-1 bg-gray-50 border border-gray-200 text-[9px] font-mono font-bold text-gray-700 shadow-3xs">NIST-OT</span>
              <span className="px-2.5 py-1 bg-gray-50 border border-gray-200 text-[9px] font-mono font-bold text-gray-700 shadow-3xs">OPC-COMPLIANT</span>
            </div>
          </div>

        </div>
      </div>
    );
  }

  // Handle SOLUTION specific sub-pages
  if (pageName.startsWith("solution-")) {
    const solId = pageName.replace("solution-", "");
    const solObj = SOLUTIONS.find(s => s.id === solId);
    
    if (solObj) {
      return (
        <div className="pt-28 pb-20 bg-[#F7FAFC] min-h-screen relative overflow-hidden border-t border-gray-150 text-left">
          <div className="absolute inset-0 cyber-grid opacity-10 pointer-events-none" />
          <div className="absolute right-0 top-0 w-96 h-96 bg-blue-100/10 pointer-events-none rounded-full" />
          
          <div className="max-w-5xl mx-auto px-4 relative z-10">
            <button 
              onClick={onBackToHome}
              className="inline-flex items-center gap-2 text-xs font-mono text-primary hover:text-secondary uppercase mb-8 cursor-pointer font-bold"
            >
              <ArrowLeft className="w-4 h-4" /> Back to Main Site
            </button>

            <span className="text-[10px] uppercase font-mono tracking-widest text-primary block mb-2 font-bold font-mono">Dedicated solution spec page</span>
            <h1 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-gray-950 tracking-tight leading-none mb-4">
              {solObj.title} Solutions
            </h1>
            
            <p className="text-gray-500 text-sm max-w-3xl mb-8 leading-relaxed font-semibold">
              OT IP Class: Secure {solObj.id.toUpperCase()} Gateway Integrations
            </p>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-start mb-12">
              <div className="md:col-span-2 space-y-6">
                <div className="bg-white border border-gray-150 rounded-xl p-6 space-y-4 shadow-xs">
                  <h3 className="text-lg font-bold text-gray-905 font-display">Technical System Architecture</h3>
                  <p className="text-xs sm:text-sm text-gray-700 leading-relaxed font-sans">
                    {solObj.longDesc}
                  </p>
                </div>

                <div className="bg-white border border-gray-150 rounded-xl p-6 space-y-4 shadow-xs">
                  <h3 className="text-lg font-bold text-gray-905 font-display">Proactive Safeguards</h3>
                  <div className="space-y-3">
                    {solObj.features.map(f => (
                      <div key={f} className="flex gap-2 text-xs sm:text-sm text-gray-650 items-start">
                        <CheckSquare className="w-4 h-4 text-primary flex-shrink-0 mt-0.5" />
                        <span>{f}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* Sidebar with statistics targets */}
              <div className="bg-white border border-gray-150 p-6 rounded-xl space-y-6 shadow-xs">
                <div>
                  <span className="text-[9px] font-mono tracking-widest text-gray-400 font-bold uppercase block mb-3">AUDITED TARGET SLAS</span>
                  <div className="divide-y divide-gray-100">
                    {solObj.kpis.map(k => (
                      <div key={k.label} className="py-2.5 flex justify-between items-center">
                        <span className="text-xs text-gray-550 font-medium">{k.label}</span>
                        <span className="text-sm font-bold text-primary font-mono">{k.value}</span>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="pt-4 border-t border-gray-150 text-gray-505 text-[11px] space-y-1.5 font-mono font-bold">
                  <div className="flex justify-between">
                    <span>STATUS</span>
                    <span className="text-emerald-600">CERTIFIED</span>
                  </div>
                  <div className="flex justify-between">
                    <span>SECURITY</span>
                    <span className="text-gray-700">AES-256</span>
                  </div>
                </div>

                <button 
                  onClick={() => setCurrentPage("contact")}
                  className="w-full py-2.5 bg-primary text-white hover:bg-blue-700 rounded text-xs font-bold uppercase tracking-wider text-center cursor-pointer shadow-xs transition-colors"
                >
                  Consult an OT Architect
                </button>
              </div>
            </div>

          </div>
        </div>
      );
    }
  }

  // Handle case study page
  if (pageName.startsWith("case-study-")) {
    const studyId = pageName.replace("case-study-", "");
    const study = CASE_STUDIES.find(s => s.id === studyId);
    
    if (study) {
      return (
        <div className="pt-28 pb-20 bg-[#F7FAFC] min-h-screen relative overflow-hidden border-t border-gray-150 text-left">
          <div className="absolute inset-0 cyber-grid opacity-10 pointer-events-none" />
          
          <div className="max-w-4xl mx-auto px-4 relative z-10">
            <button 
              onClick={onBackToHome}
              className="inline-flex items-center gap-2 text-xs font-mono text-primary hover:text-secondary uppercase mb-8 cursor-pointer font-bold"
            >
              <ArrowLeft className="w-4 h-4" /> Back to Main Site
            </button>

            <div className="flex items-center gap-2 mb-2">
              <span className="text-[10px] uppercase font-mono tracking-widest text-primary bg-blue-50 border border-blue-100 p-1 px-2.5 rounded font-bold">
                {study.industry}
              </span>
              <span className="text-xs text-gray-505 font-bold">&bull; Third-Party Audited</span>
            </div>

            <h1 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-gray-905 tracking-tight leading-none mb-6">
              {study.title}
            </h1>

            <p className="text-gray-700 text-sm sm:text-base leading-relaxed mb-8 max-w-2xl font-semibold">
              {study.summary}
            </p>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12">
              
              <div className="md:col-span-2 space-y-6 text-left">
                <div className="bg-white border border-gray-150 rounded-xl p-6 text-gray-700 text-xs sm:text-sm leading-relaxed space-y-4 shadow-xs">
                  <h3 className="text-lg font-bold text-gray-905 font-display">Integration Strategy Breakdown</h3>
                  <p>
                    SenWorx engineers deployed localized gateway units compatible with standard CNC machines or welding loops, tunneling time-series metrics over secure cloud telemetry models.
                  </p>
                  <p>
                    This continuous analysis resolved historic blindspots, identifying subtle, sub-harmonic bearing changes prior to thermal friction anomalies.
                  </p>
                </div>

                <div className="bg-white border border-gray-150 rounded-xl p-6 space-y-4 shadow-xs">
                  <h3 className="text-lg font-bold text-gray-905 font-display">Achieved Plant Audit Milestones</h3>
                  <div className="space-y-3">
                    {study.results.map(r => (
                      <div key={r} className="flex gap-2.5 text-xs text-gray-600 items-start">
                        <CheckSquare className="w-4 h-4 text-emerald-600 flex-shrink-0 mt-0.5" />
                        <span>{r}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              <div className="bg-white border border-gray-150 rounded-xl p-6 text-center space-y-4 shadow-xs">
                <span className="text-[10px] font-mono uppercase text-gray-400 font-bold block">KEY PROJECT ROI</span>
                <span className="text-4xl sm:text-5xl font-extrabold text-[#FF7A00] font-mono block animate-pulse">
                  {study.kpiValue}
                </span>
                <span className="text-xs text-gray-500 font-display block leading-snug font-medium">
                  {study.kpiLabel} Corrected Output Improvement
                </span>
                <div className="pt-4 border-t border-gray-150 text-left text-[10px] font-mono text-gray-505 space-y-1 font-bold">
                  <div>CLIENT: {study.client.toUpperCase()}</div>
                  <div className="text-emerald-700">AUDITED STATUS: VALIDATED</div>
                </div>
              </div>

            </div>

          </div>
        </div>
      );
    }
  }

  return (
    <div className="pt-28 pb-20 bg-[#F7FAFC] text-center text-gray-900 min-h-screen border-t border-gray-150 flex items-center justify-center">
      <div className="max-w-md mx-auto space-y-4 shadow-xs bg-white border border-gray-200 p-8 rounded-2xl text-left">
        <h3 className="text-xl font-bold font-mono text-primary">OT SYSTEM EXCEPTION [404]</h3>
        <p className="text-gray-505 text-xs leading-relaxed">The requested technical subpage cannot be resolved over the active network.</p>
        <button onClick={onBackToHome} className="text-xs text-primary font-bold hover:underline cursor-pointer">&larr; Return to main site</button>
      </div>
    </div>
  );
}
