import { firestoreService } from './firestoreService';

const API_BASE_URL = import.meta.env.VITE_API_URL || '/api';

class ApiClient {
  constructor() {
    this.token = localStorage.getItem('rais_jwt_token') || null;
  }

  setToken(token) {
    this.token = token;
    if (token) {
      localStorage.setItem('rais_jwt_token', token);
    } else {
      localStorage.removeItem('rais_jwt_token');
    }
  }

  getHeaders() {
    const headers = {
      'Content-Type': 'application/json'
    };
    if (this.token) {
      headers['Authorization'] = `Bearer ${this.token}`;
    }
    return headers;
  }

  async request(endpoint, options = {}) {
    const url = `${API_BASE_URL}${endpoint}`;
    const config = {
      headers: this.getHeaders(),
      ...options
    };

    if (config.body && typeof config.body === 'object') {
      config.body = JSON.stringify(config.body);
    }

    try {
      const response = await fetch(url, config);
      const data = await response.json().catch(() => ({}));

      if (!response.ok) {
        throw new Error(data.error || `HTTP error ${response.status}`);
      }
      return data;
    } catch (err) {
      throw err;
    }
  }

  // --- Health & Cloud Status ---
  async checkHealth() {
    try {
      const res = await this.request('/health');
      return { online: true, ...res };
    } catch (err) {
      return { online: false, error: err.message };
    }
  }

  // --- Auth ---
  async login(email, password) {
    try {
      const res = await this.request('/auth/login', {
        method: 'POST',
        body: { email, password }
      });
      if (res.token) this.setToken(res.token);
      return res;
    } catch (err) {
      console.warn('[API Client] Backend login failed, trying local fallback:', err.message);
      return { fallback: true, error: err.message };
    }
  }

  async register(email, password, role, profileData = {}) {
    try {
      const res = await this.request('/auth/register', {
        method: 'POST',
        body: { email, password, role, ...profileData }
      });
      if (res.token) this.setToken(res.token);
      return res;
    } catch (err) {
      console.warn('[API Client] Backend register failed, trying local fallback:', err.message);
      return { fallback: true, error: err.message };
    }
  }

  async getMe() {
    try {
      return await this.request('/auth/me');
    } catch (err) {
      return null;
    }
  }

  logout() {
    this.setToken(null);
  }

  // --- Refugees ---
  async getRefugees() {
    try {
      const res = await this.request('/refugees');
      return res.refugees || [];
    } catch (err) {
      return firestoreService.getRefugeeProfiles();
    }
  }

  async getRefugee(id) {
    try {
      const res = await this.request(`/refugees/${id}`);
      return res.refugee;
    } catch (err) {
      return firestoreService.getRefugeeProfile(id);
    }
  }

  async updateRefugee(id, data) {
    try {
      const res = await this.request(`/refugees/${id}`, {
        method: 'PUT',
        body: data
      });
      return res.refugee;
    } catch (err) {
      return firestoreService.updateRefugeeProfile(id, data);
    }
  }

  async verifyRefugee(id, status, notes = '', adminName = '') {
    try {
      const res = await this.request(`/refugees/${id}/verify`, {
        method: 'PUT',
        body: { status, notes, adminName }
      });
      return res.refugee;
    } catch (err) {
      return firestoreService.verifyRefugee(id, status, notes, adminName);
    }
  }

  // --- NGOs ---
  async getNgos() {
    try {
      const res = await this.request('/ngos');
      return res.ngos || [];
    } catch (err) {
      return firestoreService.getNgoProfiles();
    }
  }

  async getNgo(id) {
    try {
      const res = await this.request(`/ngos/${id}`);
      return res.ngo;
    } catch (err) {
      return firestoreService.getNgoProfile(id);
    }
  }

  async updateNgo(id, data) {
    try {
      const res = await this.request(`/ngos/${id}`, {
        method: 'PUT',
        body: data
      });
      return res.ngo;
    } catch (err) {
      return firestoreService.updateNgoProfile(id, data);
    }
  }

  // --- Services ---
  async getServices(params = {}) {
    try {
      const query = new URLSearchParams(params).toString();
      const res = await this.request(`/services${query ? '?' + query : ''}`);
      return res.services || [];
    } catch (err) {
      return firestoreService.getServices();
    }
  }

  async createService(serviceData) {
    try {
      const res = await this.request('/services', {
        method: 'POST',
        body: serviceData
      });
      return res.service;
    } catch (err) {
      return firestoreService.addService(serviceData);
    }
  }

  async updateService(id, updateData) {
    try {
      const res = await this.request(`/services/${id}`, {
        method: 'PUT',
        body: updateData
      });
      return res.service;
    } catch (err) {
      return firestoreService.updateService(id, updateData);
    }
  }

  async deleteService(id) {
    try {
      return await this.request(`/services/${id}`, { method: 'DELETE' });
    } catch (err) {
      return null;
    }
  }

  // --- Requests ---
  async getRequests(params = {}) {
    try {
      const query = new URLSearchParams(params).toString();
      const res = await this.request(`/requests${query ? '?' + query : ''}`);
      return res.requests || [];
    } catch (err) {
      return firestoreService.getRequests();
    }
  }

  async createRequest(requestData) {
    try {
      const res = await this.request('/requests', {
        method: 'POST',
        body: requestData
      });
      return res.request;
    } catch (err) {
      return firestoreService.createRequest(requestData);
    }
  }

  async updateRequestStatus(id, status, details = {}) {
    try {
      const res = await this.request(`/requests/${id}/status`, {
        method: 'PUT',
        body: { status, ...details }
      });
      return res.request;
    } catch (err) {
      return firestoreService.updateRequestStatus(id, status, details);
    }
  }

  // --- Stats ---
  async getStats() {
    try {
      const res = await this.request('/stats');
      return res.stats;
    } catch (err) {
      return null;
    }
  }
}

export const api = new ApiClient();
