export type ServiceId =
  | "websites"
  | "web-apps"
  | "saas"
  | "booking"
  | "ai-assistants"
  | "automation"
  | "crm-erp"
  | "support";

export type Service = {
  id: ServiceId;
  title: string;
  description: string;
  deliverables: string[];
};

export const services: Service[] = [
  {
    id: "websites",
    title: "Business websites",
    description: "Modern, mobile-first websites and landing pages built to make your business easier to discover and contact.",
    deliverables: ["Responsive design", "Contact & enquiry forms", "Performance-focused builds"],
  },
  {
    id: "web-apps",
    title: "Web apps & client portals",
    description: "Custom dashboards, internal tools, and secure client experiences that fit the way your team works.",
    deliverables: ["Custom dashboards", "Authentication & roles", "Project management features"],
  },
  {
    id: "saas",
    title: "SaaS products",
    description: "Turn a product idea into a first version people can sign up for, then improve it from real use.",
    deliverables: ["First-version planning", "Accounts & subscriptions", "Admin tools"],
  },
  {
    id: "booking",
    title: "Booking & scheduling",
    description: "Appointment and scheduling systems that handle availability, time zones, and reminders in one place.",
    deliverables: ["Calendars & availability", "Time-zone handling", "Booking workflows"],
  },
  {
    id: "ai-assistants",
    title: "AI agents & chatbots",
    description: "Assistants that answer questions from your own documents or handle a defined task, with a person in control.",
    deliverables: ["Answers from your documents (RAG)", "Task-focused agents", "Human approval steps"],
  },
  {
    id: "automation",
    title: "Automation & integrations",
    description: "Connect the tools you already use and remove repeated copying between them.",
    deliverables: ["Third-party & API integrations", "Workflow automation", "MCP integrations"],
  },
  {
    id: "crm-erp",
    title: "CRM & ERP systems",
    description: "Customer, order, and stock systems shaped around your process, or improvements to the one you have.",
    deliverables: ["Process & data review", "Custom modules", "Data migration"],
  },
  {
    id: "support",
    title: "Improvements & support",
    description: "Need an existing or ageing system polished, fixed, or modernized? Get focused help without a full rebuild.",
    deliverables: ["UI improvements", "Bug fixes & new features", "Legacy modernization"],
  },
];

export function findService(id: unknown): Service | undefined {
  return services.find((service) => service.id === id);
}
