/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { INDUSTRIES } from "../data";
import { 
  Car, 
  Factory, 
  Tablet, 
  ShieldAlert, 
  Flame, 
  Package, 
  Truck 
} from "lucide-react";

export default function Industries() {
  const getIndustryIcon = (iconName: string, sizeClass = "w-6 h-6") => {
    switch (iconName) {
      case "Car": return <Car className={`${sizeClass} text-primary`} />;
      case "Factory": return <Factory className={`${sizeClass} text-[#00B8A9]`} />;
      case "Tablet": return <Tablet className={`${sizeClass} text-primary`} />;
      case "ShieldAlert": return <ShieldAlert className={`${sizeClass} text-[#FF7A00]`} />;
      case "Flame": return <Flame className={`${sizeClass} text-[#FF7A00]`} />;
      case "Package": return <Package className={`${sizeClass} text-[#00B8A9]`} />;
      case "Truck": return <Truck className={`${sizeClass} text-primary`} />;
      default: return <Factory className={`${sizeClass} text-gray-400`} />;
    }
  };

  return (
    <section id="industries-section" className="py-24 bg-white relative overflow-hidden border-t border-gray-150">
      {/* Decorative vertical blueprint grids */}
      <div className="absolute inset-0 cyber-grid-dense pointer-events-none opacity-10" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end md:justify-between mb-16">
          <div className="max-w-2xl text-left">
            <span className="text-xs font-bold font-mono uppercase tracking-[0.2em] text-primary px-3.5 py-1.5 bg-blue-50 border border-blue-100 rounded-full">
              Sectors served
            </span>
            <h2 className="mt-4 text-3xl sm:text-4xl lg:text-5xl font-extrabold font-display text-gray-905 tracking-tight leading-tight">
              Tailored Across Specialized Verticals
            </h2>
          </div>
          <p className="mt-4 md:mt-0 max-w-sm text-gray-500 text-sm leading-relaxed text-left">
            Every sector requires specialized sensor profiles, secure sub-protocols, and distinct regulatory tracking metrics. SenWorx meets these needs.
          </p>
        </div>

        {/* Industries Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {INDUSTRIES.map((ind) => (
            <div 
              key={ind.id}
              className="relative p-6 bg-[#F7FAFC] border border-gray-150 rounded-xl hover:bg-white hover:border-primary/20 hover:shadow-md transition-all duration-300 group overflow-hidden flex flex-col justify-between shadow-xs"
            >
              {/* Corner tech tick border lights */}
              <div className="absolute top-0 right-0 w-8 h-8 bg-gradient-to-tr from-transparent to-primary/5 rounded-tr-xl pointer-events-none transition-all group-hover:to-primary/10" />
              
              <div className="text-left">
                <div className="flex items-center justify-between mb-6">
                  <div className="p-3 bg-white border border-gray-150 rounded-lg group-hover:border-primary/30 transition-colors shadow-xs">
                    {getIndustryIcon(ind.icon)}
                  </div>
                  <span className="text-[10px] font-mono text-primary font-bold uppercase">
                    MAPPED VECTORS
                  </span>
                </div>

                <h3 className="text-lg font-bold text-gray-900 font-display group-hover:text-primary transition-colors">
                  {ind.name}
                </h3>
                
                <p className="mt-3 text-xs sm:text-sm text-gray-600 leading-relaxed font-sans line-clamp-4">
                  {ind.desc}
                </p>
              </div>

              {/* Bottom use-case & average performance summary */}
              <div className="mt-6 pt-4 border-t border-gray-200 text-left">
                <div className="text-[10px] font-mono uppercase text-gray-400 font-bold">
                  REAL-WORLD USE CASE
                </div>
                <div className="text-xs text-gray-700 font-medium leading-normal mt-1 line-clamp-1">
                  {ind.useCase}
                </div>
                
                <div className="mt-3 flex justify-between items-center bg-white border border-gray-150 rounded px-2.5 py-1.5 shadow-xs">
                  <span className="text-[9px] font-mono text-gray-400 uppercase font-bold">Target SLA KPI</span>
                  <span className="text-xs font-mono font-bold text-emerald-600">{ind.kpi}</span>
                </div>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
