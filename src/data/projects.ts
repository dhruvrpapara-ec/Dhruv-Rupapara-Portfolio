export type ProjectCaseStudy = {
  id: string;
  num: string;
  title: string;
  category: string;
  period: string;
  status: string;
  valueSummary: string;
  image: string;
  objective: string;
  problem: string;
  role: string;
  responsibilities: string[];
  execution: string;
  stakeholders: string;
  results: string[];
  stack: string[];
};

export const PROJECTS: ProjectCaseStudy[] = [
  {
    id: "nss-connect",
    num: "01",
    title: "NSS Connect Portal",
    category: "Operations & Web Platform",
    period: "2024 – 2025",
    status: "Institutional Initiative",
    valueSummary:
      "Streamlined volunteer coordination and standardized post-event reporting across campus NSS units.",
    image: "/hero-images/Projects/NSS Connect Portal.png",
    objective:
      "Centralize volunteer coordination, event scheduling, and structured reporting for CHARUSAT NSS.",
    problem:
      "Managing 500+ volunteers across 15+ large-scale initiatives through manual spreadsheets and chat threads caused coordination delays.",
    role: "Initiative Lead & Systems Architect",
    responsibilities: [
      "Defined operational workflows for student coordinators and executive committees.",
      "Structured event reporting templates and volunteer tracking pipelines.",
    ],
    execution:
      "Designed a centralized web portal architecture uniting role-based access, attendance tracking, and post-event documentation.",
    stakeholders: "CHARUSAT NSS Cell, Student Executive Committee, 500+ Campus Volunteers",
    results: [
      "Reduced coordination delays across multi-institute NSS drives.",
      "Standardized reporting across 15+ campus-wide initiatives.",
    ],
    stack: ["Workflow Automation", "Volunteer Management", "Structured Reporting", "Web Architecture"],
  },
  {
    id: "rfid-attendance",
    num: "02",
    title: "RFID Smart Attendance",
    category: "Embedded Systems · STM32F103",
    period: "2024",
    status: "Academic Hardware Prototype",
    valueSummary:
      "Automated classroom and lab attendance logging with instant RFID verification and LCD feedback.",
    image: "/hero-images/Projects/RFID Smart Attendance.png",
    objective:
      "Build a deterministic, low-latency hardware attendance terminal using an STM32F103 microcontroller.",
    problem:
      "Manual roll-calls consume instructional time and introduce transcription errors in lab and classroom environments.",
    role: "Embedded Hardware & Firmware Developer",
    responsibilities: [
      "Interfaced RFID reader module and character LCD with STM32F103.",
      "Implemented real-time tag verification and serial logging firmware.",
    ],
    execution:
      "Programmed interrupt-driven SPI/UART communication in Embedded C with immediate LCD confirmation feedback.",
    stakeholders: "ECE Academic Lab & Faculty Evaluators, CSPIT",
    results: [
      "Achieved instant tag recognition with real-time visual LCD feedback.",
      "Delivered reliable structured logging for attendance verification.",
    ],
    stack: ["STM32F103", "Embedded C", "RFID", "LCD Interface"],
  },
  {
    id: "iot-security",
    num: "03",
    title: "IoT Security System",
    category: "IoT & Real-Time Telemetry",
    period: "2024",
    status: "Academic Hardware Prototype",
    valueSummary:
      "Improved intrusion-alert response efficiency using event-triggered sensor telemetry.",
    image: "/hero-images/Projects/IoT Security System.png",
    objective:
      "Develop a sensor-driven intrusion detection system with optimized communication latency.",
    problem:
      "Conventional polling loops create delayed alerts and unnecessary bandwidth overhead in low-power sensor nodes.",
    role: "Systems & Protocol Designer",
    responsibilities: [
      "Integrated motion and perimeter sensors with microcontroller telemetry.",
      "Optimized message framing and alert dispatch protocols.",
    ],
    execution:
      "Implemented event-triggered sensor interrupts paired with lightweight telemetry payloads for rapid alert delivery.",
    stakeholders: "ECE Project Review Panel, CSPIT",
    results: [
      "Improved intrusion response efficiency through streamlined alert protocols.",
      "Validated continuous monitoring reliability across test cycles.",
    ],
    stack: ["IoT Sensors", "Communication Protocols", "Real-Time Alerts", "Hardware Integration"],
  },
  {
    id: "cmos-flipflop",
    num: "04",
    title: "CMOS D Flip-Flop",
    category: "VLSI Design · Cadence Virtuoso",
    period: "2025",
    status: "Circuit Simulation Study",
    valueSummary:
      "Benchmarked power vs. propagation delay across technology nodes to optimize sequential logic efficiency.",
    image: "/hero-images/Projects/CMOS D Flip-Flop.png",
    objective:
      "Design and benchmark CMOS D flip-flop topologies across multiple technology nodes for optimal power-delay product.",
    problem:
      "Sequential logic elements dominate clock-tree dynamic power and constrain maximum operating frequency in digital ICs.",
    role: "VLSI Circuit Designer",
    responsibilities: [
      "Created schematic-level CMOS D flip-flop circuits in Cadence Virtuoso.",
      "Performed transient power, propagation delay, and setup/hold timing analysis.",
    ],
    execution:
      "Simulated transistor sizing variations across technology nodes to minimize dynamic power dissipation without degrading clock-to-Q delay.",
    stakeholders: "EC Department VLSI Lab, CSPIT, CHARUSAT",
    results: [
      "Completed comparative power and delay characterization across technology nodes.",
      "Identified optimal sizing ratios for improved Power-Delay Product (PDP).",
    ],
    stack: ["Cadence Virtuoso", "CMOS VLSI", "Power Analysis", "Timing Optimization"],
  },
  {
    id: "patch-antenna",
    num: "05",
    title: "9 GHz Patch Antenna",
    category: "RF & Microwave · X-Band",
    period: "2025",
    status: "EM Simulation Study",
    valueSummary:
      "Engineered a compact 9 GHz X-band microstrip antenna with matched impedance and stable radiation.",
    image: "/hero-images/Projects/9 GHz Patch Antenna.png",
    objective:
      "Design and simulate a compact 9 GHz inset-fed microstrip patch antenna for X-band communication links.",
    problem:
      "High-frequency X-band antennas require precise impedance matching and substrate geometry to avoid return-loss degradation.",
    role: "RF Design & Simulation Engineer",
    responsibilities: [
      "Calculated patch dimensions and inset-feed depth for 50-ohm matching at 9 GHz.",
      "Evaluated S11 return loss, VSWR, and far-field radiation patterns.",
    ],
    execution:
      "Modeled and iteratively tuned microstrip feed geometry in EM simulation to achieve stable resonance at 9 GHz.",
    stakeholders: "RF & Microwave Engineering Faculty, CSPIT, CHARUSAT",
    results: [
      "Achieved effective impedance matching at 9 GHz center frequency.",
      "Verified stable directional radiation characteristics for X-band use.",
    ],
    stack: ["X-Band RF", "Microstrip Patch", "Impedance Matching", "EM Simulation"],
  },
];
