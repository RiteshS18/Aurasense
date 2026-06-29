import type { SiteConfig, NavItem, Service, ProcessStep, CaseStudy } from "@/types";

export const siteConfig: SiteConfig = {
  name: "AuraSense Technologies",
  tagline: "Automation. Intelligence. Delivered.",
  description:
    "AuraSense Technologies engineers bespoke automation systems — from discovery to deployment. AI, Industrial Automation, Robotics, Embedded Systems, IoT.",
  email: "hello@aurasense.in",
  location: "Erode District, Tamil Nadu, India",
  registration: "MCA Incorporated · DPIIT Startup India",
};

export const navItems: NavItem[] = [
  { label: "How We Work", href: "#process" },
  { label: "Services", href: "#services" },
  { label: "Portfolio", href: "#portfolio" },
  { label: "About", href: "#about" },
  { label: "Contact", href: "#contact" },
];

export const services: Service[] = [
  {
    id: "industrial-automation",
    icon: "⚙",
    title: "Industrial Automation",
    description:
      "Custom PLC-level and embedded control systems for manufacturing, agri-processing, and factory floors — engineered for your exact workflow, not adapted from a template.",
    tags: ["ESP32", "PLCs", "SCADA", "Sensors", "Relay Logic"],
    depth: "From sensor wiring to control panel commissioning",
  },
  {
    id: "ai-ml-integration",
    icon: "◈",
    title: "AI & ML Integration",
    description:
      "Predictive analytics, computer vision, and edge-AI deployment that runs on your hardware — not someone else's cloud subscription. Models trained on your operational data.",
    tags: ["Edge AI", "LSTM", "Vision", "Anomaly Detection", "TFLite"],
    depth: "Model training through embedded deployment",
  },
  {
    id: "iot-monitoring",
    icon: "◉",
    title: "IoT & Remote Monitoring",
    description:
      "Connected sensor networks with real-time dashboards, intelligent alerts, and remote control — built for reliability in field and industrial conditions.",
    tags: ["MQTT", "Telegram Bot", "Dashboard", "OTA Updates"],
    depth: "Field-hardened connectivity architecture",
  },
  {
    id: "agritech-systems",
    icon: "◬",
    title: "AgriTech Systems",
    description:
      "Precision irrigation controllers, crop monitoring, and farm automation that reduces input costs and increases yield predictability — designed for Tamil Nadu's agricultural realities.",
    tags: ["Irrigation", "Solar", "Motor Protection", "NTP Scheduling"],
    depth: "End-to-end farm automation systems",
  },
  {
    id: "energy-power",
    icon: "◫",
    title: "Energy & Power Systems",
    description:
      "3-phase monitoring, voltage protection, and smart energy management with automated fault detection and load balancing — protecting industrial equipment from grid instability.",
    tags: ["3-Phase", "ZMPT101B", "Protection", "Load Balancing"],
    depth: "Power quality monitoring and protection",
  },
  {
    id: "process-digitisation",
    icon: "◪",
    title: "Process Digitisation",
    description:
      "Convert manual, paper-based, or analogue workflows into tracked, auditable, and automatable digital processes. No ERP required. No unnecessary complexity.",
    tags: ["Workflow", "HMI", "Cloud Sync", "Audit Trail"],
    depth: "Analogue-to-digital operational transformation",
  },
];

export const processSteps: ProcessStep[] = [
  {
    number: "01",
    label: "Discovery",
    description:
      "We visit your site, meet your team, and capture the exact problem statement — not assumptions.",
    detail:
      "On-site assessment, operator interviews, workflow observation, constraint mapping, and problem statement documentation. We see the problem firsthand.",
    deliverable: "Problem Statement Document + Site Assessment Report",
  },
  {
    number: "02",
    label: "Internal Design",
    description:
      "Our engineers and AI specialists map the architecture, select technologies, and define deliverables.",
    detail:
      "System architecture design, technology selection rationale, hardware BOM, software stack specification, timeline estimation, and risk identification.",
    deliverable: "System Architecture Doc + Technical Specification",
  },
  {
    number: "03",
    label: "Prototype",
    description:
      "A working prototype is built fast — enough to demonstrate logic, flow, and value to your stakeholders.",
    detail:
      "Rapid prototype on development hardware demonstrating core logic. Stakeholder demonstration session. Feedback incorporated before full build begins.",
    deliverable: "Working Prototype + Demo Session",
  },
  {
    number: "04",
    label: "Build & Refine",
    description:
      "After your approval, we engineer the full production-grade product, tested and hardened for your environment.",
    detail:
      "Production hardware assembly, firmware/software development, integration testing, environmental hardening, load testing, and documentation preparation.",
    deliverable: "Production System + Full Documentation",
  },
  {
    number: "05",
    label: "Install & Demo",
    description:
      "We handle on-site installation, team training, and a live demo — handing over a system that runs.",
    detail:
      "Physical installation, wiring, commissioning, operator training, live demonstration of all features, and handover documentation. System runs before we leave.",
    deliverable: "Commissioned System + Trained Operators + Support Plan",
  },
];

export const caseStudies: CaseStudy[] = [
  {
    id: "smart-irrigation",
    industry: "AgriTech",
    location: "Erode, Tamil Nadu",
    title: "3-Phase Smart Irrigation Controller",
    description:
      "A coconut, banana, guava, and leafy-greens farm needed automated sequential irrigation across four zones with 3-phase motor protection, NTP scheduling, and remote Telegram control — eliminating daily manual operation by the farm owner.",
    problem:
      "Farm owner was manually operating irrigation pumps multiple times daily across four crop zones with different water schedules. A single pump failure without voltage protection could destroy the motor. No remote visibility meant the owner had to be physically present.",
    architecture:
      "ESP32-based control unit with 3-phase voltage monitoring via ZMPT101B sensors, relay switching bank for zone control, NTP-synchronized scheduling, MQTT telemetry to cloud dashboard, and Telegram Bot API for remote override commands.",
    technologies: [
      "ESP32",
      "ZMPT101B",
      "MQTT",
      "Telegram Bot API",
      "NTP",
      "SCADA",
      "3-Phase Relay Control",
    ],
    metrics: [
      { value: "4", label: "Crop Zones Automated" },
      { value: "100%", label: "Remote Control via Telegram" },
      { value: "24/7", label: "Voltage Fault Monitoring" },
    ],
    status: "deployed",
  },
  {
    id: "rf-bug-detector",
    industry: "Security",
    location: "Proof of Concept",
    title: "AI-Powered RF Bug Detector",
    description:
      "A wideband RF detection system using an ADF4351 synthesizer, custom BPF/LNA chain, and directional antennas — capable of identifying hidden transmitters across frequency bands used by surveillance devices.",
    problem:
      "Need for a portable, intelligent RF spectrum scanner capable of identifying hidden surveillance transmitters across commercial and restricted frequency bands — without relying on expensive proprietary spectrum analyzer hardware.",
    architecture:
      "ADF4351 frequency synthesizer for sweep generation, custom-designed bandpass filters and low-noise amplifier chain, directional antenna array, edge computing unit for signal classification, and a real-time signal strength display.",
    technologies: [
      "ADF4351",
      "BPF/LNA Chain",
      "Directional Antenna Array",
      "Edge Computing",
      "Signal Classification",
      "Real-Time DSP",
    ],
    metrics: [
      { value: "6 GHz", label: "Detection Range" },
      { value: "Custom", label: "Antenna Array Design" },
      { value: "Edge", label: "Real-Time Processing" },
    ],
    status: "poc",
  },
  {
    id: "voltage-stability-monitor",
    industry: "Energy",
    location: "Concept-to-Product",
    title: "Predictive Voltage Stability Monitor",
    description:
      "An ESP32-based LSTM voltage forecasting system that predicts grid instability before faults occur — designed for small industrial loads in regions with fluctuating power supply.",
    problem:
      "Small industrial facilities in power-unstable regions experience equipment damage and production losses due to voltage fluctuations. Reactive protection triggers after damage begins. Predictive intervention requires forecasting instability seconds before it occurs.",
    architecture:
      "ESP32 with ZMPT101B voltage sensing sampling at 1kHz, onboard LSTM model inference using TensorFlow Lite for Microcontrollers, threshold-based relay protection, MQTT telemetry to cloud dashboard with historical trend visualization.",
    technologies: [
      "ESP32",
      "LSTM",
      "TFLite Micro",
      "ZMPT101B",
      "MQTT",
      "Cloud Dashboard",
      "Predictive Modeling",
    ],
    metrics: [
      { value: "LSTM", label: "Prediction Model" },
      { value: "±1%", label: "Voltage Accuracy" },
      { value: "Cloud", label: "Remote Dashboard" },
    ],
    status: "deployed",
  },
];

export const stats = [
  { value: "5", label: "Step Delivery Process", suffix: "" },
  { value: "100", label: "Custom Built Solutions", suffix: "%" },
  { value: "3", label: "Deployed Field Systems", suffix: "+" },
  { value: "6", label: "GHz Detection Capability", suffix: "" },
];

export const credentials = [
  {
    title: "National-Level Competition Track Record",
    description:
      "Multiple first-prize wins at Anna University, CIT Coimbatore, PSG Tech — our team builds systems that perform under scrutiny.",
    highlight: "1st Prize",
  },
  {
    title: "Consulting-to-Product Model",
    description:
      "We take your problem statement, prototype it, refine it with you, and deliver a complete production system. No advisory-only engagements.",
    highlight: "End-to-End",
  },
  {
    title: "IEEE & Industry Credentials",
    description:
      "Founded by IEEE Communication Society chapter leadership — with the technical rigour and professional standards that come with it.",
    highlight: "IEEE",
  },
  {
    title: "Tamil Nadu Rooted",
    description:
      "Based in Erode district. We understand regional industries — textiles, agriculture, manufacturing — and build for those realities.",
    highlight: "Erode, TN",
  },
];

export const industries = [
  {
    id: "manufacturing",
    label: "Manufacturing",
    code: "MFG",
    description: "Factory floor automation, quality control, process control",
    bottleneck: "Manual inspection cycles, unplanned downtime, paper-based tracking",
  },
  {
    id: "agriculture",
    label: "Agriculture",
    code: "AGR",
    description: "Irrigation scheduling, crop monitoring, motor protection",
    bottleneck: "Manual irrigation, crop loss from over/under watering, motor burnout",
  },
  {
    id: "energy",
    label: "Energy & Power",
    code: "ENR",
    description: "Grid monitoring, fault prediction, load management",
    bottleneck: "Equipment damage from voltage instability, reactive-only protection",
  },
  {
    id: "textiles",
    label: "Textiles",
    code: "TXT",
    description: "Process automation, quality tracking, machine monitoring",
    bottleneck: "Manual quality checks, production data on paper, machine idle time",
  },
];
