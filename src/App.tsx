/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect } from "react";
import Header from "./components/Header";
import Hero from "./components/Hero";
import Stats from "./components/Stats";
import Solutions from "./components/Solutions";
import ProcessFlow from "./components/ProcessFlow";
import Dashboard from "./components/Dashboard";
import Industries from "./components/Industries";
import WhyChooseUs from "./components/WhyChooseUs";
import CaseStudies from "./components/CaseStudies";
import Testimonials from "./components/Testimonials";
import Blog from "./components/Blog";
import ContactForm from "./components/ContactForm";
import SubPages from "./components/SubPages";
import Footer from "./components/Footer";

export default function App() {
  const [currentPage, setCurrentPage] = useState<string>("home");

  // Smooth scroll back to top on routing changes
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, [currentPage]);

  // Navigate helper to specific page
  const handleNavigate = (page: string) => {
    if (page === "home") {
      setCurrentPage("home");
      return;
    }
    
    // Check if simple ID target section on home
    const sectionTargets = [
      "solutions-section", 
      "process-section", 
      "industries-section", 
      "case-studies-section", 
      "blog-section", 
      "contact-section",
      "why-choose-us-section"
    ];

    if (sectionTargets.includes(page)) {
      if (currentPage !== "home") {
        setCurrentPage("home");
        // Scroll once home loads
        setTimeout(() => {
          const el = document.getElementById(page);
          if (el) el.scrollIntoView({ behavior: "smooth" });
        }, 300);
      } else {
        const el = document.getElementById(page);
        if (el) el.scrollIntoView({ behavior: "smooth" });
      }
      return;
    }

    // Direct routing fallback
    setCurrentPage(page);
  };

  // Safe callback mapping back to home tab
  const handleBackToHome = () => {
    setCurrentPage("home");
  };

  return (
    <div className="bg-[#F7FAFC] text-[#1F2937] min-h-screen selection:bg-primary selection:text-white font-sans">
      
      {/* Sticky Enterprise SCADA Header */}
      <Header currentPage={currentPage} setCurrentPage={handleNavigate} activeAnomalyCount={2} />

      {/* Primary Routing Shell */}
      {currentPage === "home" ? (
        <main className="relative">
          
          {/* Hero Section */}
          <Hero setCurrentPage={handleNavigate} />

          {/* Plant Metric Counters */}
          <Stats />

          {/* Core 12 Solutions Grid (Build specs inline) */}
          <Solutions onSelectSolution={handleNavigate} />

          {/* Interactive Industrial-to-IT Process Flow Journey */}
          <ProcessFlow />

          {/* Interactive Live Dashboard Engine & Test Bed Triggers */}
          <Dashboard />

          {/* Industries Served Section with average SLAs */}
          <Industries />

          {/* why choose senworx core value matrix */}
          <WhyChooseUs />

          {/* proven industrial client audits and results */}
          <CaseStudies onSelectCaseStudy={handleNavigate} />

          {/* Testimonial slider */}
          <Testimonials />

          {/* intelligence database with reading modal */}
          <Blog />

          {/* consultation forms */}
          <ContactForm />

        </main>
      ) : currentPage === "dashboard" ? (
        <main className="relative pt-16">
          <Dashboard />
        </main>
      ) : currentPage === "solutions" ? (
        <main className="relative pt-16">
          <Solutions onSelectSolution={handleNavigate} />
        </main>
      ) : currentPage === "industries" ? (
        <main className="relative pt-16">
          <Industries />
        </main>
      ) : currentPage === "case-studies" ? (
        <main className="relative pt-16">
          <CaseStudies onSelectCaseStudy={handleNavigate} />
        </main>
      ) : currentPage === "blog" ? (
        <main className="relative pt-16">
          <Blog />
        </main>
      ) : currentPage === "contact" ? (
        <main className="relative pt-16">
          <ContactForm />
        </main>
      ) : (
        // Detailed sub-pages view (handles 'about', 'solution-some-id', 'case-study-some-id')
        <SubPages 
          pageName={currentPage} 
          onBackToHome={handleBackToHome} 
          setCurrentPage={handleNavigate}
        />
      )}

      {/* Footer Sitemap */}
      <Footer setCurrentPage={handleNavigate} />

    </div>
  );
}
