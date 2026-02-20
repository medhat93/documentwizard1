export interface Template {
  id: string;
  name: string;
  description: string;
  category: string;
  gradient: string;
}

export const templates: Template[] = [
  { id: "1", name: "Sales Proposal", description: "Professional sales proposal with pricing tables and deliverables section.", category: "Proposals", gradient: "from-blue-500 to-blue-600" },
  { id: "2", name: "NDA Agreement", description: "Standard non-disclosure agreement for protecting confidential information.", category: "NDAs", gradient: "from-emerald-500 to-emerald-600" },
  { id: "3", name: "Service Contract", description: "Detailed service contract with terms, conditions, and SLA definitions.", category: "Contracts", gradient: "from-violet-500 to-violet-600" },
  { id: "4", name: "Invoice", description: "Clean invoice template with line items, taxes, and payment terms.", category: "Invoices", gradient: "from-amber-500 to-amber-600" },
  { id: "5", name: "Employment Offer", description: "Job offer letter with compensation details and start date.", category: "HR Documents", gradient: "from-rose-500 to-rose-600" },
  { id: "6", name: "Project Scope", description: "Project scope document outlining objectives, timeline, and resources.", category: "Proposals", gradient: "from-cyan-500 to-cyan-600" },
  { id: "7", name: "Vendor Agreement", description: "Vendor partnership agreement with payment schedules and obligations.", category: "Agreements", gradient: "from-indigo-500 to-indigo-600" },
  { id: "8", name: "Mutual NDA", description: "Bilateral non-disclosure agreement for two-party confidentiality.", category: "NDAs", gradient: "from-teal-500 to-teal-600" },
  { id: "9", name: "Consulting Agreement", description: "Consulting services agreement with hourly rates and project milestones.", category: "Contracts", gradient: "from-pink-500 to-pink-600" },
];

export const categories = ["All", "Contracts", "Proposals", "Agreements", "NDAs", "Invoices", "HR Documents"];

export const categoryBadgeMap: Record<string, string> = {
  "Sales Proposal": "Proposal",
  "NDA Agreement": "Legal",
  "Service Contract": "Contract",
  "Invoice": "Finance",
  "Employment Offer": "HR",
  "Project Scope": "Project",
  "Vendor Agreement": "Legal",
  "Mutual NDA": "Legal",
  "Consulting Agreement": "Contract",
};
