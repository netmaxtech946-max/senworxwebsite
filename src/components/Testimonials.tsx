/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from "react";
import { TESTIMONIALS } from "../data";
import { ChevronLeft, ChevronRight, Quote } from "lucide-react";

export default function Testimonials() {
  const [activeIndex, setActiveIndex] = useState(0);

  const prev = () => {
    setActiveIndex((prev) => (prev === 0 ? TESTIMONIALS.length - 1 : prev - 1));
  };

  const next = () => {
    setActiveIndex((prev) => (prev === TESTIMONIALS.length - 1 ? 0 : prev + 1));
  };

  return (
    <section id="testimonials-section" className="py-24 bg-[#F7FAFC] border-t border-gray-150 relative">
      <div className="absolute left-1/4 top-1/4 w-80 h-80 bg-blue-300/5 blur-[120px] rounded-full pointer-events-none" />

      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Quote Marker icon */}
        <div className="flex justify-center mb-6">
          <div className="p-4 bg-white border border-gray-150 rounded-full text-primary shadow-xs">
            <Quote className="w-8 h-8" />
          </div>
        </div>

        {/* Carousel Quote container */}
        <div className="text-center relative">
          
          <p className="text-gray-800 text-base sm:text-lg md:text-xl font-medium leading-relaxed font-sans max-w-4xl mx-auto italic">
            &ldquo;{TESTIMONIALS[activeIndex].quote}&rdquo;
          </p>

          <div className="mt-8">
            <h4 className="text-sm font-bold font-display text-gray-900">
              {TESTIMONIALS[activeIndex].author}
            </h4>
            <p className="text-xs text-primary font-mono tracking-wider uppercase mt-1">
              {TESTIMONIALS[activeIndex].position}
            </p>
          </div>

          {/* Dots indexes */}
          <div className="flex justify-center gap-1.5 mt-8">
            {TESTIMONIALS.map((_, idx) => (
              <button
                key={idx}
                onClick={() => setActiveIndex(idx)}
                className={`w-2 h-2 rounded-full transition-all duration-300 cursor-pointer ${
                  activeIndex === idx ? "bg-primary w-6" : "bg-gray-200"
                }`}
              />
            ))}
          </div>

          {/* Left/Right floating controls */}
          <div className="flex justify-center gap-4 mt-8 sm:mt-0 sm:absolute sm:top-1/2 sm:-translate-y-1/2 sm:left-0 sm:right-0 sm:justify-between pointer-events-none">
            <button 
              onClick={prev}
              className="p-3 bg-white border border-gray-200 rounded-full text-gray-500 hover:text-gray-900 hover:border-gray-300 transition-colors pointer-events-auto shadow-sm cursor-pointer"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>
            <button 
              onClick={next}
              className="p-3 bg-white border border-gray-200 rounded-full text-gray-500 hover:text-gray-900 hover:border-gray-300 transition-colors pointer-events-auto shadow-sm cursor-pointer"
            >
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>

        </div>

      </div>
    </section>
  );
}
