/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Cpu, Mail, ShieldAlert, FileText, Lock } from "lucide-react";
import { useState } from "react";
import Logo from "./Logo";

export default function Footer({ setCurrentPage }: { setCurrentPage: (page: string) => void }) {
  const [newsEmail, setNewsEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);

  return (
    <footer id="main-footer" className="relative bg-[#F7FAFC] border-t border-gray-200 pt-16 pb-8 overflow-hidden text-left">
      {/* Decorative cyber grid overlay */}
      <div className="absolute inset-0 cyber-grid-dense opacity-5 pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-8 mb-12">
          
          {/* Logo & Intro Brand (Colspan 4) */}
          <div className="lg:col-span-4 space-y-4 text-left">
            <div 
              onClick={() => setCurrentPage("home")}
              className="flex items-center cursor-pointer group"
            >
              <Logo size="md" theme="dark" />
            </div>
            
            <p className="text-xs text-gray-500 leading-relaxed font-sans max-w-sm">
              SenWorx integrates client-side edge connectivity, time-series telemetry data models, and advanced industrial machine learning to secure operational continuity and yield improvements globally.
            </p>

            <div className="space-y-2 pt-2">
              <div className="inline-flex items-center gap-1.5 px-2.5 py-1 bg-white border border-gray-200 rounded text-[9px] font-mono uppercase text-gray-500 font-bold shadow-xs">
                <Lock className="w-3.5 h-3.5 text-primary" />
                <span>OT Sec Ops Architecture compliant</span>
              </div>
            </div>
          </div>

          {/* Solution Links (Colspan 3) */}
          <div className="lg:col-span-3 space-y-3 text-left">
            <h4 className="text-[11px] font-mono tracking-widest text-gray-400 font-bold uppercase">Core Platform Solutions</h4>
            <div className="flex flex-col gap-2 text-xs text-gray-600">
              <button onClick={() => setCurrentPage("solution-iiot")} className="hover:text-primary transition-colors text-left cursor-pointer">Industrial IoT Connect</button>
              <button onClick={() => setCurrentPage("solution-predictive-maintenance")} className="hover:text-primary transition-colors text-left cursor-pointer">AI Predictive Maintenance</button>
              <button onClick={() => setCurrentPage("solution-ai-vision")} className="hover:text-primary transition-colors text-left cursor-pointer">Convolutional Machine Vision</button>
              <button onClick={() => setCurrentPage("solution-digital-poka-yoke")} className="hover:text-primary transition-colors text-left cursor-pointer">Smart Assembly Poka-Yoke</button>
              <button onClick={() => setCurrentPage("solution-energy-monitoring")} className="hover:text-primary transition-colors text-left cursor-pointer">Peak Demand Carbon Offset</button>
            </div>
          </div>

          {/* Quick Links Map (Colspan 2) */}
          <div className="lg:col-span-2 space-y-3 text-left">
            <h4 className="text-[11px] font-mono tracking-widest text-gray-400 font-bold uppercase">Site Maps</h4>
            <div className="flex flex-col gap-2 text-xs text-gray-600">
              <button onClick={() => setCurrentPage("about")} className="hover:text-primary transition-colors text-left cursor-pointer">Corporate About Us</button>
              <button onClick={() => setCurrentPage("industries")} className="hover:text-primary transition-colors text-left cursor-pointer">Sectors Served</button>
              <button onClick={() => setCurrentPage("case-studies")} className="hover:text-primary transition-colors text-left cursor-pointer">Project Portfolios</button>
              <button onClick={() => setCurrentPage("blog")} className="hover:text-primary transition-colors text-left cursor-pointer">Insights Database</button>
              <button onClick={() => setCurrentPage("contact")} className="hover:text-primary transition-colors text-left cursor-pointer">Contact Hub</button>
            </div>
          </div>

          {/* Subscribe Mock Portal (Colspan 3) */}
          <div className="lg:col-span-3 space-y-3 text-left">
            <h4 className="text-[11px] font-mono tracking-widest text-gray-400 font-bold uppercase">Quarterly Audits & Whitepapers</h4>
            <p className="text-xs text-gray-500 leading-relaxed">Subscribe for deep research, IoT best practices, and telemetry guidelines.</p>
            
            {subscribed ? (
              <span className="text-xs text-green-600 font-mono font-bold block animate-fade-in">● Subnetwork stream verified. Thank you!</span>
            ) : (
              <form 
                onSubmit={(e) => { e.preventDefault(); if (newsEmail) setSubscribed(true); }}
                className="flex gap-1.5"
              >
                <input 
                  type="email" 
                  required
                  placeholder="e.rostova@prec.com" 
                  value={newsEmail}
                  onChange={(e) => setNewsEmail(e.target.value)}
                  className="bg-white border border-gray-200 text-xs text-gray-900 rounded p-1.5 focus:border-primary outline-none shadow-xs w-full"
                />
                <button 
                  type="submit" 
                  className="px-3 bg-primary text-white rounded text-xs font-bold hover:bg-blue-700 transition-colors cursor-pointer"
                >
                  Join
                </button>
              </form>
            )}
          </div>

        </div>

        {/* Brand Bottom Info Bar */}
        <div className="pt-8 mt-8 border-t border-gray-200 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 text-[10px] text-gray-400 font-mono font-semibold">
          <div>
            &copy; {new Date().getFullYear()} SenWorx Technologies Corp. All Rights Reserved. ISO 27001 & SEC-OT Certified.
          </div>
          <div className="flex items-center gap-4">
            <span className="hover:text-gray-900 cursor-pointer">Security Protocol Compliance</span>
            <span>&bull;</span>
            <span className="hover:text-gray-900 cursor-pointer">SLA Continuity Terms</span>
          </div>
        </div>

      </div>
    </footer>
  );
}
