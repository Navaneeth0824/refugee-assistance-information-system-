import { USER_ROLES, VERIFICATION_STATUS, REQUEST_STATUS, URGENCY_LEVELS } from '../utils/constants';

export const SHARED_PROJECT_ACCOUNTS = [
  { email: 'admin@rais.org', password: 'password123', role: USER_ROLES.ADMIN, uid: 'admin-001' }
];

export const saveAccountToProjectData = (account) => {
  const index = SHARED_PROJECT_ACCOUNTS.findIndex(a => a.email.toLowerCase() === account.email.toLowerCase());
  if (index >= 0) {
    SHARED_PROJECT_ACCOUNTS[index] = account;
  } else {
    SHARED_PROJECT_ACCOUNTS.push(account);
  }
};

export const INITIAL_USERS = [
  {
    uid: 'admin-001',
    email: 'admin@rais.org',
    displayName: 'System Administrator',
    role: USER_ROLES.ADMIN,
    organization: 'UNHCR Coordination Unit',
    createdAt: '2026-01-10T08:00:00Z'
  }
];

// Completely fresh and empty lists - accounts & NGOs exist ONLY when registered
export const INITIAL_REFUGEE_PROFILES = [];
export const INITIAL_NGO_PROFILES = [];
export const INITIAL_SERVICES = [];
export const INITIAL_REQUESTS = [];
