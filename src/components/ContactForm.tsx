/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, FormEvent } from "react";
import { Send, CheckCircle2, ShieldCheck, Mail, Calendar } from "lucide-react";

export default function ContactForm() {
  const [formData, setFormData] = useState({
    name: "",
    company: "",
    email: "",
    phone: "",
    industry: "general-manufacturing",
    requirement: "",
    urgency: "medium"
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    // Simulate API delivery
    setTimeout(() => {
      setIsSubmitting(false);
      setIsSubmitted(true);
    }, 1500);
  };

  return (
    <section id="contact-section" className="py-24 bg-white border-t border-gray-150 relative">
      <div className="absolute inset-0 cyber-grid-dense opacity-10 pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-stretch text-left">
          
          {/* Left panel instructions */}
          <div className="lg:col-span-5 flex flex-col justify-between space-y-8">
            <div className="space-y-4">
              <span className="text-xs font-bold font-mono uppercase tracking-[0.2em] text-primary px-3.5 py-1.5 bg-blue-50 border border-blue-105 rounded-full">
                B2B CONSULTATION HUB
              </span>
              <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold font-display text-gray-905 tracking-tight leading-tight">
                Align Your Factory for Industry 4.0
              </h2>
              <p className="text-gray-500 text-sm sm:text-base leading-relaxed">
                Connect with our Smart Factory architectures. Provide your plant outline parameters below, and a Senior System Architect will compile an implementation blueprint proposal for your team.
              </p>
            </div>

            <div className="space-y-4 pt-6 border-t border-gray-200">
              <div className="flex items-center gap-3 text-left">
                <div className="p-2.5 bg-blue-50 rounded-lg text-primary border border-blue-100 shadow-xs flex-shrink-0">
                  <CheckCircle2 className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="text-sm font-bold text-gray-800">24-Hour Discovery Response</h4>
                  <p className="text-xs text-gray-500">Our engineers review telemetry diagrams under 1 business day.</p>
                </div>
              </div>

              <div className="flex items-center gap-3 text-left">
                <div className="p-2.5 bg-blue-50 rounded-lg text-primary border border-blue-100 shadow-xs flex-shrink-0">
                  <ShieldCheck className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="text-sm font-bold text-gray-800">NDAs Handled Upfront</h4>
                  <p className="text-xs text-gray-500">We safeguard proprietary layouts and process recipes strictly.</p>
                </div>
              </div>
            </div>

            <div className="p-4 bg-gray-50 rounded-xl border border-gray-250 flex items-center gap-3 shadow-xs">
              <Mail className="w-5 h-5 text-gray-400 animate-pulse" />
              <div className="text-[11px] font-mono text-gray-500 uppercase font-bold">
                Support Enquiries: <span className="text-primary font-bold">OT-ARCHITECTS@SENWORX.COM</span>
              </div>
            </div>
          </div>

          {/* Right lead form */}
          <div className="lg:col-span-7 bg-[#F7FAFC] border border-gray-150 p-6 sm:p-8 rounded-2xl relative shadow-xs">
            <div className="absolute right-0 top-0 w-80 h-80 bg-blue-100/10 blur-3xl pointer-events-none rounded-full" />
            
            {isSubmitted ? (
              <div className="h-full flex flex-col justify-center items-center text-center p-6 space-y-6 animate-fade-in relative z-10 text-left">
                <div className="w-16 h-16 bg-emerald-50 text-emerald-600 border border-emerald-150 rounded-full flex items-center justify-center shadow-sm">
                  <CheckCircle2 className="w-8 h-8" />
                </div>
                <div className="space-y-2">
                  <h3 className="text-2xl font-bold font-display text-gray-900">Discovery Blueprint Scheduled</h3>
                  <p className="text-gray-650 text-xs sm:text-sm max-w-md mx-auto">
                    Thank you, <span className="text-primary font-semibold">{formData.name}</span>. Our Lead System Architect has received your request regarding <span className="text-primary font-semibold">{formData.company}</span>.
                  </p>
                </div>

                <div className="p-4 bg-white border border-gray-150 rounded-lg max-w-sm w-full divide-y divide-gray-100 text-xs text-gray-750 shadow-xs text-left">
                  <div className="py-2.5 flex justify-between">
                    <span className="text-gray-400 font-semibold font-mono uppercase tracking-wider text-[10px]">Contact Target</span>
                    <span className="font-medium text-gray-800">{formData.email}</span>
                  </div>
                  <div className="py-2.5 flex justify-between">
                    <span className="text-gray-400 font-semibold font-mono uppercase tracking-wider text-[10px]">Industry Vector</span>
                    <span className="capitalize font-medium text-gray-800">{formData.industry.replace("-", " ")}</span>
                  </div>
                  <div className="py-2.5 flex justify-between">
                    <span className="text-gray-400 font-semibold font-mono uppercase tracking-wider text-[10px]">Internal Priority</span>
                    <span className="text-[#FF7A00] font-mono font-bold uppercase">{formData.urgency} Priority</span>
                  </div>
                </div>

                <div className="text-[11px] font-mono text-gray-400 flex items-center gap-1 font-bold">
                  <Calendar className="w-3.5 h-3.5 text-primary" />
                  <span>Representative will reach out within 24 Hours.</span>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-5 relative z-10 text-left">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="space-y-1">
                    <label className="text-[11px] font-mono whitespace-nowrap uppercase tracking-wider text-gray-500 font-bold">Full Name *</label>
                    <input 
                      type="text" 
                      required
                      value={formData.name}
                      onChange={(e) => setFormData({...formData, name: e.target.value})}
                      placeholder="Elena Rostova" 
                      className="w-full text-xs sm:text-sm bg-white border border-gray-200 focus:border-primary rounded-lg px-4 py-2.5 text-gray-900 outline-none transition-colors shadow-xs"
                    />
                  </div>
                  <div className="space-y-1">
                    <label className="text-[11px] font-mono uppercase tracking-wider text-gray-500 font-bold">Company Name *</label>
                    <input 
                      type="text" 
                      required
                      value={formData.company}
                      onChange={(e) => setFormData({...formData, company: e.target.value})}
                      placeholder="Continental Precision" 
                      className="w-full text-xs sm:text-sm bg-white border border-gray-200 focus:border-primary rounded-lg px-4 py-2.5 text-gray-900 outline-none transition-colors shadow-xs"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="space-y-1">
                    <label className="text-[11px] font-mono uppercase tracking-wider text-gray-500 font-bold">Corporate Email *</label>
                    <input 
                      type="email" 
                      required
                      value={formData.email}
                      onChange={(e) => setFormData({...formData, email: e.target.value})}
                      placeholder="e.rostova@prec.com" 
                      className="w-full text-xs sm:text-sm bg-white border border-gray-200 focus:border-primary rounded-lg px-4 py-2.5 text-gray-900 outline-none transition-colors shadow-xs"
                    />
                  </div>
                  <div className="space-y-1 bg-transparent">
                    <label className="text-[11px] font-mono uppercase tracking-wider text-gray-500 font-bold">Phone Number *</label>
                    <input 
                      type="tel" 
                      required
                      value={formData.phone}
                      onChange={(e) => setFormData({...formData, phone: e.target.value})}
                      placeholder="+1 (555) 728-1920" 
                      className="w-full text-xs sm:text-sm bg-white border border-gray-200 focus:border-primary rounded-lg px-4 py-2.5 text-gray-900 outline-none transition-colors shadow-xs"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="space-y-1">
                    <label className="text-[11px] font-mono uppercase tracking-wider text-gray-500 font-bold">Industry Sector *</label>
                    <select 
                      value={formData.industry}
                      onChange={(e) => setFormData({...formData, industry: e.target.value})}
                      className="w-full text-xs sm:text-sm bg-white border border-gray-200 focus:border-primary rounded-lg px-3 py-2.5 text-gray-750 outline-none transition-colors shadow-xs cursor-pointer focus:ring-1 focus:ring-primary"
                    >
                      <option value="automotive">Automotive Manufacturing</option>
                      <option value="general-manufacturing">Heavy Industry Forging</option>
                      <option value="electronics">Electronics Technology</option>
                      <option value="pharmaceutical">Pharmaceutical Batching</option>
                      <option value="food-beverage">Food & Packaging</option>
                    </select>
                  </div>
                  <div className="space-y-1">
                    <label className="text-[11px] font-mono uppercase tracking-wider text-gray-500 font-bold">Implementation Timeline *</label>
                    <select 
                      value={formData.urgency}
                      onChange={(e) => setFormData({...formData, urgency: e.target.value})}
                      className="w-full text-xs sm:text-sm bg-white border border-gray-200 focus:border-primary rounded-lg px-3 py-2.5 text-gray-750 outline-none transition-colors shadow-xs cursor-pointer focus:ring-1 focus:ring-primary"
                    >
                      <option value="high">Immediate Pilot (&lt; 30 Days)</option>
                      <option value="medium">Standard Assessment (1-3 Months)</option>
                      <option value="low">Explore Architecture Stage (3+ Months)</option>
                    </select>
                  </div>
                </div>

                <div className="space-y-1 bg-transparent">
                  <label className="text-[11px] font-mono uppercase tracking-wider text-gray-500 font-bold">Outline Shop Floor Requirements *</label>
                  <textarea 
                    required
                    value={formData.requirement}
                    onChange={(e) => setFormData({...formData, requirement: e.target.value})}
                    rows={4}
                    placeholder="Describe legacy machines, overall production volume, OEE bottlenecks, or predictive expectations..." 
                    className="w-full text-xs sm:text-sm bg-white border border-gray-200 focus:border-primary rounded-lg px-4 py-2.5 text-gray-900 outline-none transition-colors resize-none shadow-xs"
                  />
                </div>

                <button 
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full py-3 bg-primary hover:bg-blue-700 rounded-lg text-xs font-bold uppercase tracking-wider text-white shadow-xs flex items-center justify-center gap-2 transition-all cursor-pointer disabled:opacity-50"
                >
                  {isSubmitting ? (
                    <>Completing dispatch...</>
                  ) : (
                    <>
                      <Send className="w-4 h-4" /> Request Free Consultation
                    </>
                  )}
                </button>
              </form>
            )}
          </div>

        </div>
      </div>
    </section>
  );
}
