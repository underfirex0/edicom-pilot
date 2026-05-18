export type SystemStatus = "live" | "building" | "critical" | "warning" | "paused";
export type HealthGrade = "A+" | "A" | "B+" | "B" | "B-" | "C+" | "C" | "D";

export interface System {
  id: string;
  name: string;
  type: string;
  status: SystemStatus;
  health: HealthGrade;
  progress: number;
  color: string;
  icon: string;
  owner: string;
  ownerInitials: string;
  team: string;
  lastActivity: string;
  metrics: { value: string; label: string }[];
  aiNote: string;
  aiNoteType: "info" | "warning" | "critical";
  description: string;
  funnel: { name: string; count: string; pct: number; color: string }[];
  insights: string[];
  kpis: { label: string; value: string; delta?: string; up?: boolean }[];
  weeklyActivity: number[];
}

export const SYSTEMS: System[] = [
  {
    id: "rdv",
    name: "RDV Proactive",
    type: "Commercial Appointment Management",
    status: "live",
    health: "A+",
    progress: 82,
    color: "#4F7EFF",
    icon: "📅",
    owner: "M. Alami",
    ownerInitials: "MA",
    team: "Sales",
    lastActivity: "2h ago",
    metrics: [
      { value: "847", label: "Total RDV" },
      { value: "94%", label: "Confirm Rate" },
      { value: "47", label: "Today" },
    ],
    aiNote: "Tue 10–11h shows +23% pickup rate — optimize callback scheduling",
    aiNoteType: "info",
    description:
      "Proactive commercial appointment management system orchestrating outbound calls, callback scheduling, and lead-to-meeting conversion for the Edicom sales team. The system tracks every interaction from first contact through confirmed appointment.",
    funnel: [
      { name: "Leads Contacted", count: "1,200", pct: 100, color: "#4F7EFF" },
      { name: "First Response", count: "936 (78%)", pct: 78, color: "#7BA3FF" },
      { name: "Qualified Interest", count: "744 (62%)", pct: 62, color: "#00D4AA" },
      { name: "Appointment Set", count: "576 (48%)", pct: 48, color: "#F5A623" },
      { name: "Confirmed RDV", count: "528 (44%)", pct: 44, color: "#9B6DFF" },
      { name: "Completed", count: "456 (38%)", pct: 38, color: "#3ECF8E" },
    ],
    insights: [
      "Callback windows Tuesday 10–11h show +23% pickup rate versus other time slots — update scheduling rules",
      "94% appointment confirmation rate indicates strong prospect quality — maintain current qualification criteria",
      "Q2 projection: 1,240 total RDV if current velocity maintained (+18% above target). Consider scaling team.",
      "Cross-system: XY-verified businesses convert 2.3× better — prioritize XY-enriched leads in outreach queue",
    ],
    kpis: [
      { label: "Q2 Target", value: "1,050", delta: "+18%", up: true },
      { label: "Current Pace", value: "1,240", delta: "On track", up: true },
      { label: "Avg Handle Time", value: "4.2 min", delta: "-12%", up: true },
      { label: "No-show Rate", value: "6%", delta: "-2%", up: true },
    ],
    weeklyActivity: [34, 41, 38, 52, 47, 43, 47],
  },
  {
    id: "bi",
    name: "BI-Edicom",
    type: "Enterprise Intelligence · LES500",
    status: "live",
    health: "A",
    progress: 71,
    color: "#00D4AA",
    icon: "📊",
    owner: "S. Benali",
    ownerInitials: "SB",
    team: "Data Intelligence",
    lastActivity: "4h ago",
    metrics: [
      { value: "387", label: "Forms In" },
      { value: "92%", label: "Quality" },
      { value: "LES500", label: "Scope" },
    ],
    aiNote: "Sector Industrie at 68% — 57 forms pending field validation",
    aiNoteType: "info",
    description:
      "Enterprise business intelligence collection platform for the LES500 top Moroccan businesses. Collects structured data through multi-field forms, validates against external sources, and feeds the enrichment pipeline.",
    funnel: [
      { name: "LES500 Targets", count: "500", pct: 100, color: "#00D4AA" },
      { name: "Forms Sent", count: "385 (77%)", pct: 77, color: "#5DCAA5" },
      { name: "Opened", count: "355 (71%)", pct: 71, color: "#4F7EFF" },
      { name: "Submitted", count: "340 (68%)", pct: 68, color: "#F5A623" },
      { name: "Validated", count: "315 (63%)", pct: 63, color: "#9B6DFF" },
      { name: "Enriched & Live", count: "290 (58%)", pct: 58, color: "#3ECF8E" },
    ],
    insights: [
      "Sector Industrie completeness at 68% — 57 forms pending field validation by Operations team",
      "92% data quality score above 80% industry benchmark — strong form design and validation rules",
      "BI-Edicom data can pre-seed Fabricant detection model — estimated 340h/month validation saving",
      "LES500 completion rate improving +8% week-over-week — Q2 full completion achievable by June 30",
    ],
    kpis: [
      { label: "LES500 Coverage", value: "77%", delta: "+8% WoW", up: true },
      { label: "Data Quality", value: "92%", delta: "+2%", up: true },
      { label: "Avg Completion", value: "14 min", delta: "Optimal", up: true },
      { label: "Pending Review", value: "57", delta: "+12", up: false },
    ],
    weeklyActivity: [28, 35, 42, 38, 51, 44, 38],
  },
  {
    id: "fmc",
    name: "FMC Form System",
    type: "Operational Workflow Management",
    status: "warning",
    health: "C+",
    progress: 61,
    color: "#F5A623",
    icon: "📋",
    owner: "H. Radi",
    ownerInitials: "HR",
    team: "Operations",
    lastActivity: "30m ago",
    metrics: [
      { value: "1,204", label: "Forms Sent" },
      { value: "78%", label: "Response" },
      { value: "3", label: "Blocked" },
    ],
    aiNote: "ALERT: 3 forms blocked — 48h delay risk on BI-Edicom downstream",
    aiNoteType: "critical",
    description:
      "Operational form distribution and workflow management system. Handles form creation, distribution to field agents, response collection, automated validation, and routing to downstream systems including BI-Edicom.",
    funnel: [
      { name: "Forms Created", count: "1,204", pct: 100, color: "#F5A623" },
      { name: "Distributed", count: "1,204 (100%)", pct: 100, color: "#EF9F27" },
      { name: "Responses Received", count: "939 (78%)", pct: 78, color: "#4F7EFF" },
      { name: "Auto-Validated", count: "782 (65%)", pct: 65, color: "#9B6DFF" },
      { name: "Human Validated", count: "746 (62%)", pct: 62, color: "#00D4AA" },
      { name: "Archived & Sent", count: "710 (59%)", pct: 59, color: "#3ECF8E" },
    ],
    insights: [
      "🔴 CRITICAL: 3 forms in validation queue pending Operations sign-off — immediate action required",
      "48h delay risk: blocked forms feed BI-Edicom LES500 dataset — 23% of dataset freshness at risk",
      "78% response rate strong vs industry benchmark (70%) — form design and targeting effective",
      "Automation opportunity: 80% of validation rules can be auto-applied — would eliminate manual queue entirely",
    ],
    kpis: [
      { label: "Response Rate", value: "78%", delta: "+3%", up: true },
      { label: "Blocked Queue", value: "3 forms", delta: "ACTION NEEDED", up: false },
      { label: "Avg Response Time", value: "6.2h", delta: "+1.2h", up: false },
      { label: "Auto-validation", value: "65%", delta: "+5%", up: true },
    ],
    weeklyActivity: [55, 62, 58, 70, 65, 72, 60],
  },
  {
    id: "whatsapp",
    name: "WhatsApp Lead System",
    type: "AI Lead Qualification · Télécontact",
    status: "critical",
    health: "D",
    progress: 54,
    color: "#FF6B6B",
    icon: "💬",
    owner: "A. Khalil",
    ownerInitials: "AK",
    team: "AI / Télécontact",
    lastActivity: "2m ago",
    metrics: [
      { value: "423", label: "Leads In" },
      { value: "34%", label: "Qualify Rate" },
      { value: "5", label: "Bus. Pages" },
    ],
    aiNote: "CRITICAL: 34% qualify rate vs 60% target — bot training insufficient",
    aiNoteType: "critical",
    description:
      "AI-powered WhatsApp lead qualification pipeline converting Télécontact business page inquiries into qualified leads. Bot handles initial contact, AI performs qualification scoring, routing delivers to appropriate businesses, and marketplace aggregates for distribution.",
    funnel: [
      { name: "Business Page Visits", count: "1,847", pct: 100, color: "#4F7EFF" },
      { name: "WhatsApp Contact", count: "423 (23%)", pct: 23, color: "#00D4AA" },
      { name: "AI Qualification", count: "144 (34%)", pct: 34, color: "#FF6B6B" },
      { name: "Lead Routing", count: "132 (31%)", pct: 31, color: "#F5A623" },
      { name: "Business Delivery", count: "89 (21%)", pct: 21, color: "#9B6DFF" },
      { name: "Marketplace Live", count: "67 (16%)", pct: 16, color: "#3ECF8E" },
    ],
    insights: [
      "🔴 CRITICAL: Qualification rate 34% vs 60% target — bot training dataset insufficient for sector diversity",
      "Routing failures 340% higher when Taxonomy coverage below 65% — fix Taxonomy first for immediate gain",
      "147 dormant leads match verified XY profiles — reactivation campaign predicted +34 RDV, ~230k MAD",
      "B2B Services sector underrepresented in bot training (8% vs 31% of incoming leads) — retrain priority",
    ],
    kpis: [
      { label: "Qualify Rate", value: "34%", delta: "−26% vs target", up: false },
      { label: "Business Pages", value: "5 active", delta: "+2 pending", up: true },
      { label: "Avg Response Time", value: "2.4 min", delta: "On target", up: true },
      { label: "Marketplace Revenue", value: "67k MAD", delta: "+12%", up: true },
    ],
    weeklyActivity: [18, 22, 19, 25, 21, 17, 20],
  },
  {
    id: "taxonomy",
    name: "Taxonomy System",
    type: "Business Classification Engine",
    status: "building",
    health: "B-",
    progress: 45,
    color: "#9B6DFF",
    icon: "🏷",
    owner: "Y. Mansour",
    ownerInitials: "YM",
    team: "AI Team",
    lastActivity: "1h ago",
    metrics: [
      { value: "12k", label: "Classified" },
      { value: "58%", label: "Coverage" },
      { value: "847", label: "Categories" },
    ],
    aiNote: "23 new subcategories auto-generated for sector Services via clustering",
    aiNoteType: "info",
    description:
      "Semantic business classification engine that provides structured taxonomy for all enriched businesses. Forms the backbone for WhatsApp lead routing, Fabricant detection filtering, and cross-system business intelligence correlation.",
    funnel: [
      { name: "Total Business DB", count: "48,200", pct: 100, color: "#9B6DFF" },
      { name: "Classification Attempted", count: "34,700 (72%)", pct: 72, color: "#7A4BFF" },
      { name: "Primary Category", count: "31,300 (65%)", pct: 65, color: "#4F7EFF" },
      { name: "Sub-Category Assigned", count: "27,960 (58%)", pct: 58, color: "#F5A623" },
      { name: "High Confidence (>85%)", count: "21,200 (44%)", pct: 44, color: "#00D4AA" },
      { name: "Human Verified", count: "14,940 (31%)", pct: 31, color: "#3ECF8E" },
    ],
    insights: [
      "⚠ WARNING: 58% coverage below 65% threshold — WhatsApp lead routing degrading, 2 systems blocked",
      "AI semantic clustering identified 23 new subcategories for Services — auto-approval pending review",
      "Taxonomy accuracy 74% — below 85% target, additional training data from BI-Edicom forms would help",
      "Critical dependency: WhatsApp routing requires 65%+ coverage — prioritize B2B Services sector completion",
    ],
    kpis: [
      { label: "Coverage", value: "58%", delta: "+6% WoW", up: true },
      { label: "Accuracy", value: "74%", delta: "−11% vs target", up: false },
      { label: "Auto-classified", value: "92%", delta: "No human needed", up: true },
      { label: "New Categories", value: "23", delta: "This week", up: true },
    ],
    weeklyActivity: [8, 12, 15, 18, 22, 19, 24],
  },
  {
    id: "xy",
    name: "XY Enrichment System",
    type: "Map Intelligence & Verification",
    status: "warning",
    health: "B",
    progress: 68,
    color: "#3ECF8E",
    icon: "🗺",
    owner: "N. El Fassi",
    ownerInitials: "NE",
    team: "Geo Engineering",
    lastActivity: "24m ago",
    metrics: [
      { value: "38k", label: "Enriched" },
      { value: "79%", label: "Verified" },
      { value: "5,210", label: "Websites" },
    ],
    aiNote: "Map API at 78% daily quota — batch scheduling recommended",
    aiNoteType: "warning",
    description:
      "Business enrichment platform using geolocation map intelligence, website detection, and multi-source data fusion to create verified, comprehensive business profiles. Feeds RDV Proactive, WhatsApp routing, and Fabricant detection.",
    funnel: [
      { name: "Raw Business Records", count: "48,200", pct: 100, color: "#3ECF8E" },
      { name: "Map API Query Sent", count: "45,308 (94%)", pct: 94, color: "#28B078" },
      { name: "Location Matched", count: "41,452 (86%)", pct: 86, color: "#4F7EFF" },
      { name: "Profile Extracted", count: "39,524 (82%)", pct: 82, color: "#F5A623" },
      { name: "Cross-Verified", count: "38,078 (79%)", pct: 79, color: "#9B6DFF" },
      { name: "Gold Standard", count: "14,942 (31%)", pct: 31, color: "#00D4AA" },
    ],
    insights: [
      "⚠ Map API at 78% daily quota — implement overnight batch scheduling to prevent pipeline pause at ~14:00",
      "Data quality dropped 8pts since last week — verification failures concentrated in Casablanca-Est zone",
      "Verified businesses convert 2.3× better in RDV system — XY data directly drives commercial outcomes",
      "5,210 websites detected — feeds directly into Fabricant detection model with 89% accuracy boost",
    ],
    kpis: [
      { label: "Daily API Quota", value: "78%", delta: "⚠ High", up: false },
      { label: "Verification Rate", value: "79%", delta: "+2%", up: true },
      { label: "Websites Found", value: "5,210", delta: "+187 this week", up: true },
      { label: "Data Quality", value: "79/100", delta: "−8pts WoW", up: false },
    ],
    weeklyActivity: [420, 480, 510, 490, 530, 445, 380],
  },
  {
    id: "fabricant",
    name: "Fabricant Detection",
    type: "Business Filter & Website Identification",
    status: "building",
    health: "C",
    progress: 39,
    color: "#A4AABE",
    icon: "🏭",
    owner: "Data Team",
    ownerInitials: "DT",
    team: "Engineering",
    lastActivity: "3h ago",
    metrics: [
      { value: "4,847", label: "Detected" },
      { value: "63%", label: "With Website" },
      { value: "812", label: "Verified" },
    ],
    aiNote: "AI detection 89% accuracy via website + taxonomy cross-reference",
    aiNoteType: "info",
    description:
      "Automated manufacturer and fabricant identification system using multi-signal detection — website analysis, taxonomy cross-reference, business registry matching, and phone verification to identify and classify manufacturing businesses.",
    funnel: [
      { name: "Business DB Input", count: "48,200", pct: 100, color: "#A4AABE" },
      { name: "Taxonomy Pre-filter", count: "32,776 (68%)", pct: 68, color: "#7BA3FF" },
      { name: "Website Analysis", count: "25,064 (52%)", pct: 52, color: "#4F7EFF" },
      { name: "AI Classification", count: "21,690 (45%)", pct: 45, color: "#F5A623" },
      { name: "High-Confidence Match", count: "18,316 (38%)", pct: 38, color: "#9B6DFF" },
      { name: "Human Verified", count: "9,158 (19%)", pct: 19, color: "#3ECF8E" },
    ],
    insights: [
      "AI detection model achieves 89% accuracy using website + taxonomy cross-reference signal fusion",
      "Model retraining dataset at 62% completion — scheduled finish Jun 10, retraining Jun 15",
      "BI-Edicom Industrie sector data reduces manual validation by 87% — pipeline integration recommended",
      "63% of detected fabricants have websites — significantly above 40% national average for manufacturers",
    ],
    kpis: [
      { label: "AI Accuracy", value: "89%", delta: "+4%", up: true },
      { label: "Detection Rate", value: "38%", delta: "Building", up: true },
      { label: "Dataset Completion", value: "62%", delta: "Jun 10 target", up: true },
      { label: "Manual Verified", value: "812", delta: "+340 this week", up: true },
    ],
    weeklyActivity: [120, 145, 138, 162, 155, 148, 168],
  },
];

export interface ActivityEvent {
  id: string;
  type: "success" | "warning" | "critical" | "info" | "ai";
  text: string;
  system: string;
  time: string;
}

export const INITIAL_EVENTS: ActivityEvent[] = [
  { id: "1", type: "success", text: "47 RDV appointments confirmed — daily target exceeded", system: "RDV Proactive", time: "22:14" },
  { id: "2", type: "info", text: "XY Enrichment completed 184 business verifications in batch #847", system: "XY Enrichment", time: "22:12" },
  { id: "3", type: "critical", text: "WhatsApp qualification rate dropped to 34% — threshold breach", system: "WhatsApp Lead", time: "22:09" },
  { id: "4", type: "warning", text: "FMC Form #1204 pending validation — Operations action required", system: "FMC Form System", time: "22:06" },
  { id: "5", type: "ai", text: "Taxonomy: 23 new subcategories auto-generated for sector Services", system: "AI Intelligence", time: "22:03" },
  { id: "6", type: "success", text: "BI-Edicom LES500 form batch complete — 387 total records", system: "BI-Edicom", time: "21:58" },
  { id: "7", type: "ai", text: "Cross-system correlation: XY → RDV conversion signal detected (r=0.78)", system: "AI Intelligence", time: "21:54" },
  { id: "8", type: "warning", text: "Map API rate limit warning: 78% of daily quota consumed", system: "XY Enrichment", time: "21:49" },
  { id: "9", type: "info", text: "Fabricant model training dataset at 62% — retraining scheduled Jun 15", system: "Fabricant", time: "21:44" },
  { id: "10", type: "success", text: "RDV Proactive Q2 projection updated: +18% above target", system: "AI Intelligence", time: "21:38" },
  { id: "11", type: "info", text: "43 new leads entered WhatsApp qualification pipeline", system: "WhatsApp Lead", time: "21:32" },
  { id: "12", type: "warning", text: "Taxonomy B2B sector at 58% — below 65% routing threshold", system: "Taxonomy System", time: "21:28" },
];

export const LIVE_EVENTS: Omit<ActivityEvent, "id" | "time">[] = [
  { type: "success", text: "New RDV appointment confirmed — callback scheduled", system: "RDV Proactive" },
  { type: "info", text: "XY Enrichment: 12 new businesses verified from map data", system: "XY Enrichment" },
  { type: "warning", text: "Taxonomy classification confidence dropped below threshold", system: "Taxonomy System" },
  { type: "critical", text: "3 WhatsApp leads failed AI qualification — manual review queue", system: "WhatsApp Lead" },
  { type: "ai", text: "AI model updated cross-system correlation matrix", system: "AI Intelligence" },
  { type: "info", text: "BI-Edicom: Form submission received — sector Commerce", system: "BI-Edicom" },
  { type: "success", text: "Fabricant detection verified 28 manufacturers in Casablanca zone", system: "Fabricant" },
  { type: "ai", text: "Opportunity detected: 12 dormant leads match new XY profiles", system: "AI Intelligence" },
];

export const STATUS_COLORS: Record<SystemStatus, string> = {
  live: "#3ECF8E",
  building: "#F5A623",
  critical: "#FF6B6B",
  warning: "#F5A623",
  paused: "#667095",
};

export const STATUS_LABELS: Record<SystemStatus, string> = {
  live: "Live",
  building: "Building",
  critical: "Critical",
  warning: "Warning",
  paused: "Paused",
};

export const HEALTH_COLORS: Record<HealthGrade, string> = {
  "A+": "#3ECF8E",
  A: "#3ECF8E",
  "B+": "#00D4AA",
  B: "#F5A623",
  "B-": "#F5A623",
  "C+": "#FF6B6B",
  C: "#FF6B6B",
  D: "#FF4567",
};
