import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const DATA_DIR = path.resolve(__dirname, '../data');
const DB_FILE = path.join(DATA_DIR, 'database.json');

const INITIAL_DATABASE = {
  users: [
    {
      uid: 'admin-001',
      email: 'admin@rais.org',
      passwordHash: '$2b$10$pAwn4NLBYmXzRy.NzkBp3ulO.RwIzQk7ioaEQiPsMuvAvv1cIen4u', // password123
      role: 'admin',
      displayName: 'System Administrator',
      createdAt: '2026-01-01T00:00:00.000Z'
    }
  ],
  refugee_profiles: [],
  ngo_profiles: [],
  services: [],
  requests: [],
  notifications: []
};

class UniversalDatabase {
  constructor() {
    this.data = null;
    this.init();
  }

  init() {
    try {
      if (!fs.existsSync(DATA_DIR)) {
        fs.mkdirSync(DATA_DIR, { recursive: true });
      }

      if (fs.existsSync(DB_FILE)) {
        const fileContent = fs.readFileSync(DB_FILE, 'utf-8');
        this.data = JSON.parse(fileContent);
        if (!this.data.users) this.data.users = [...INITIAL_DATABASE.users];
        if (!this.data.refugee_profiles) this.data.refugee_profiles = [];
        if (!this.data.ngo_profiles) this.data.ngo_profiles = [];
        if (!this.data.services) this.data.services = [];
        if (!this.data.requests) this.data.requests = [];
        if (!this.data.notifications) this.data.notifications = [];
      } else {
        this.data = { ...INITIAL_DATABASE };
        this.persist();
      }
      console.log('[RAIS Cloud DB] Universal Database loaded. Store:', DB_FILE);
    } catch (err) {
      console.error('[RAIS Cloud DB] Error initializing file, using fallback:', err);
      this.data = { ...INITIAL_DATABASE };
    }
  }

  persist() {
    try {
      fs.writeFileSync(DB_FILE, JSON.stringify(this.data, null, 2), 'utf-8');
    } catch (err) {
      console.error('[RAIS Cloud DB] Error persisting data to disk:', err);
    }
  }

  // --- Users & Auth ---
  getUsers() {
    return this.data.users || [];
  }

  findUserByEmail(email) {
    if (!email) return null;
    const cleanEmail = email.trim().toLowerCase();
    return this.getUsers().find(u => u.email.toLowerCase() === cleanEmail) || null;
  }

  findUserById(uid) {
    return this.getUsers().find(u => u.uid === uid) || null;
  }

  createUser(user) {
    this.data.users.push(user);
    this.persist();
    return user;
  }

  updateUser(uid, updates) {
    const idx = this.data.users.findIndex(u => u.uid === uid);
    if (idx !== -1) {
      this.data.users[idx] = { ...this.data.users[idx], ...updates, updatedAt: new Date().toISOString() };
      this.persist();
      return this.data.users[idx];
    }
    return null;
  }

  // --- Refugee Profiles ---
  getRefugees() {
    return this.data.refugee_profiles || [];
  }

  getRefugeeById(uid) {
    return this.getRefugees().find(r => r.uid === uid) || null;
  }

  saveRefugee(refugee) {
    const idx = this.data.refugee_profiles.findIndex(r => r.uid === refugee.uid);
    if (idx !== -1) {
      this.data.refugee_profiles[idx] = { ...this.data.refugee_profiles[idx], ...refugee, updatedAt: new Date().toISOString() };
    } else {
      this.data.refugee_profiles.unshift({ ...refugee, createdAt: new Date().toISOString() });
    }
    this.persist();
    return this.getRefugeeById(refugee.uid);
  }

  verifyRefugee(uid, status, notes = '', adminName = 'System Administrator') {
    const idx = this.data.refugee_profiles.findIndex(r => r.uid === uid);
    if (idx !== -1) {
      this.data.refugee_profiles[idx] = {
        ...this.data.refugee_profiles[idx],
        verificationStatus: status,
        verificationNotes: notes,
        verifiedAt: new Date().toISOString(),
        verifiedBy: adminName
      };
      this.persist();
      return this.data.refugee_profiles[idx];
    }
    return null;
  }

  // --- NGO Profiles ---
  getNgos() {
    return this.data.ngo_profiles || [];
  }

  getNgoById(uid) {
    return this.getNgos().find(n => n.uid === uid) || null;
  }

  saveNgo(ngo) {
    const idx = this.data.ngo_profiles.findIndex(n => n.uid === ngo.uid);
    if (idx !== -1) {
      this.data.ngo_profiles[idx] = { ...this.data.ngo_profiles[idx], ...ngo, updatedAt: new Date().toISOString() };
    } else {
      this.data.ngo_profiles.unshift({ ...ngo, createdAt: new Date().toISOString() });
    }
    this.persist();
    return this.getNgoById(ngo.uid);
  }

  verifyNgo(uid, isVerified = true) {
    const idx = this.data.ngo_profiles.findIndex(n => n.uid === uid);
    if (idx !== -1) {
      this.data.ngo_profiles[idx].isVerified = isVerified;
      this.data.ngo_profiles[idx].verifiedAt = new Date().toISOString();
      this.persist();
      return this.data.ngo_profiles[idx];
    }
    return null;
  }

  // --- Services ---
  getServices() {
    return this.data.services || [];
  }

  getServiceById(id) {
    return this.getServices().find(s => s.id === id) || null;
  }

  createService(service) {
    const newService = {
      id: service.id || `srv-${Date.now().toString().slice(-6)}`,
      status: service.status || 'active',
      createdAt: new Date().toISOString(),
      ...service
    };
    this.data.services.unshift(newService);
    this.persist();
    return newService;
  }

  updateService(id, updates) {
    const idx = this.data.services.findIndex(s => s.id === id);
    if (idx !== -1) {
      this.data.services[idx] = { ...this.data.services[idx], ...updates, updatedAt: new Date().toISOString() };
      this.persist();
      return this.data.services[idx];
    }
    return null;
  }

  deleteService(id) {
    const idx = this.data.services.findIndex(s => s.id === id);
    if (idx !== -1) {
      const removed = this.data.services.splice(idx, 1)[0];
      this.persist();
      return removed;
    }
    return null;
  }

  // --- Requests ---
  getRequests() {
    return this.data.requests || [];
  }

  getRequestById(id) {
    return this.getRequests().find(r => r.id === id) || null;
  }

  createRequest(request) {
    const newReq = {
      id: request.id || `req-${Date.now().toString().slice(-5)}`,
      status: request.status || 'pending',
      voucherCode: request.voucherCode || `RAIS-${Math.random().toString(36).substring(2, 7).toUpperCase()}-${Date.now().toString().slice(-4)}`,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
      history: [
        {
          status: request.status || 'pending',
          timestamp: new Date().toISOString(),
          note: 'Assistance ticket registered in system'
        }
      ],
      ...request
    };
    this.data.requests.unshift(newReq);
    this.persist();
    return newReq;
  }

  updateRequestStatus(id, newStatus, { ngoId, ngoName, notes } = {}) {
    const idx = this.data.requests.findIndex(r => r.id === id);
    if (idx !== -1) {
      const current = this.data.requests[idx];
      const historyItem = {
        status: newStatus,
        timestamp: new Date().toISOString(),
        note: notes || `Status updated to ${newStatus}`
      };

      const updated = {
        ...current,
        status: newStatus,
        updatedAt: new Date().toISOString(),
        history: [...(current.history || []), historyItem]
      };

      if (ngoId) updated.assignedNgoId = ngoId;
      if (ngoName) updated.assignedNgoName = ngoName;
      if (notes) updated.fulfillmentNotes = notes;

      this.data.requests[idx] = updated;
      this.persist();
      return updated;
    }
    return null;
  }

  // --- Notifications ---
  getNotifications() {
    return this.data.notifications || [];
  }

  createNotification(notif) {
    const item = {
      id: `notif-${Date.now().toString().slice(-5)}`,
      timestamp: new Date().toISOString(),
      read: false,
      ...notif
    };
    this.data.notifications.unshift(item);
    if (this.data.notifications.length > 50) this.data.notifications.pop();
    this.persist();
    return item;
  }

  // --- Statistics & SDG 10 Engine ---
  getStats() {
    const refugees = this.getRefugees();
    const ngos = this.getNgos();
    const services = this.getServices();
    const requests = this.getRequests();

    const totalRefugees = refugees.length;
    const verifiedRefugees = refugees.filter(r => r.verificationStatus === 'verified').length;
    const pendingRefugees = refugees.filter(r => r.verificationStatus === 'pending').length;
    const rejectedRefugees = refugees.filter(r => r.verificationStatus === 'rejected').length;

    const totalNgos = ngos.length;
    const activeServices = services.filter(s => s.status === 'active').length;

    const totalRequests = requests.length;
    const pendingRequests = requests.filter(r => r.status === 'pending').length;
    const acceptedRequests = requests.filter(r => r.status === 'accepted').length;
    const inProgressRequests = requests.filter(r => r.status === 'in_progress').length;
    const completedRequests = requests.filter(r => r.status === 'completed').length;

    const requestsByCategory = {
      food: requests.filter(r => r.category === 'food').length,
      shelter: requests.filter(r => r.category === 'shelter').length,
      healthcare: requests.filter(r => r.category === 'healthcare').length,
      education: requests.filter(r => r.category === 'education').length,
      emergency: requests.filter(r => r.category === 'emergency').length
    };

    const totalFamilyBeneficiaries = refugees.reduce((acc, r) => acc + (Number(r.familySize) || 1), 0);
    const fulfillmentRatePercentage = totalRequests > 0 ? Math.round((completedRequests / totalRequests) * 100) : 0;
    const verificationEfficiencyPercentage = totalRefugees > 0 ? Math.round((verifiedRefugees / totalRefugees) * 100) : 0;

    return {
      totalRefugees,
      verifiedRefugees,
      pendingRefugees,
      rejectedRefugees,
      totalNgos,
      activeServices,
      totalRequests,
      pendingRequests,
      acceptedRequests,
      inProgressRequests,
      completedRequests,
      requestsByCategory,
      sdgImpact: {
        totalFamilyBeneficiaries,
        fulfillmentRatePercentage,
        verificationEfficiencyPercentage,
        sdgTarget10_2: 'Achieved: Socio-economic inclusion through verified aid distribution',
        sdgTarget10_7: 'Achieved: Orderly, safe, and responsible displacement management'
      }
    };
  }
}

export const db = new UniversalDatabase();
