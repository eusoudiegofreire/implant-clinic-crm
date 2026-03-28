export interface Lead {
  id: string;
  name: string;
  email: string;
  phone: string;
  treatment: string;
  hasImplants: string;
  status: 'new' | 'contacted' | 'scheduled' | 'closed';
  createdAt: string;
}

// Replace this with the actual n8n webhook URL
const N8N_WEBHOOK_URL = 'https://n8n.your-domain.com/webhook/new-lead';

export const leadService = {
  saveLead: async (leadData: Omit<Lead, 'id' | 'status' | 'createdAt'>) => {
    const newLead: Lead = {
      ...leadData,
      id: crypto.randomUUID(),
      status: 'new',
      createdAt: new Date().toISOString(),
    };

    // 1. Save locally for the CRM
    const existingLeads = JSON.parse(localStorage.getItem('clinicLeads') || '[]');
    localStorage.setItem('clinicLeads', JSON.stringify([newLead, ...existingLeads]));

    // 2. Trigger n8n Webhook for WhatsApp Message (Don't block UI if it fails)
    try {
      // Note: CORS issues might occur depending on n8n config,
      // Ensure n8n webhook node is configured to respond to OPTIONS/CORS.
      await fetch(N8N_WEBHOOK_URL, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(newLead),
      });
      console.log("Webhook triggered successfully.", newLead);
    } catch (error) {
      console.error("Failed to trigger webhook:", error);
    }

    return newLead;
  },

  getLeads: (): Lead[] => {
    return JSON.parse(localStorage.getItem('clinicLeads') || '[]');
  },

  updateLeadStatus: (id: string, newStatus: Lead['status']) => {
    const leads = leadService.getLeads();
    const updated = leads.map((l) => l.id === id ? { ...l, status: newStatus } : l);
    localStorage.setItem('clinicLeads', JSON.stringify(updated));
    return updated;
  }
};
