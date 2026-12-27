export type CapabilityGroup = {
  category: string;
  description: string;
  items: string[];
};

export const CAPABILITY_GROUPS: CapabilityGroup[] = [
  {
    category: "Leadership",
    description: "Guiding student executive committees and mobilising large volunteer teams.",
    items: ["Team Leadership", "Cross-Functional Coordination", "Volunteer Management"],
  },
  {
    category: "Management",
    description: "Structured planning and reliable execution of multi-stakeholder initiatives.",
    items: ["Event Planning", "Project Management", "Operations Coordination"],
  },
  {
    category: "Strategy",
    description: "Establishing governance frameworks and resolving operational bottlenecks.",
    items: ["Organisational Planning", "Process Optimization", "Problem-Solving"],
  },
  {
    category: "Communication",
    description: "Aligning faculty, student bodies, and external partners with clarity.",
    items: ["Public Speaking & Sessions", "Stakeholder Communication", "Editorial Reporting"],
  },
  {
    category: "Digital & Engineering",
    description: "Hands-on technical exposure across VLSI, RF, and digital design tools.",
    items: ["Cadence Virtuoso", "MATLAB & Simulink", "Canva & Visual Design"],
  },
  {
    category: "Institutional",
    description: "Maintaining accurate records, academic coordination, and office workflows.",
    items: ["Microsoft Excel, Word & PowerPoint", "Documentation Management", "Academic Coordination"],
  },
];
