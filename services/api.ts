
/**
 * DANA.TRAILS - API Service
 * Now communicates with the actual Node.js backend with local storage fallback.
 */

export enum LeadStatus {
  NEW = 'new',
  CONTACTED = 'contacted',
  CONVERTED = 'converted',
  CLOSED = 'closed'
}

export interface Lead {
  id: string;
  name: string;
  phone: string;
  email: string;
  message?: string;
  source: string;
  productInterest: string;
  status: LeadStatus;
  createdAt: string;
  updatedAt: string;
}

export interface Product {
  id: string;
  name: string;
  model: 'mark1' | 'mark2';
  positions: 1 | 2 | 3;
  color: 'white' | 'black' | 'gray';
  price: number;
  features: string[];
  imageUrl: string;
  inStock: boolean;
}

const API_BASE_URL = '/api';

class ApiService {
  private static readonly STORAGE_KEY = 'dana_trails_leads_offline';

  private getOfflineLeads(): Lead[] {
    const data = localStorage.getItem(ApiService.STORAGE_KEY);
    return data ? JSON.parse(data) : [];
  }

  private saveOfflineLead(lead: Lead) {
    const leads = this.getOfflineLeads();
    leads.push(lead);
    localStorage.setItem(ApiService.STORAGE_KEY, JSON.stringify(leads));
  }

  // --- Products ---
  async getProducts(): Promise<Product[]> {
    try {
      const response = await fetch(`${API_BASE_URL}/products`);
      if (!response.ok) throw new Error('Backend error');
      return await response.json();
    } catch (err) {
      // Return static data if server is down
      return [
        {
          id: "p1",
          name: "סיור מעיינות בוטיק",
          model: "mark1",
          positions: 1,
          color: "white",
          price: 850,
          features: ["מדריכה צמודה", "ארוחת שטח", "מים חיים"],
          imageUrl: "https://images.unsplash.com/photo-1548685913-fe6574346a1e?auto=format&fit=crop&w=600&q=80",
          inStock: true
        },
        {
          id: "p2",
          name: "סדנת ניווט יחידה",
          model: "mark2",
          positions: 3,
          color: "black",
          price: 1200,
          features: ["כושר מנהיגות", "עבודה עם מפה", "אתגר פיזי"],
          imageUrl: "https://images.unsplash.com/photo-1551632811-561732d1e306?auto=format&fit=crop&w=600&q=80",
          inStock: true
        },
        {
          id: "p3",
          name: "טרק מדבר יהודה",
          model: "mark1",
          positions: 2,
          color: "gray",
          price: 1500,
          features: ["לינת כוכבים", "בישול שטח", "שקט מדברי"],
          imageUrl: "https://images.unsplash.com/photo-1516422317951-dc081f211831?auto=format&fit=crop&w=800&q=80",
          inStock: false
        }
      ];
    }
  }

  async getProductById(id: string): Promise<Product | null> {
    const products = await this.getProducts();
    return products.find(p => p.id === id) || null;
  }

  // --- Leads ---
  async createLead(data: Partial<Lead>): Promise<Lead> {
    const mockLead: Lead = {
      id: Math.random().toString(36).substr(2, 9),
      name: data.name || '',
      phone: data.phone || '',
      email: data.email || '',
      message: data.message || '',
      source: data.source || 'website',
      productInterest: data.productInterest || 'General',
      status: LeadStatus.NEW,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString()
    };

    try {
      const response = await fetch(`${API_BASE_URL}/leads`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data)
      });
      if (!response.ok) throw new Error();
      return await response.json();
    } catch (err) {
      // Fallback to local storage if backend is unreachable
      this.saveOfflineLead(mockLead);
      return mockLead;
    }
  }

  async getLeads(filters?: { status?: LeadStatus }): Promise<Lead[]> {
    try {
      const url = filters?.status ? `${API_BASE_URL}/leads?status=${filters.status}` : `${API_BASE_URL}/leads`;
      const response = await fetch(url);
      if (!response.ok) throw new Error();
      return await response.json();
    } catch (err) {
      const offline = this.getOfflineLeads();
      if (filters?.status) return offline.filter(l => l.status === filters.status);
      return offline;
    }
  }

  async updateLeadStatus(id: string, status: LeadStatus): Promise<Lead> {
    try {
      const response = await fetch(`${API_BASE_URL}/leads/${id}`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ status })
      });
      if (!response.ok) throw new Error();
      return await response.json();
    } catch (err) {
      const leads = this.getOfflineLeads();
      const idx = leads.findIndex(l => l.id === id);
      if (idx !== -1) {
        leads[idx].status = status;
        leads[idx].updatedAt = new Date().toISOString();
        localStorage.setItem(ApiService.STORAGE_KEY, JSON.stringify(leads));
        return leads[idx];
      }
      throw new Error('Lead not found offline');
    }
  }
}

export const api = new ApiService();
