// ==========================================
// Manufacturing Processes
// ==========================================

export const PROCESSES = [
  "Cutting",
  "Machining",
  "Heat Treatment",
  "Grinding",
  "Inspection",
  "Packing",
];

// ==========================================
// Machines
// ==========================================

export const MACHINES = {
  Cutting: [
    "CNC 101",
    "CNC 102",
    "Laser Cutter 1",
  ],

  Machining: [
    "CNC 201",
    "CNC 202",
    "Mill 5",
  ],

  "Heat Treatment": [
    "Furnace A",
    "Furnace B",
    "Quench Tank 1",
  ],

  Grinding: [
    "Grinder 301",
    "Grinder 302",
    "Surface Grinder 1",
  ],

  Inspection: [
    "Inspection Bay 1",
    "Inspection Bay 2",
    "CMM Station",
  ],

  Packing: [
    "Pack Line 1",
    "Pack Line 2",
    "Wrap Station A",
  ],
};

// ==========================================
// Rejection Reasons by Process
// ==========================================

export const REASONS = {
  Cutting: [
    "Rust",
    "Dimension Mismatch",
    "Machine Failure",
  ],

  Machining: [
    "Surface Crack",
    "Dimension Mismatch",
    "Tool Wear",
  ],

  "Heat Treatment": [
    "Surface Crack",
    "Warping",
    "Furnace Error",
  ],

  Grinding: [
    "Scratch",
    "Surface Crack",
    "Dimension Mismatch",
  ],

  Inspection: [
    "Operator Error",
    "Surface Crack",
    "Dimension Mismatch",
  ],

  Packing: [
    "Damage in Transit",
    "Operator Error",
    "Packaging Defect",
  ],
};

// ==========================================
// Materials
// ==========================================

export const MATERIALS = [
  "Brass Pipe",
  "Steel Rod",
  "Aluminium Plate",
  "Copper Wire",
  "Cast Iron Block",
  "Stainless Sheet",
  "Bronze Rod",
  "Zinc Plate",
];

// ==========================================
// Pie Chart Colors
// ==========================================

export const REASON_COLORS = {
  Surface: "#3b82f6",
  Scratch: "#ef4444",
  Wear: "#f59e0b",
  Operator: "#1f2937",
  Machine: "#14b8a6",
};

// ==========================================
// Dashboard Theme Colors
// ==========================================

export const COLORS = {
  primary: "#2563eb",
  success: "#16a34a",
  danger: "#dc2626",
  warning: "#f59e0b",
  orange: "#ea580c",
  gray: "#6b7280",
  background: "#f8fafc",
  white: "#ffffff",
};