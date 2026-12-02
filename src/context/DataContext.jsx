import React, { createContext, useContext, useState, useEffect, useCallback } from 'react';
import { api } from '../services/api';
import { firestoreService } from '../services/firestoreService';
import { VERIFICATION_STATUS, REQUEST_STATUS } from '../utils/constants';

const DataContext = createContext();

export const useData = () => {
  const context = useContext(DataContext);
  if (!context) throw new Error('useData must be used within a DataProvider');
  return context;
};

export const DataProvider = ({ children }) => {
  const [services, setServices] = useState([]);
  const [requests, setRequests] = useState([]);
  const [refugees, setRefugees] = useState([]);
  const [ngos, setNgos] = useState([]);
  const [loading, setLoading] = useState(true);
  const [isCloudLive, setIsCloudLive] = useState(false);

  const loadAllData = useCallback(async () => {
    try {
      setLoading(true);
      const [srvList, reqList, refList, ngoList, health] = await Promise.all([
        api.getServices(),
        api.getRequests(),
        api.getRefugees(),
        api.getNgos(),
        api.checkHealth()
      ]);

      setServices(srvList || []);
      setRequests(reqList || []);
      setRefugees(refList || []);
      setNgos(ngoList || []);
      setIsCloudLive(Boolean(health && health.online));
    } catch (err) {
      console.warn('API sync warning, using local state:', err);
      const [srvList, reqList, refList, ngoList] = await Promise.all([
        firestoreService.getServices(),
        firestoreService.getRequests(),
        firestoreService.getRefugeeProfiles(),
        firestoreService.getNgoProfiles()
      ]);
      setServices(srvList || []);
      setRequests(reqList || []);
      setRefugees(refList || []);
      setNgos(ngoList || []);
      setIsCloudLive(false);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    loadAllData();
  }, [loadAllData]);

  // Actions
  const createService = async (serviceData) => {
    const newService = await api.createService(serviceData);
    setServices(prev => [newService, ...prev]);
    return newService;
  };

  const updateService = async (serviceId, updateData) => {
    const updated = await api.updateService(serviceId, updateData);
    setServices(prev => prev.map(s => (s.id === serviceId ? { ...s, ...updated } : s)));
    return updated;
  };

  const submitRequest = async (requestData) => {
    const newReq = await api.createRequest(requestData);
    setRequests(prev => [newReq, ...prev]);
    return newReq;
  };

  const updateRequestStatus = async (requestId, newStatus, details = {}) => {
    const updated = await api.updateRequestStatus(requestId, newStatus, details);
    if (updated) {
      setRequests(prev => prev.map(r => (r.id === requestId ? updated : r)));
    }
    return updated;
  };

  const verifyRefugee = async (refugeeUid, status, notes, adminName) => {
    const updated = await api.verifyRefugee(refugeeUid, status, notes, adminName);
    setRefugees(prev => prev.map(r => (r.uid === refugeeUid ? updated : r)));
    return updated;
  };

  const updateNgoProfile = async (ngoUid, data) => {
    const updated = await api.updateNgo(ngoUid, data);
    setNgos(prev => prev.map(n => (n.uid === ngoUid ? updated : n)));
    return updated;
  };

  const resetDataToDefault = () => {
    firestoreService.resetDemoData();
    loadAllData();
  };

  // Computed Global Statistics for Admin & SDG 10 Dashboard
  const stats = {
    totalRefugees: refugees.length,
    verifiedRefugees: refugees.filter(r => r.verificationStatus === VERIFICATION_STATUS.VERIFIED).length,
    pendingRefugees: refugees.filter(r => r.verificationStatus === VERIFICATION_STATUS.PENDING).length,
    rejectedRefugees: refugees.filter(r => r.verificationStatus === VERIFICATION_STATUS.REJECTED).length,
    
    totalNgos: ngos.length,
    activeServices: services.filter(s => s.status === 'active').length,
    
    totalRequests: requests.length,
    pendingRequests: requests.filter(r => r.status === REQUEST_STATUS.PENDING).length,
    acceptedRequests: requests.filter(r => r.status === REQUEST_STATUS.ACCEPTED).length,
    inProgressRequests: requests.filter(r => r.status === REQUEST_STATUS.IN_PROGRESS).length,
    completedRequests: requests.filter(r => r.status === REQUEST_STATUS.COMPLETED).length,
    
    requestsByCategory: {
      food: requests.filter(r => r.category === 'food').length,
      shelter: requests.filter(r => r.category === 'shelter').length,
      healthcare: requests.filter(r => r.category === 'healthcare').length,
      education: requests.filter(r => r.category === 'education').length,
      emergency: requests.filter(r => r.category === 'emergency').length
    },

    sdgImpact: {
      totalFamilyBeneficiaries: refugees.reduce((acc, r) => acc + (Number(r.familySize) || 1), 0),
      fulfillmentRatePercentage: requests.length > 0 
        ? Math.round((requests.filter(r => r.status === REQUEST_STATUS.COMPLETED).length / requests.length) * 100) 
        : 0,
      verificationEfficiencyPercentage: refugees.length > 0
        ? Math.round((refugees.filter(r => r.verificationStatus === VERIFICATION_STATUS.VERIFIED).length / refugees.length) * 100)
        : 0
    }
  };

  const value = {
    services,
    requests,
    refugees,
    ngos,
    stats,
    loading,
    isCloudLive,
    refreshData: loadAllData,
    createService,
    updateService,
    submitRequest,
    updateRequestStatus,
    verifyRefugee,
    updateNgoProfile,
    resetDataToDefault
  };

  return <DataContext.Provider value={value}>{children}</DataContext.Provider>;
};
