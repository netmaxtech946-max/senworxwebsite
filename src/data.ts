/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Solution, Industry, CaseStudy, BlogPost } from "./types";

export const STATISTICS = [
  { value: 500, suffix: "+", label: "Machines Connected", sub: "Standardized OPC-UA & MQTT protocols" },
  { value: 100, suffix: "+", label: "Industrial Projects", sub: "Global multi-site cloud architecture" },
  { value: 50, suffix: "+", label: "Smart Factories", sub: "Fully digitized Greenfield & Brownfield sites" },
  { value: 98, suffix: "%", label: "Customer Satisfaction", sub: "B2B client retention & SLA fulfillment" }
];

export const SOLUTIONS: Solution[] = [
  {
    id: "iiot",
    title: "Industrial IoT",
    icon: "Network",
    shortDesc: "Comprehensive edge-to-cloud connectivity and unified data models for complex machinery hubs.",
    longDesc: "Bridge the gap between your physical operations and enterprise IT databases. Our IIoT Solutions scale to support tens of thousands of telemetry data points per second with built-in sub-millisecond edge data caching, and secure cloud ingestion pipelines.",
    features: ["Standardized OPC-UA, Modbus, Profinet gateway integrations", "Distributed edge caching with zero-data-loss protection", "Secure TLS encryption with fully integrated hardware authentication"],
    kpis: [
      { label: "Data Latency", value: "< 45ms" },
      { label: "OEE Improvement", value: "+ 12.4%" }
    ]
  },
  {
    id: "smart-factory",
    title: "Smart Factory Solutions",
    icon: "Cpu",
    shortDesc: "End-to-end digitisation of the plant floor with real-time process maps and cloud integration.",
    longDesc: "Build the blueprint of physical-to-digital physical systems. From automatic smart tooling tracking to real-time process visualization boards, configure a completely integrated smart factory that adjusts to changing production demand automatically.",
    features: ["Digital Twin visualization boards of machine lines", "Auto-calibrating pneumatic tooling integrations", "Integrated cloud MES systems for production planning"],
    kpis: [
      { label: "Production Output", value: "+ 18.2%" },
      { label: "Scrap Reduction", value: "- 24.1%" }
    ]
  },
  {
    id: "machine-monitoring",
    title: "Machine Monitoring",
    icon: "Activity",
    shortDesc: "Real-time performance analytics, asset utilisation heatmaps, and digital process logs.",
    longDesc: "Never operate in the dark again. Connect legacy PLC configurations and CNC machines directly to get complete, un-compromised clarity on what each machine is doing, its state, and its actual production cycle rates.",
    features: ["Instant non-intrusive sensor telemetry streaming", "Historical line cycle charts and performance comparisons", "Automated shift downtime classification models"],
    kpis: [
      { label: "Active Tracking", value: "24/7/365" },
      { label: "Downtime Categorized", value: "100%" }
    ]
  },
  {
    id: "predictive-maintenance",
    title: "Predictive Maintenance",
    icon: "Wrench",
    shortDesc: "AI models tracking mechanical vibration, temperature spike indices, and energy cycles.",
    longDesc: "Prevent critical structural failures before they shut down entire lines. Our machine learning models detect anomalous frequency bands in high-speed spinning components, motor current abnormalities, and heat signatures, providing 10-14 days warning of expected failure.",
    features: ["Continuous motor vibration spectrum analysis", "Advanced thermal signature forecasting models", "Smart automatic maintenance scheduling alerts"],
    kpis: [
      { label: "Uptime Increase", value: "+ 8.5%" },
      { label: "Unplanned Outages", value: "- 42.0%" }
    ]
  },
  {
    id: "ai-vision",
    title: "AI Vision Inspection",
    icon: "Eye",
    shortDesc: "Robotic cameras detecting micro-surface cracks, assembly scratches, and dimensional errors.",
    longDesc: "Increase visual inspection throughput to 100% capacity. Our vision systems use custom-trained deep learning convolutional networks to scan assemblies on high-speed belts, detecting errors smaller than 0.1mm under varying factory conditions.",
    features: ["Sub-millimeter micro-crack and surface scratch detection", "Continuous inline 3D dimensional laser verification", "Real-time edge vision inference under 15ms per part"],
    kpis: [
      { label: "Inspection Accuracy", value: "99.85%" },
      { label: "Inference Latency", value: "12ms" }
    ]
  },
  {
    id: "energy-monitoring",
    title: "Energy Monitoring",
    icon: "Zap",
    shortDesc: "High-precision current monitors tracking power factors, peak surges, and grid health.",
    longDesc: "Identify and eliminate hidden carbon tax and heavy machinery energy sinks. By monitoring active carbon rates, peak surges, and reactive line feedback, SenWorx assists in scheduling production cycles for maximum cost savings.",
    features: ["Automatic real-time carbon intensity offsets logs", "Intelligent machinery cycle staggering recommenders", "Continuous power factor (PF) line degradation detection"],
    kpis: [
      { label: "Energy Bill Saving", value: "- 16.5%" },
      { label: "Peak Demand Charge", value: "- 30.0%" }
    ]
  },
  {
    id: "scada-automation",
    title: "SCADA Automation",
    icon: "Sliders",
    shortDesc: "Unified operational control panels with bidirectional PLC messaging and alert matrices.",
    longDesc: "Harness complete centralized operational control of your infrastructure. Our modern browser-compatible SCADA systems provide safe, bidirectional telemetry with high-level access security controls.",
    features: ["Dynamic web-responsive HMI builders and controls", "Multi-PLC cross-vendor communication layers", "Automatic regulatory compliance reporting templates"],
    kpis: [
      { label: "Control Latency", value: "< 10ms" },
      { label: "HMI Build Time", value: "- 60.0%" }
    ]
  },
  {
    id: "rfid-tracking",
    title: "RFID Tracking",
    icon: "Radio",
    shortDesc: "Active/passive tags tracking high-value sub-assemblies and automatic forklift routes.",
    longDesc: "Track assets from shipment to installation with absolute certainty. Seamlessly integrate multi-frequency RFID gates to auto-log shipments, locate lost assembly racks, and assign material payloads to robotic forklifts automatically.",
    features: ["Long-range active tags with integrated battery life indicators", "RFID gate integration checkpoints with auto-reorder sheets", "Direct warehouse AGV dispatching workflows"],
    kpis: [
      { label: "Inventory Accuracy", value: "99.9%" },
      { label: "Locator Search Time", value: "- 85.0%" }
    ]
  },
  {
    id: "production-analytics",
    title: "Production Analytics",
    icon: "BarChart3",
    shortDesc: "Enterprise dashboards reporting overall OEE, bottleneck analysis, and shift KPIs.",
    longDesc: "Turn machine telemetry into actionable corporate insights. Spot subtle, systemic bottlenecks, evaluate individual shifts against theoretical factory maximums, and get detailed ROI insights in clean, custom reports.",
    features: ["Dynamic theoretical bottleneck calculators", "Direct exports to SAP, Oracle, and Salesforce databases", "Intelligent generative shift-summary reporting agents"],
    kpis: [
      { label: "OEE Transparency", value: "100%" },
      { label: "Report Prep Time", value: "- 90.0%" }
    ]
  },
  {
    id: "e-kanban",
    title: "E-Kanban Systems",
    icon: "LayoutDashboard",
    shortDesc: "Automated digital assembly material order loops reducing stock outs to zero.",
    longDesc: "Eliminate paper trail errors in material replenishment. Our fully digital E-Kanban systems track actual, active bin triggers to queue material orders instantly, keeping your high-speed lines stocked with exactly what they require.",
    features: ["Automatic e-paper bin label status updates", "Integrated vendor inventory replenishment messaging", "Interactive shelf stock-level warning grids"],
    kpis: [
      { label: "Stock-out Incidents", value: "0" },
      { label: "Material Lead-time", value: "- 35.0%" }
    ]
  },
  {
    id: "digital-poka-yoke",
    title: "Digital Poka-Yoke",
    icon: "CheckSquare",
    shortDesc: "Smart assembly checkpoints with automated process error-proofing models.",
    longDesc: "Ensure zero quality escapes at manual assembly stations. Our interactive error-proofing systems coordinate smart torque wrenches, digital calipers, and light-guided bins to make sure each fastener is fully set before moving on.",
    features: ["Digital caliper measurements and torque status monitors", "Light-guided picking bins with photo sensors", "Smart pick-to-light sequence guides"],
    kpis: [
      { label: "Assembly Escapes", value: "0 ppm" },
      { label: "First-Pass Yield", value: "99.98%" }
    ]
  },
  {
    id: "industrial-ai",
    title: "Industrial AI",
    icon: "BrainCircuit",
    shortDesc: "Reinforcement models optimizing complex thermodynamic and chemical manufacturing lines.",
    longDesc: "Unleash deep reinforcement models on your manufacturing processes. Whether optimizing the heating cycle curves of a glass furnace or regulating chemical flow rates, our industrial AI targets peak performance metrics constantly.",
    features: ["Thermodynamic and chemical flow optimisation models", "Dynamic process loop closed-feedback controllers", "Generative setup instruction guides for operators"],
    kpis: [
      { label: "Process Efficiency", value: "+ 14.5%" },
      { label: "Asset Lifetime", value: "+ 22.0%" }
    ]
  }
];

export const INDUSTRIES: Industry[] = [
  {
    id: "automotive",
    name: "Automotive",
    icon: "Car",
    desc: "Coordinate high-speed robots, automated guided vehicles (AGVs), and body-in-white welding assemblies with unified IoT analytics.",
    useCase: "Active weld-quality predictive monitoring on multi-station assembly lines.",
    kpi: "28% Downtime Reduction"
  },
  {
    id: "general-manufacturing",
    name: "Heavy Manufacturing",
    icon: "Factory",
    desc: "Unify heavy hydraulic presses, metal stamping lines, and overhead cranes into an energy-efficient Smart Factory network.",
    useCase: "Hydraulic pump oil vibration analysis and peak surge staggering.",
    kpi: "18% Energy Cost Saving"
  },
  {
    id: "electronics",
    name: "Electronics Assembly",
    icon: "Tablet",
    desc: "Track microscopic SMD components, coordinate reflow oven temperature curves, and monitor high-speed pick-and-place lines.",
    useCase: "High-precision AI vision inspection looking for misaligned circuit board chips.",
    kpi: "0.01% Vision Escape Limit"
  },
  {
    id: "pharmaceutical",
    name: "Pharmaceutical",
    icon: "ShieldAlert",
    desc: "Guarantee 100% regulatory compliance, continuous cleanroom temperature/humidity logging, and secure batch tracking records.",
    useCase: "Continuous digital signature batch logs with automated regulatory audit reports.",
    kpi: "100% Audit Compliance"
  },
  {
    id: "food-processing",
    name: "Food & Beverage",
    icon: "Flame",
    desc: "Maximize processing sanitation compliance, record pasteurization heat levels, and log high-speed bottling line efficiency.",
    useCase: "Oven baking profile anomaly identification on high-volume product lines.",
    kpi: "14% Line Speed Tuning"
  },
  {
    id: "packaging",
    name: "Packaging Systems",
    icon: "Package",
    desc: "Streamline automated tray packagers, continuous carton sealers, and pick-and-pack conveyor networks with SCADA nodes.",
    useCase: "Proactive mechanical drive belt slip predictions using motor current feedback.",
    kpi: "24/7 Continuous Feed"
  },
  {
    id: "logistics",
    name: "Smart Logistics",
    icon: "Truck",
    desc: "Deploy autonomous warehouse mobile robots, automatic cargo scanners, and sub-second RFID container inventory audits.",
    useCase: "Real-time RFID material routing through robot picking paths.",
    kpi: "99.9% Stock Accuracy"
  }
];

export const WHY_CHOOSE_US = [
  {
    title: "Deep Industry Expertise",
    desc: "Our engineering squad has over 20+ years of shop floor experience across PLC, SCADA, and DCS systems, alongside cutting-edge Cloud IT capabilities."
  },
  {
    title: "AI-Powered Predictive Models",
    desc: "Go beyond basic threshold alerts. Our advanced multi-sensor spatial neural models identify impending failures earlier and with far higher precision."
  },
  {
    title: "Bespoke & Tailor-Made Integration",
    desc: "We don't force generic software onto your unique operations. We easily integrate with your legacy machinery (brownfield) and modern systems (greenfield)."
  },
  {
    title: "Real-Time Visualization & Control",
    desc: "Sub-millisecond data synchronization guarantees your HMIs and operator boards display real-time operational metrics across all plants."
  },
  {
    title: "Secure End-to-End Execution",
    desc: "Engineered with modern defense security standards, safeguarding your operational technology (OT) networks from cyber vulnerabilities."
  },
  {
    title: "Dedicated 24/7/365 On-Call Support",
    desc: "Manufacturing lines never sleep. Our global expert engineering desks are always on hand to keep your smart factories running without interruption."
  }
];

export const CASE_STUDIES: CaseStudy[] = [
  {
    id: "downtime-reduction",
    title: "85% Unplanned Downtime Reduction",
    industry: "Automotive Suspension Plant",
    image: "https://picsum.photos/seed/autofactory/800/600",
    kpiLabel: "Downtime Reduced",
    kpiValue: "85%",
    results: [
      "Connected 42 high-speed welding robots utilizing our IoT predictive edge processors",
      "Saved over $1.2M in potential lost operational time over the initial twelve months",
      "Transitioned plant operations entirely from sudden emergency patching to planned bi-weekly intervals"
    ],
    client: "Global Tier-1 Automotive Parts Manufacturer",
    summary: "How an automotive supplier connected legacy brownfield machinery to SenWorx Predict, identifying hydraulic pump deterioration 12 days before an actual physical snap."
  },
  {
    id: "smart-factory-exec",
    title: "Full 360° Smart Factory Implementation",
    industry: "High-Precision Aerospace Components",
    image: "https://picsum.photos/seed/aerosmart/800/600",
    kpiLabel: "First-Pass Yield",
    kpiValue: "99.97%",
    results: [
      "Digitized and connected everything from CNC centers to automated assembly tooling gauges",
      "Achieved zero scrap parts escaped over 14 consecutive weeks using integrated digital Poka-Yoke checkpoints",
      "Automated e-Kanban material replenishment requests directly to logistics mobile units"
    ],
    client: "European Aviation & Turbine Assembler",
    summary: "Transitioned a traditional aerospace manufacturing facility into a highly cohesive cyber-physical system, boosting OEE by 22%."
  },
  {
    id: "energy-optimization",
    title: "Decarbonizing Heavy Hydraulic Presses",
    industry: "Heavy Steel Forging and Fabrication",
    image: "https://picsum.photos/seed/steelmill/800/600",
    kpiLabel: "Grid Cost Saved",
    kpiValue: "22.5%",
    results: [
      "Deployed smart edge power quality analyzers recording power factor issues down to milliseconds",
      "Optimized heavy machinery duty cycles, staggering heating cycles dynamically",
      "Identified and isolated motor air pump leaks, recovering 15% wasted electricity"
    ],
    client: "International Forging and Metallurgy Group",
    summary: "By deploying SenWorx power analytics, a heavy industrial steel manufacturer reduced structural utilities expenses by staggering heavy press cycles."
  }
];

export const BLOG_POSTS: BlogPost[] = [
  {
    id: "what-is-industry-4",
    title: "The Beginners' Blueprint to Industry 4.0 and Smart Manufacturing Platforms",
    category: "Guides",
    readTime: "6 min read",
    date: "June 4, 2026",
    summary: "Unpack the core layers of modern smart manufacturing—from edge sensor integrations to advanced predictive AI algorithms.",
    content: "Industry 4.0 represents the complete convergence of IT systems with operational technology (OT). This in-depth guide covers the foundational layers: edge connectivity adapters, scalable time-series datastores, automated predictive analytics, and real-time visual operator boards. We explain how you can start and scale from small site pilot projects into global smart manufacturing blueprints."
  },
  {
    id: "predictive-maintenance-vibration",
    title: "Machine Vibration Spectrum Analysis: Catching Rotor Faults Before They Snap",
    category: "Technical Papers",
    readTime: "8 min read",
    date: "May 28, 2026",
    summary: "How sub-harmonic vibration spectrum changes indicate bearing degradation, oil starvation, and rotor stress curves early.",
    content: "Vibration is the heartbeat of physical motors. By deploying high-frequency accelerometer sensors and processing their output via Fast Fourier Transform (FFT) algorithms, SenWorx's predictive software classifies bearing wear patterns long before thermal friction rises. Learn about the physical mathematical indicators of motor rotor imbalance."
  },
  {
    id: "digital-poka-yoke-zero-defects",
    title: "How Digital Poka-Yoke Checkpoints Achieve Zero Manual Assembly Quality Escapes",
    category: "Best Practices",
    readTime: "5 min read",
    date: "May 15, 2026",
    summary: "Combining smart Bluetooth calipers, digital torque logs, and vision checks at standard manual operator stations.",
    content: "Manual manufacturing operations are highly susceptible to human error—from skipped screws to incorrect fastening torque specifications. Digital Poka-Yoke processes integrate smart assembly tools directly into operator guidance software, verifying each action before releasing the physical part to the next station."
  }
];

export const TESTIMONIALS = [
  {
    quote: "SenWorx's Industrial IoT integration has fundamentally transformed our plant visibility! We went from manual clipboard logs to fully automated real-time line summaries. The ROI was clear in less than six months.",
    author: "Ingrid Schmidt",
    position: "VP of Global Operations, Continental Suspension Corp",
    avatarColor: "bg-blue-600"
  },
  {
    quote: "The predictive maintenance AI model identified a failing bearing on our critical air compressor 10 days before an shut down could occur. Real-world predictive analytics that actually overdeliver!",
    author: "Devesh Patel",
    position: "Smart Factory Hub Lead, Vanguard Aviation Components",
    avatarColor: "bg-cyan-600"
  },
  {
    quote: "Implementing SenWorx's digital assembly error-proofing system eliminated our long-time quality escapes overnight. The manual pick-to-light indicators make our line onboarding incredibly fast too.",
    author: "Marc-Antoine Dubois",
    position: "Plant Director, Electrolux Precision Linings",
    avatarColor: "bg-indigo-600"
  }
];
