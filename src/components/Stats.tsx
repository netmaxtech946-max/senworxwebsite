/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { STATISTICS } from "../data";
import { useEffect, useState } from "react";

export default function Stats() {
  const [counts, setCounts] = useState(STATISTICS.map(() => 0));

  useEffect(() => {
    const handleAnimate = () => {
      STATISTICS.forEach((stat, idx) => {
        let start = 0;
        const end = stat.value;
        const duration = 2000; // 2 seconds
        const stepTime = Math.abs(Math.floor(duration / end));
        
        const timer = setInterval(() => {
          start += Math.ceil(end / 40); // larger increments for speed
          if (start >= end) {
            clearInterval(timer);
            setCounts(prev => {
              const u = [...prev];
              u[idx] = end;
              return u;
            });
          } else {
            setCounts(prev => {
              const u = [...prev];
              u[idx] = start;
              return u;
            });
          }
        }, stepTime);
      });
    };

    handleAnimate();
  }, []);

  return (
    <section id="stats-section" className="relative py-16 bg-white border-y border-gray-100 overflow-hidden">
      {/* Background decoration elements */}
      <div className="absolute right-0 top-0 w-96 h-96 bg-blue-50/50 blur-[120px] rounded-full pointer-events-none" />
      <div className="absolute left-1/4 bottom-0 w-80 h-80 bg-emerald-50/30 blur-[100px] rounded-full pointer-events-none" />
      
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="absolute top-0 left-12 w-[1px] h-full bg-gradient-to-b from-transparent via-gray-100 to-transparent opacity-60 hidden md:block" />
        <div className="absolute top-0 right-12 w-[1px] h-full bg-gradient-to-b from-transparent via-gray-100 to-transparent opacity-60 hidden md:block" />

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 relative z-10">
          {STATISTICS.map((stat, idx) => (
            <div 
              key={stat.label}
              className="text-center md:text-left px-4 group py-6 md:py-2 border-r last:border-0 border-gray-200/50 lg:last:border-0"
            >
              <div className="flex items-baseline justify-center md:justify-start gap-1">
                <span className="text-3xl sm:text-4xl lg:text-5xl font-extrabold font-display tracking-tight text-gray-905 group-hover:text-primary transition-colors duration-300">
                  {counts[idx]}
                </span>
                <span className="text-xl sm:text-2xl font-bold text-secondary">
                  {stat.suffix}
                </span>
              </div>
              <h3 className="mt-2 text-sm font-semibold tracking-wider font-display text-gray-800">
                {stat.label}
              </h3>
              <p className="mt-1 text-xs text-gray-500 leading-relaxed font-sans">
                {stat.sub}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
