/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Cpu, ShieldAlert, Sliders, ArrowRight, Activity, Wrench, Eye, MessageSquare, Flame } from "lucide-react";

interface HeroProps {
  setCurrentPage: (page: string) => void;
}

export default function Hero({ setCurrentPage }: HeroProps) {
  return (
    <section id="hero-section" className="relative pt-32 pb-24 sm:pt-40 sm:pb-36 overflow-hidden bg-gradient-to-b from-[#F0F7FF] via-[#F7FAFC] to-white">
      
      {/* Cyber lines and grids backdrop */}
      <div className="absolute inset-0 cyber-grid opacity-60 pointer-events-none" />
      
      {/* Soft background lighting effects */}
      <div className="absolute right-0 top-0 w-full h-[520px] bg-gradient-to-b from-blue-50/70 via-gray-100/50 to-transparent pointer-events-none blur-[100px]" />
      <div className="absolute left-1/4 bottom-10 w-96 h-96 bg-blue-105-10 blur-[130px] rounded-full pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center lg:text-left">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Headline Texts Column */}
          <div className="lg:col-span-7 space-y-6">
            
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 bg-blue-50 border border-blue-100 rounded-full animate-fade-in shadow-xs">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-secondary opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-secondary"></span>
              </span>
              <span className="text-[10px] sm:text-xs font-mono font-bold tracking-wider text-primary uppercase">
                Enterprise Industry 4.0 Partner
              </span>
            </div>

            <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-extrabold tracking-tight font-display text-gray-900 leading-tight">
              Transforming Manufacturing Through{" "}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#0066CC] to-[#00B8A9]">
                Industrial IoT & Industry 4.0
              </span>
            </h1>

            <p className="text-gray-600 text-sm sm:text-base md:text-lg leading-relaxed max-w-2xl mx-auto lg:mx-0">
              Empower your smart factories, automate production lines, and deploy AI-powered predictive intelligence. Maximize uptime, reduce waste, and transform operational data into bottom-line profitability.
            </p>

            {/* Action buttons with requested literally "Book Demo" and "Talk to Expert" */}
            <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4 pt-4">
              <button
                onClick={() => {
                  const el = document.getElementById("contact-section");
                  if (el) el.scrollIntoView({ behavior: "smooth" });
                  else setCurrentPage("contact");
                }}
                className="w-full sm:w-auto px-8 py-4 bg-primary text-white hover:bg-brand-blue-600 rounded-xl text-sm font-semibold uppercase tracking-wider hover:scale-[1.01] active:scale-95 transition-all shadow-md hover:shadow-primary/20 flex items-center justify-center gap-2 cursor-pointer"
              >
                Book Demo
                <ArrowRight className="w-4 h-4" />
              </button>
              
              <button
                onClick={() => {
                  const el = document.getElementById("contact-section");
                  if (el) el.scrollIntoView({ behavior: "smooth" });
                  else setCurrentPage("contact");
                }}
                className="w-full sm:w-auto px-8 py-4 bg-white border border-gray-250 hover:bg-gray-50 rounded-xl text-sm font-semibold uppercase tracking-wider text-gray-800 transition-all flex items-center justify-center gap-2 cursor-pointer shadow-sm"
              >
                <MessageSquare className="w-4 h-4 text-primary" />
                Talk to Expert
              </button>
            </div>

            {/* Premium industrial telemetry metrics */}
            <div className="pt-8 border-t border-gray-200 grid grid-cols-3 gap-6 items-center">
              <div>
                <span className="block text-[9px] font-mono tracking-widest text-gray-500 uppercase leading-none mb-1">Gateway Ingestion</span>
                <span className="text-sm font-bold text-gray-800 font-mono">1.2M metrics/sec</span>
              </div>
              <div>
                <span className="block text-[9px] font-mono tracking-widest text-gray-500 uppercase leading-none mb-1">Secure Protocol</span>
                <span className="text-sm font-bold text-gray-800 font-mono">OPC-UA / MQTTs</span>
              </div>
              <div>
                <span className="block text-[9px] font-mono tracking-widest text-gray-500 uppercase leading-none mb-1">Edge Latency</span>
                <span className="text-sm font-bold text-gray-800 font-mono">&lt; 15ms AI Inference</span>
              </div>
            </div>

          </div>

          {/* Right Floating Diagram Illustration (Colspan 5) */}
          <div className="lg:col-span-5 relative hidden lg:block">
            <div className="relative mx-auto max-w-sm w-full aspect-square bg-white rounded-2xl border border-gray-200/80 p-6 flex flex-col justify-between overflow-hidden shadow-xl backdrop-blur-sm">
              <div className="absolute top-0 right-0 w-44 h-44 bg-blue-500/5 blur-[50px] pointer-events-none rounded-full" />
              
              <div className="flex items-center justify-between border-b border-gray-100 pb-3">
                <div className="flex items-center gap-2">
                  <Activity className="w-5 h-5 text-primary animate-pulse" />
                  <span className="text-xs font-bold text-gray-800 uppercase font-mono">LIVE FACTORY CYBER-LINK</span>
                </div>
                <span className="text-[10px] font-mono text-secondary bg-emerald-50 border border-emerald-200 px-2.5 py-1 rounded-full font-bold uppercase animate-pulse">
                  ACTIVE
                </span>
              </div>

              {/* Connected high-tech graphics illustration */}
              <div className="relative h-44 w-full overflow-hidden rounded-lg my-3 border border-gray-100 shadow-inner group">
                <img 
                  src="/src/assets/images/smart_factory_hero_1780894956267.png" 
                  alt="SenWorx Industry 4.0 Automated Production Assembly Line" 
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" 
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent pointer-events-none" />
              </div>

              {/* Hidden Illustration Fallback */}
              <div className="relative h-44 w-full flex items-center justify-center hidden">
                <div className="absolute w-28 h-28 rounded-full border border-dashed border-primary/20 animate-spin opacity-50" />
                <div className="absolute w-36 h-36 rounded-full border border-dashed border-secondary/15 animate-spin opacity-40 [animation-direction:reverse]" />
                
                <div className="p-4 bg-blue-50 border border-primary/20 rounded-full text-primary relative z-10 glow-blue">
                  <Cpu className="w-7 h-7" />
                </div>

                <div className="absolute top-2 left-2 p-2 bg-white border border-gray-100 rounded-lg shadow-sm text-gray-600">
                  <ActionBadge icon={Wrench} label="Predictive AI" />
                </div>
                <div className="absolute bottom-2 left-2 p-2 bg-white border border-gray-100 rounded-lg shadow-sm text-gray-600">
                  <ActionBadge icon={Eye} label="AI Inspection" />
                </div>
                <div className="absolute top-10 right-2 p-2 bg-white border border-gray-100 rounded-lg shadow-sm text-gray-600">
                  <ActionBadge icon={Sliders} label="Smart SCADA" />
                </div>
              </div>

              {/* Status and Encryption Details */}
              <div className="pt-3 border-t border-gray-100 flex justify-between items-center text-[10px] font-mono">
                <span className="text-gray-400">AES-256 EDGE GATEWAYS</span>
                <span className="text-emerald-600 font-bold uppercase flex items-center gap-1">
                  <span className="h-1.5 w-1.5 rounded-full bg-emerald-500 inline-block animate-ping" />
                  SECURED
                </span>
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}

function ActionBadge({ icon: Icon, label }: { icon: any; label: string }) {
  return (
    <div className="flex items-center gap-1.5">
      <Icon className="w-4 h-4 text-primary" />
      <span className="text-[9px] font-mono font-bold leading-none tracking-wider uppercase text-gray-700">{label}</span>
    </div>
  );
}
