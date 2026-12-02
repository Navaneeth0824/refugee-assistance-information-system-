import { 
  collection, 
  doc, 
  getDocs, 
  getDoc, 
  setDoc, 
  addDoc, 
  updateDoc, 
  query, 
  where, 
  orderBy, 
  serverTimestamp 
} from 'firebase/firestore';
import { db, isFirebaseConfigured } from './firebase';
import { 
  INITIAL_USERS, 
  INITIAL_REFUGEE_PROFILES, 
  INITIAL_NGO_PROFILES, 
  INITIAL_SERVICES, 
  INITIAL_REQUESTS 
} from './demoData';
import { VERIFICATION_STATUS, REQUEST_STATUS } from '../utils/constants';

// Local storage keys for persistent storage
const STORAGE_KEYS = {
  USERS: 'rais_app_v5_users',
  REFUGEES: 'rais_app_v5_refugees',
  NGOS: 'rais_app_v5_ngos',
  SERVICES: 'rais_app_v5_services',
  REQUESTS: 'rais_app_v5_requests'
};

// Initialize Local Store if empty
const getLocalData = (key, fallback) => {
  try {
    const item = localStorage.getItem(key);
    if (!item) {
      localStorage.setItem(key, JSON.stringify(fallback));
      return fallback;
    }
    return JSON.parse(item);
  } catch (e) {
    return fallback;
  }
};

const setLocalData = (key, data) => {
  try {
    localStorage.setItem(key, JSON.stringify(data));
  } catch (e) {
    console.error('LocalStorage write error:', e);
  }
};

export const firestoreService = {
  // ----------------------------------------------------
  // REFUGEE PROFILES
  // ----------------------------------------------------
  async getRefugeeProfiles() {
    if (isFirebaseConfigured && db) {
      try {
        const snap = await getDocs(collection(db, 'refugee_profiles'));
        return snap.docs.map(d => ({ uid: d.id, ...d.data() }));
      } catch (err) {
        console.warn('Firestore fetch failed, using local store:', err);
      }
    }
    return getLocalData(STORAGE_KEYS.REFUGEES, INITIAL_REFUGEE_PROFILES);
  },

  async getRefugeeProfile(uid) {
    if (isFirebaseConfigured && db) {
      try {
        const docRef = doc(db, 'refugee_profiles', uid);
        const snap = await getDoc(docRef);
        if (snap.exists()) return { uid: snap.id, ...snap.data() };
      } catch (err) {
        console.warn('Firestore fetch failed:', err);
      }
    }
    const profiles = getLocalData(STORAGE_KEYS.REFUGEES, INITIAL_REFUGEE_PROFILES);
    return profiles.find(p => p.uid === uid) || null;
  },

  async updateRefugeeProfile(uid, profileData) {
    if (isFirebaseConfigured && db) {
      try {
        const docRef = doc(db, 'refugee_profiles', uid);
        await setDoc(docRef, { ...profileData, updatedAt: new Date().toISOString() }, { merge: true });
        return { uid, ...profileData };
      } catch (err) {
        console.warn('Firestore write failed:', err);
      }
    }
    const profiles = getLocalData(STORAGE_KEYS.REFUGEES, INITIAL_REFUGEE_PROFILES);
    const index = profiles.findIndex(p => p.uid === uid);
    let updated;
    if (index >= 0) {
      profiles[index] = { ...profiles[index], ...profileData, updatedAt: new Date().toISOString() };
      updated = profiles[index];
    } else {
      updated = { uid, ...profileData, updatedAt: new Date().toISOString() };
      profiles.push(updated);
    }
    setLocalData(STORAGE_KEYS.REFUGEES, profiles);
    return updated;
  },

  async verifyRefugee(uid, status, notes = '', adminName = 'Admin') {
    const updateData = {
      verificationStatus: status,
      verificationNotes: notes,
      verifiedAt: new Date().toISOString(),
      verifiedBy: adminName
    };
    return this.updateRefugeeProfile(uid, updateData);
  },

  // ----------------------------------------------------
  // NGO PROFILES
  // ----------------------------------------------------
  async getNgoProfiles() {
    if (isFirebaseConfigured && db) {
      try {
        const snap = await getDocs(collection(db, 'ngo_profiles'));
        return snap.docs.map(d => ({ uid: d.id, ...d.data() }));
      } catch (err) {
        console.warn('Firestore fetch failed:', err);
      }
    }
    return getLocalData(STORAGE_KEYS.NGOS, INITIAL_NGO_PROFILES);
  },

  async getNgoProfile(uid) {
    if (isFirebaseConfigured && db) {
      try {
        const docRef = doc(db, 'ngo_profiles', uid);
        const snap = await getDoc(docRef);
        if (snap.exists()) return { uid: snap.id, ...snap.data() };
      } catch (err) {
        console.warn('Firestore fetch failed:', err);
      }
    }
    const ngos = getLocalData(STORAGE_KEYS.NGOS, INITIAL_NGO_PROFILES);
    return ngos.find(n => n.uid === uid) || null;
  },

  async updateNgoProfile(uid, data) {
    if (isFirebaseConfigured && db) {
      try {
        const docRef = doc(db, 'ngo_profiles', uid);
        await setDoc(docRef, { ...data, updatedAt: new Date().toISOString() }, { merge: true });
        return { uid, ...data };
      } catch (err) {
        console.warn('Firestore write failed:', err);
      }
    }
    const ngos = getLocalData(STORAGE_KEYS.NGOS, INITIAL_NGO_PROFILES);
    const index = ngos.findIndex(n => n.uid === uid);
    let updated;
    if (index >= 0) {
      ngos[index] = { ...ngos[index], ...data, updatedAt: new Date().toISOString() };
      updated = ngos[index];
    } else {
      updated = { uid, ...data, updatedAt: new Date().toISOString() };
      ngos.push(updated);
    }
    setLocalData(STORAGE_KEYS.NGOS, ngos);
    return updated;
  },

  // ----------------------------------------------------
  // SERVICES
  // ----------------------------------------------------
  async getServices() {
    if (isFirebaseConfigured && db) {
      try {
        const snap = await getDocs(collection(db, 'services'));
        return snap.docs.map(d => ({ id: d.id, ...d.data() }));
      } catch (err) {
        console.warn('Firestore fetch failed:', err);
      }
    }
    return getLocalData(STORAGE_KEYS.SERVICES, INITIAL_SERVICES);
  },

  async addService(serviceData) {
    const newService = {
      id: `srv-${Date.now().toString().slice(-5)}`,
      status: 'active',
      createdAt: new Date().toISOString(),
      ...serviceData
    };
    if (isFirebaseConfigured && db) {
      try {
        const docRef = await addDoc(collection(db, 'services'), newService);
        return { ...newService, id: docRef.id };
      } catch (err) {
        console.warn('Firestore write failed:', err);
      }
    }
    const services = getLocalData(STORAGE_KEYS.SERVICES, INITIAL_SERVICES);
    services.unshift(newService);
    setLocalData(STORAGE_KEYS.SERVICES, services);
    return newService;
  },

  async updateService(serviceId, updateData) {
    if (isFirebaseConfigured && db) {
      try {
        const docRef = doc(db, 'services', serviceId);
        await updateDoc(docRef, updateData);
      } catch (err) {
        console.warn('Firestore write failed:', err);
      }
    }
    const services = getLocalData(STORAGE_KEYS.SERVICES, INITIAL_SERVICES);
    const index = services.findIndex(s => s.id === serviceId);
    if (index >= 0) {
      services[index] = { ...services[index], ...updateData };
      setLocalData(STORAGE_KEYS.SERVICES, services);
      return services[index];
    }
    return null;
  },

  // ----------------------------------------------------
  // ASSISTANCE REQUESTS
  // ----------------------------------------------------
  async getRequests() {
    if (isFirebaseConfigured && db) {
      try {
        const snap = await getDocs(collection(db, 'assistance_requests'));
        return snap.docs.map(d => ({ id: d.id, ...d.data() }));
      } catch (err) {
        console.warn('Firestore fetch failed:', err);
      }
    }
    return getLocalData(STORAGE_KEYS.REQUESTS, INITIAL_REQUESTS);
  },

  async createRequest(requestData) {
    const newReq = {
      id: `req-${Date.now().toString().slice(-4)}`,
      status: REQUEST_STATUS.PENDING,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
      history: [
        {
          status: REQUEST_STATUS.PENDING,
          timestamp: new Date().toISOString(),
          note: 'Request submitted'
        }
      ],
      ...requestData
    };

    if (isFirebaseConfigured && db) {
      try {
        const docRef = await addDoc(collection(db, 'assistance_requests'), newReq);
        return { ...newReq, id: docRef.id };
      } catch (err) {
        console.warn('Firestore write failed:', err);
      }
    }
    const requests = getLocalData(STORAGE_KEYS.REQUESTS, INITIAL_REQUESTS);
    requests.unshift(newReq);
    setLocalData(STORAGE_KEYS.REQUESTS, requests);
    return newReq;
  },

  async updateRequestStatus(requestId, newStatus, { ngoId, ngoName, notes } = {}) {
    const requests = getLocalData(STORAGE_KEYS.REQUESTS, INITIAL_REQUESTS);
    const index = requests.findIndex(r => r.id === requestId);
    
    if (index >= 0) {
      const current = requests[index];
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

      if (isFirebaseConfigured && db) {
        try {
          const docRef = doc(db, 'assistance_requests', requestId);
          await updateDoc(docRef, updated);
        } catch (err) {
          console.warn('Firestore update failed:', err);
        }
      }

      requests[index] = updated;
      setLocalData(STORAGE_KEYS.REQUESTS, requests);
      return updated;
    }
    return null;
  },

  // ----------------------------------------------------
  // SINGLE NGO RESET & CROSS-DEVICE DATA SYNC HELPERS
  // ----------------------------------------------------
  
  // Replaces all previous organizations and records with ONLY the newly registered NGO
  async replaceWithSingleNgo(ngoProfile) {
    const cleanNgos = [ngoProfile];
    setLocalData(STORAGE_KEYS.NGOS, cleanNgos);
    setLocalData(STORAGE_KEYS.SERVICES, []); // Clear all old services
    setLocalData(STORAGE_KEYS.REQUESTS, []); // Clear all old requests
    return { ngo: ngoProfile, services: [] };
  },

  // Export full system backup as JSON string for file sharing with friends
  exportSystemData() {
    try {
      const data = {
        version: '1.0',
        exportedAt: new Date().toISOString(),
        credentials: JSON.parse(localStorage.getItem('rais_app_auth_credentials') || '[]'),
        ngos: JSON.parse(localStorage.getItem(STORAGE_KEYS.NGOS) || '[]'),
        refugees: JSON.parse(localStorage.getItem(STORAGE_KEYS.REFUGEES) || '[]'),
        services: JSON.parse(localStorage.getItem(STORAGE_KEYS.SERVICES) || '[]'),
        requests: JSON.parse(localStorage.getItem(STORAGE_KEYS.REQUESTS) || '[]')
      };
      return JSON.stringify(data, null, 2);
    } catch (e) {
      console.error('Export error:', e);
      return null;
    }
  },

  // Import JSON backup data shared from another device/friend
  importSystemData(jsonString) {
    try {
      const parsed = typeof jsonString === 'string' ? JSON.parse(jsonString) : jsonString;
      if (!parsed) return false;

      if (parsed.credentials && Array.isArray(parsed.credentials)) {
        localStorage.setItem('rais_app_auth_credentials', JSON.stringify(parsed.credentials));
      }
      if (parsed.ngos && Array.isArray(parsed.ngos)) {
        setLocalData(STORAGE_KEYS.NGOS, parsed.ngos);
      }
      if (parsed.refugees && Array.isArray(parsed.refugees)) {
        setLocalData(STORAGE_KEYS.REFUGEES, parsed.refugees);
      }
      if (parsed.services && Array.isArray(parsed.services)) {
        setLocalData(STORAGE_KEYS.SERVICES, parsed.services);
      }
      if (parsed.requests && Array.isArray(parsed.requests)) {
        setLocalData(STORAGE_KEYS.REQUESTS, parsed.requests);
      }
      return true;
    } catch (e) {
      console.error('Import error:', e);
      return false;
    }
  },

  // Reset demo storage to fresh defaults if needed
  resetDemoData() {
    setLocalData(STORAGE_KEYS.USERS, INITIAL_USERS);
    setLocalData(STORAGE_KEYS.REFUGEES, INITIAL_REFUGEE_PROFILES);
    setLocalData(STORAGE_KEYS.NGOS, INITIAL_NGO_PROFILES);
    setLocalData(STORAGE_KEYS.SERVICES, INITIAL_SERVICES);
    setLocalData(STORAGE_KEYS.REQUESTS, INITIAL_REQUESTS);
  }
};

