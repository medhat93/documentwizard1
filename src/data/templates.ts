export interface Template {
  id: string;
  name: string;
  description: string;
  category: string;
  gradient: string;
  source?: "user" | "library";
  subtitle?: string;
}

export const libraryTemplates: Template[] = [
  { id: "lib-1", name: "Sales Proposal", description: "Professional sales proposal with pricing tables and deliverables section.", category: "Proposals", gradient: "from-blue-500 to-blue-600", source: "library" },
  { id: "lib-2", name: "NDA Agreement", description: "Standard non-disclosure agreement for protecting confidential information.", category: "NDAs", gradient: "from-emerald-500 to-emerald-600", source: "library" },
  { id: "lib-3", name: "Service Contract", description: "Detailed service contract with terms, conditions, and SLA definitions.", category: "Contracts", gradient: "from-violet-500 to-violet-600", source: "library" },
  { id: "lib-4", name: "Invoice", description: "Clean invoice template with line items, taxes, and payment terms.", category: "Invoices", gradient: "from-amber-500 to-amber-600", source: "library" },
  { id: "lib-5", name: "Employment Offer", description: "Job offer letter with compensation details and start date.", category: "HR Documents", gradient: "from-rose-500 to-rose-600", source: "library" },
  { id: "lib-6", name: "Project Scope", description: "Project scope document outlining objectives, timeline, and resources.", category: "Proposals", gradient: "from-cyan-500 to-cyan-600", source: "library" },
  { id: "lib-7", name: "Vendor Agreement", description: "Vendor partnership agreement with payment schedules and obligations.", category: "Agreements", gradient: "from-indigo-500 to-indigo-600", source: "library" },
  { id: "lib-8", name: "Mutual NDA", description: "Bilateral non-disclosure agreement for two-party confidentiality.", category: "NDAs", gradient: "from-teal-500 to-teal-600", source: "library" },
  { id: "lib-9", name: "Consulting Agreement", description: "Consulting services agreement with hourly rates and project milestones.", category: "Contracts", gradient: "from-pink-500 to-pink-600", source: "library" },
  { id: "lib-10", name: "Real Estate Lease", description: "Residential or commercial property lease agreement with standard clauses.", category: "Real Estate", gradient: "from-orange-500 to-orange-600", source: "library" },
  { id: "lib-11", name: "HIPAA Business Associate", description: "Business associate agreement for HIPAA-covered healthcare entities.", category: "Healthcare", gradient: "from-sky-500 to-sky-600", source: "library" },
  { id: "lib-12", name: "Insurance Claim Form", description: "Standard insurance claim submission form with supporting fields.", category: "Insurance", gradient: "from-lime-500 to-lime-600", source: "library" },
  { id: "lib-13", name: "Purchase Order", description: "Procurement purchase order with line items, delivery terms, and approvals.", category: "Procurement", gradient: "from-yellow-500 to-yellow-600", source: "library" },
  { id: "lib-14", name: "Marketing Brief", description: "Campaign brief covering objectives, audience, messaging, and timelines.", category: "Marketing", gradient: "from-fuchsia-500 to-fuchsia-600", source: "library" },
];

export const userTemplates: Template[] = [
  { id: "user-1", name: "My Sales Proposal", description: "Custom sales proposal tailored for enterprise clients.", category: "Proposals", gradient: "", source: "user", subtitle: "Created by you" },
  { id: "user-2", name: "Standard NDA v2", description: "Team-approved NDA with updated confidentiality clauses.", category: "NDAs", gradient: "", source: "user", subtitle: "Team template" },
  { id: "user-3", name: "Client Service Agreement", description: "Service agreement for long-term client engagements.", category: "Contracts", gradient: "", source: "user", subtitle: "Created by you" },
  { id: "user-4", name: "Monthly Invoice", description: "Recurring invoice template for monthly billing cycles.", category: "Invoices", gradient: "", source: "user", subtitle: "Created by you" },
  { id: "user-5", name: "Consulting SOW", description: "Statement of work for consulting engagements and deliverables.", category: "Proposals", gradient: "", source: "user", subtitle: "Team template" },
  { id: "user-6", name: "Vendor Agreement", description: "Vendor onboarding agreement with customized payment terms.", category: "Contracts", gradient: "", source: "user", subtitle: "Created by you" },
];

// Combined for recent templates display
export const templates: Template[] = [...libraryTemplates, ...userTemplates];

export const libraryCategories = ["All", "Contracts", "Proposals", "Agreements", "NDAs", "Invoices", "HR Documents", "Real Estate", "Healthcare", "Insurance", "Procurement", "Marketing", "Sales", "Operations"];

export const myTemplateCategories = ["All", "Contracts", "Proposals", "Agreements", "NDAs", "Invoices"];

// Keep for backward compat
export const categories = myTemplateCategories;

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
  "Real Estate Lease": "Real Estate",
  "HIPAA Business Associate": "Healthcare",
  "Insurance Claim Form": "Insurance",
  "Purchase Order": "Procurement",
  "Marketing Brief": "Marketing",
};
