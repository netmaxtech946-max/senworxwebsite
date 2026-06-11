/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect } from "react";
import { 
  Menu, 
  X, 
  ChevronDown, 
  Cpu, 
  Settings2, 
  Activity, 
  Wrench, 
  Eye, 
  Radio, 
  CheckSquare, 
  Network
} from "lucide-react";
import { SOLUTIONS } from "../data";
import Logo from "./Logo";

interface HeaderProps {
  currentPage: string;
  setCurrentPage: (page: string) => void;
  activeAnomalyCount: number;
}

export default function Header({ currentPage, setCurrentPage, activeAnomalyCount }: HeaderProps) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isMegaMenuOpen, setIsMegaMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 10);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navItems = [
    { label: "Home", page: "home" },
    { label: "Solutions", page: "solutions" },
    { label: "Live SCADA Dashboard", page: "dashboard", isSpecial: true },
    { label: "Industries Served", page: "industries" },
    { label: "Case Portfolio", page: "case-studies" },
    { label: "Insights Blog", page: "blog" },
    { label: "About Us", page: "about" },
    { label: "Contact", page: "contact" }
  ];

  const getSolutionIcon = (iconName: string) => {
    switch (iconName) {
      case "Network": return <Network className="w-4 h-4 text-primary" />;
      case "Cpu": return <Cpu className="w-4 h-4 text-emerald-500" />;
      case "Activity": return <Activity className="w-4 h-4 text-primary" />;
      case "Wrench": return <Wrench className="w-4 h-4 text-amber-500" />;
      case "Eye": return <Eye className="w-4 h-4 text-purple-600" />;
      case "Radio": return <Radio className="w-4 h-4 text-indigo-600" />;
      case "CheckSquare": return <CheckSquare className="w-4 h-4 text-rose-500" />;
      default: return <Settings2 className="w-4 h-4 text-gray-500" />;
    }
  };

  return (
    <header 
      id="main-header"
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled 
          ? "bg-white/90 backdrop-blur-md border-b border-gray-200/80 shadow-sm py-3" 
          : "bg-white/40 backdrop-blur-sm py-5"
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between">
          {/* Logo Brand */}
          <div 
            onClick={() => { setCurrentPage("home"); setIsMobileMenuOpen(false); }}
            className="flex items-center cursor-pointer group"
          >
            <Logo size="md" theme="dark" />
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center gap-1">
            {navItems.map((item) => {
              if (item.page === "solutions") {
                return (
                  <div 
                    key={item.page}
                    className="relative"
                    onMouseEnter={() => setIsMegaMenuOpen(true)}
                    onMouseLeave={() => setIsMegaMenuOpen(false)}
                  >
                    <button 
                      className={`flex items-center gap-1 px-3 py-2 text-sm font-medium transition-colors hover:text-primary rounded-md ${
                        currentPage === "solutions" ? "text-primary bg-blue-50" : "text-gray-750"
                      }`}
                    >
                      Solutions
                      <ChevronDown className={`w-4 h-4 transition-transform duration-200 ${isMegaMenuOpen ? "rotate-180" : ""}`} />
                    </button>

                    {/* Mega Menu Dropdown */}
                    {isMegaMenuOpen && (
                      <div className="absolute left-1/2 -translate-x-1/2 top-full w-[640px] bg-white border border-gray-200 rounded-xl shadow-2xl p-6 grid grid-cols-2 gap-4 mt-1 backdrop-blur-lg animate-fade-in z-50">
                        <div className="col-span-2 border-b border-gray-100 pb-2 mb-2 flex items-center justify-between">
                          <span className="text-[11px] font-bold tracking-[0.15em] text-gray-500 font-mono uppercase">Industry 4.0 Architecture Solutions</span>
                          <span 
                            onClick={() => { setCurrentPage("solutions"); setIsMegaMenuOpen(false); }}
                            className="text-xs text-primary hover:underline cursor-pointer font-bold"
                          >
                            Explore All Solutions &rarr;
                          </span>
                        </div>
                        {SOLUTIONS.slice(0, 8).map((sol) => (
                          <div 
                            key={sol.id}
                            onClick={() => {
                              setCurrentPage(`solution-${sol.id}`);
                              setIsMegaMenuOpen(false);
                            }}
                            className="flex items-start gap-3 p-2 hover:bg-gray-50 rounded-lg cursor-pointer transition-colors group"
                          >
                            <div className="p-2 bg-gray-50 border border-gray-100 rounded-md group-hover:border-primary/20 group-hover:bg-blue-50 transition-colors">
                              {getSolutionIcon(sol.icon)}
                            </div>
                            <div>
                              <h4 className="text-xs font-bold text-gray-800 group-hover:text-primary transition-colors">{sol.title}</h4>
                              <p className="text-[11px] text-gray-500 line-clamp-1">{sol.shortDesc}</p>
                            </div>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>
                );
              }

              return (
                <button
                  key={item.page}
                  onClick={() => setCurrentPage(item.page)}
                  className={`relative px-3 py-2 text-sm font-medium transition-colors duration-200 rounded-md ${
                    item.isSpecial
                      ? "text-primary border border-primary/20 bg-blue-50/50 hover:bg-blue-50"
                      : currentPage === item.page
                        ? "text-primary bg-blue-10/70 shadow-sm font-semibold"
                        : "text-gray-700 hover:text-primary"
                  }`}
                >
                  {item.label}
                  {item.isSpecial && activeAnomalyCount > 0 && (
                    <span className="absolute -top-1.5 -right-1.5 flex h-3.5 w-3.5">
                      <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-red-400 opacity-75"></span>
                      <span className="relative inline-flex rounded-full h-3.5 w-3.5 bg-red-500 text-[8px] font-bold items-center justify-center text-white">
                        {activeAnomalyCount}
                      </span>
                    </span>
                  )}
                  {currentPage === item.page && !item.isSpecial && (
                    <span className="absolute bottom-1 left-3 right-3 h-[2px] bg-gradient-to-r from-primary to-secondary rounded-full" />
                  )}
                </button>
              );
            })}
          </nav>

          {/* Right Section CTA */}
          <div className="hidden lg:flex items-center gap-4">
            <button 
              onClick={() => setCurrentPage("contact")}
              className="px-4 py-2 text-xs font-semibold uppercase tracking-wider rounded-lg bg-gradient-to-r from-primary to-brand-blue-600 text-white hover:opacity-90 transition-all duration-200 hover:shadow-lg hover:shadow-primary/10"
            >
              Get Free Consultation
            </button>
          </div>

          {/* Mobile Menu Button */}
          <div className="flex items-center lg:hidden gap-3">
            {activeAnomalyCount > 0 && (
              <div 
                onClick={() => setCurrentPage("dashboard")}
                className="flex items-center gap-1.5 px-2 py-1 bg-red-50 border border-red-200 rounded text-red-500 text-[10px] uppercase font-mono tracking-wider cursor-pointer"
              >
                <span className="relative flex h-2 w-2">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-red-400 opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-red-500"></span>
                </span>
                {activeAnomalyCount} Anomaly Alerts
              </div>
            )}
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="p-2 rounded-lg border border-gray-200 text-gray-750 hover:bg-gray-50 transition-colors"
            >
              {isMobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Drawer Menu */}
      {isMobileMenuOpen && (
        <div className="lg:hidden absolute top-full left-0 right-0 bg-white border-b border-gray-200 shadow-2xl p-6 backdrop-blur-lg animate-slide-down">
          <div className="flex flex-col gap-2">
            {navItems.map((item) => (
              <button
                key={item.page}
                onClick={() => {
                  setCurrentPage(item.page);
                  setIsMobileMenuOpen(false);
                }}
                className={`flex items-center justify-between text-left px-4 py-3 rounded-lg text-sm font-medium transition-colors ${
                  currentPage === item.page
                    ? "bg-gray-50 text-primary border-l-2 border-primary"
                    : item.isSpecial
                      ? "text-primary bg-blue-50/40 border border-primary/10"
                      : "text-gray-700 hover:bg-gray-50"
                }`}
              >
                <span>{item.label}</span>
                {item.isSpecial && activeAnomalyCount > 0 && (
                  <span className="px-2 py-0.5 bg-red-500 text-white text-[10px] font-bold rounded-full">
                    {activeAnomalyCount}
                  </span>
                )}
              </button>
            ))}
            <div className="mt-4 pt-4 border-t border-gray-100">
              <button 
                onClick={() => { setCurrentPage("contact"); setIsMobileMenuOpen(false); }}
                className="w-full px-4 py-3 text-center text-xs font-semibold uppercase tracking-wider rounded-lg bg-gradient-to-r from-primary to-secondary text-white"
              >
                Get Free Consultation
              </button>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
