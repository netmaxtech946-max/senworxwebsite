/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { WHY_CHOOSE_US } from "../data";
import { 
  Award, 
  BrainCircuit, 
  Terminal, 
  Activity, 
  ShieldCheck, 
  LifeBuoy 
} from "lucide-react";

export default function WhyChooseUs() {
  const getWhyIcon = (index: number, sizeClass = "w-6 h-6") => {
    switch (index) {
      case 0: return <Award className={`${sizeClass} text-[#FF7A00]`} />;
      case 1: return <BrainCircuit className={`${sizeClass} text-primary`} />;
      case 2: return <Terminal className={`${sizeClass} text-primary`} />;
      case 3: return <Activity className={`${sizeClass} text-[#00B8A9]`} />;
      case 4: return <ShieldCheck className={`${sizeClass} text-primary`} />;
      case 5: return <LifeBuoy className={`${sizeClass} text-[#FF7A00]`} />;
      default: return <ShieldCheck className={`${sizeClass} text-gray-400`} />;
    }
  };

  return (
    <section id="why-choose-us-section" className="py-24 bg-white border-y border-gray-150 relative">
      <div className="absolute right-0 top-1/4 w-80 h-80 bg-blue-100/10 blur-[120px] rounded-full pointer-events-none" />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-xs font-bold font-mono uppercase tracking-[0.2em] text-primary px-3.5 py-1.5 bg-blue-50 border border-blue-100 rounded-full">
            The SenWorx Edge
          </span>
          <h2 className="mt-4 text-3xl sm:text-4xl lg:text-5xl font-extrabold font-display text-gray-905 tracking-tight leading-tight">
            Built for Extreme Industrial Pressures
          </h2>
          <p className="mt-4 text-gray-500 text-sm sm:text-base leading-relaxed">
            Leading manufacturers trust SenWorx to secure operational continuity, predict failures, and maximize factory KPIs.
          </p>
        </div>

        {/* Feature Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {WHY_CHOOSE_US.map((item, idx) => (
            <div 
              key={item.title}
              className="relative p-8 bg-[#F7FAFC] border border-gray-150 rounded-xl hover:bg-white hover:border-primary/25 hover:shadow-md transition-all duration-300 group overflow-hidden shadow-xs"
            >
              {/* Corner tech ticks */}
              <div className="absolute top-0 left-0 w-3 h-3 border-t-2 border-l-2 border-gray-200 pointer-events-none group-hover:border-primary/40 transition-colors" />
              <div className="absolute bottom-0 right-0 w-3 h-3 border-b-2 border-r-2 border-gray-200 pointer-events-none group-hover:border-primary/40 transition-colors" />

              <div className="flex items-start gap-4 text-left">
                <div className="p-3 bg-white border border-gray-150 rounded-lg group-hover:bg-blue-50/50 group-hover:border-primary/20 transition-all flex-shrink-0 shadow-xs">
                  {getWhyIcon(idx)}
                </div>
                
                <div className="space-y-2">
                  <h3 className="text-base font-bold text-gray-900 font-display leading-snug group-hover:text-primary transition-colors">
                    {item.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-gray-600 leading-relaxed font-sans">
                    {item.desc}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
