import React, { createContext, useContext, useState, useEffect } from 'react';
import { 
  signInWithEmailAndPassword, 
  createUserWithEmailAndPassword, 
  signOut as firebaseSignOut, 
  onAuthStateChanged 
} from 'firebase/auth';
import { auth, isFirebaseConfigured } from '../services/firebase';
import { firestoreService } from '../services/firestoreService';
import { api } from '../services/api';
import { USER_ROLES, VERIFICATION_STATUS } from '../utils/constants';

const AuthContext = createContext();

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) throw new Error('useAuth must be used within an AuthProvider');
  return context;
};

const CREDENTIALS_KEY = 'rais_app_auth_credentials';

const INITIAL_CREDENTIALS = [
  {
    email: 'admin@rais.org',
    password: 'password123',
    role: USER_ROLES.ADMIN,
    uid: 'admin-001'
  }
];

const getStoredCredentials = () => {
  try {
    const raw = localStorage.getItem(CREDENTIALS_KEY);
    if (!raw) {
      localStorage.setItem(CREDENTIALS_KEY, JSON.stringify(INITIAL_CREDENTIALS));
      return INITIAL_CREDENTIALS;
    }
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : INITIAL_CREDENTIALS;
  } catch (e) {
    return INITIAL_CREDENTIALS;
  }
};

const saveStoredCredential = (account) => {
  const creds = getStoredCredentials();
  const index = creds.findIndex(c => c.email.toLowerCase() === account.email.toLowerCase());
  if (index >= 0) {
    creds[index] = { ...creds[index], ...account };
  } else {
    creds.push(account);
  }
  localStorage.setItem(CREDENTIALS_KEY, JSON.stringify(creds));
};

export const AuthProvider = ({ children }) => {
  const [currentUser, setCurrentUser] = useState(null);
  const [userProfile, setUserProfile] = useState(null);
  const [role, setRole] = useState(USER_ROLES.GUEST);
  const [loading, setLoading] = useState(true);
  const [isFirebaseLive, setIsFirebaseLive] = useState(isFirebaseConfigured);
  const [isCloudConnected, setIsCloudConnected] = useState(false);

  useEffect(() => {
    const initAuth = async () => {
      try {
        // 1. Check cloud server connectivity
        const health = await api.checkHealth();
        if (health && health.online) {
          setIsCloudConnected(true);
        }

        // 2. Check token / session
        const token = localStorage.getItem('rais_jwt_token');
        if (token) {
          const meRes = await api.getMe();
          if (meRes && meRes.user) {
            setCurrentUser(meRes.user);
            setRole(meRes.user.role);
            setUserProfile(meRes.profile || meRes.user);
            setLoading(false);
            return;
          }
        }

        // 3. Check Firebase
        if (isFirebaseConfigured && auth) {
          onAuthStateChanged(auth, async (fbUser) => {
            if (fbUser) {
              setCurrentUser(fbUser);
              const refProfile = await firestoreService.getRefugeeProfile(fbUser.uid);
              const ngoProfile = await firestoreService.getNgoProfile(fbUser.uid);
              
              if (refProfile) {
                setRole(USER_ROLES.REFUGEE);
                setUserProfile(refProfile);
              } else if (ngoProfile) {
                setRole(USER_ROLES.NGO);
                setUserProfile(ngoProfile);
              } else {
                setRole(USER_ROLES.ADMIN);
                setUserProfile({ displayName: fbUser.displayName || 'System Administrator', email: fbUser.email });
              }
            } else {
              restoreSavedUser();
            }
            setLoading(false);
          });
        } else {
          restoreSavedUser();
          setLoading(false);
        }
      } catch (err) {
        console.error('Error initializing auth:', err);
        restoreSavedUser();
        setLoading(false);
      }
    };

    initAuth();
  }, []);

  const restoreSavedUser = async () => {
    const savedUserJson = localStorage.getItem('rais_active_user_session');
    if (savedUserJson) {
      try {
        const saved = JSON.parse(savedUserJson);
        if (saved && saved.uid) {
          setCurrentUser(saved);
          setRole(saved.role || USER_ROLES.REFUGEE);
          if (saved.role === USER_ROLES.REFUGEE) {
            const p = await firestoreService.getRefugeeProfile(saved.uid);
            setUserProfile(p);
          } else if (saved.role === USER_ROLES.NGO) {
            const p = await firestoreService.getNgoProfile(saved.uid);
            setUserProfile(p);
          } else {
            setUserProfile({ displayName: saved.displayName || 'System Administrator', email: saved.email });
          }
          return;
        }
      } catch (e) {
        localStorage.removeItem('rais_active_user_session');
      }
    }
    setCurrentUser(null);
    setUserProfile(null);
    setRole(USER_ROLES.GUEST);
  };

  const login = async (email, password) => {
    setLoading(true);
    try {
      if (!password || password.trim().length < 6) {
        return { 
          success: false, 
          error: 'Password must be at least 6 characters long.' 
        };
      }

      // Try Backend Cloud API first
      const apiRes = await api.login(email.trim(), password.trim());
      if (apiRes && apiRes.success && apiRes.user) {
        setCurrentUser(apiRes.user);
        setRole(apiRes.user.role);
        setUserProfile(apiRes.profile || apiRes.user);
        localStorage.setItem('rais_active_user_session', JSON.stringify(apiRes.user));
        return { success: true, user: apiRes.user };
      }

      // If backend returns explicit rejection (invalid password or account not found), fail gracefully
      if (apiRes && apiRes.error && !apiRes.fallback) {
        return { success: false, error: apiRes.error };
      }

      // Local / Offline Fallback Mode
      if (isFirebaseConfigured && auth) {
        const userCredential = await signInWithEmailAndPassword(auth, email, password);
        return { success: true, user: userCredential.user };
      } else {
        const cleanEmail = email.trim().toLowerCase();
        const creds = getStoredCredentials();
        const matchedCred = creds.find(c => c.email.toLowerCase() === cleanEmail);

        const refugees = await firestoreService.getRefugeeProfiles();
        const ngos = await firestoreService.getNgoProfiles();
        const matchedRefugee = refugees.find(r => r.email?.toLowerCase() === cleanEmail);
        const matchedNgo = ngos.find(n => n.email?.toLowerCase() === cleanEmail);
        const isAdmin = cleanEmail === 'admin@rais.org' || cleanEmail.includes('admin');

        if (!matchedCred && !matchedRefugee && !matchedNgo && !isAdmin) {
          return {
            success: false,
            error: 'No account found with this email address. Please register first.'
          };
        }

        if (matchedCred && matchedCred.password !== password) {
          return {
            success: false,
            error: 'Incorrect password. Please enter the correct password.'
          };
        }

        if (isAdmin || matchedCred?.role === USER_ROLES.ADMIN) {
          const adminUser = {
            uid: 'admin-001',
            email,
            displayName: 'System Administrator',
            role: USER_ROLES.ADMIN
          };
          setCurrentUser(adminUser);
          setRole(USER_ROLES.ADMIN);
          setUserProfile(adminUser);
          localStorage.setItem('rais_active_user_session', JSON.stringify(adminUser));
          return { success: true, user: adminUser };
        }

        if (matchedNgo || matchedCred?.role === USER_ROLES.NGO) {
          const ngoUser = {
            uid: matchedNgo ? matchedNgo.uid : matchedCred.uid,
            email,
            displayName: matchedNgo ? matchedNgo.orgName : 'NGO Partner',
            role: USER_ROLES.NGO
          };
          setCurrentUser(ngoUser);
          setRole(USER_ROLES.NGO);
          setUserProfile(matchedNgo || { orgName: ngoUser.displayName, email });
          localStorage.setItem('rais_active_user_session', JSON.stringify(ngoUser));
          return { success: true, user: ngoUser };
        }

        // Refugee
        const refugeeUser = {
          uid: matchedRefugee ? matchedRefugee.uid : (matchedCred ? matchedCred.uid : `refugee-${Date.now().toString().slice(-4)}`),
          email,
          displayName: matchedRefugee ? matchedRefugee.fullName : email.split('@')[0],
          role: USER_ROLES.REFUGEE
        };

        const prof = matchedRefugee || {
          uid: refugeeUser.uid,
          fullName: refugeeUser.displayName,
          email,
          verificationStatus: VERIFICATION_STATUS.PENDING,
          phone: '',
          campLocation: 'Transit Center',
          familySize: 1
        };

        if (!matchedRefugee) {
          await firestoreService.updateRefugeeProfile(refugeeUser.uid, prof);
        }

        if (!matchedCred) {
          saveStoredCredential({
            email: cleanEmail,
            password,
            role: USER_ROLES.REFUGEE,
            uid: refugeeUser.uid
          });
        }

        setCurrentUser(refugeeUser);
        setRole(USER_ROLES.REFUGEE);
        setUserProfile(prof);
        localStorage.setItem('rais_active_user_session', JSON.stringify(refugeeUser));
        return { success: true, user: refugeeUser };
      }
    } catch (error) {
      return { success: false, error: error.message };
    } finally {
      setLoading(false);
    }
  };

  const register = async (email, password, selectedRole, extraProfile = {}) => {
    setLoading(true);
    try {
      if (!password || password.trim().length < 6) {
        return { 
          success: false, 
          error: 'Password must be at least 6 characters long.' 
        };
      }

      const cleanEmail = email.trim().toLowerCase();

      // Try Backend Cloud API first
      const apiRes = await api.register(cleanEmail, password.trim(), selectedRole, extraProfile);
      if (apiRes && apiRes.success && apiRes.user) {
        setCurrentUser(apiRes.user);
        setRole(apiRes.user.role);
        setUserProfile(apiRes.profile || apiRes.user);
        localStorage.setItem('rais_active_user_session', JSON.stringify(apiRes.user));
        return { success: true, user: apiRes.user };
      }

      if (apiRes && apiRes.error && !apiRes.fallback) {
        return { success: false, error: apiRes.error };
      }

      // Offline Fallback Registration
      const creds = getStoredCredentials();
      const existingAccount = creds.find(c => c.email.toLowerCase() === cleanEmail);

      if (existingAccount) {
        return {
          success: false,
          error: 'An account with this email address already exists. Please sign in.'
        };
      }

      if (isFirebaseConfigured && auth) {
        const userCred = await createUserWithEmailAndPassword(auth, email, password);
        const uid = userCred.user.uid;
        if (selectedRole === USER_ROLES.REFUGEE) {
          await firestoreService.updateRefugeeProfile(uid, {
            uid,
            fullName: extraProfile.fullName || email.split('@')[0],
            email,
            verificationStatus: VERIFICATION_STATUS.PENDING,
            ...extraProfile
          });
        } else if (selectedRole === USER_ROLES.NGO) {
          await firestoreService.updateNgoProfile(uid, {
            uid,
            orgName: extraProfile.orgName || 'NGO Partner',
            email,
            isVerified: true,
            ...extraProfile
          });
        }
        return { success: true, user: userCred.user };
      } else {
        const newUid = `${selectedRole}-${Date.now().toString().slice(-4)}`;
        const newUser = {
          uid: newUid,
          email: cleanEmail,
          displayName: extraProfile.fullName || extraProfile.orgName || email.split('@')[0],
          role: selectedRole,
          createdAt: new Date().toISOString()
        };

        saveStoredCredential({
          email: cleanEmail,
          password: password.trim(),
          role: selectedRole,
          uid: newUid
        });

        if (selectedRole === USER_ROLES.REFUGEE) {
          const profile = {
            uid: newUid,
            fullName: extraProfile.fullName || email.split('@')[0],
            email: cleanEmail,
            phone: extraProfile.phone || '',
            nationality: extraProfile.nationality || 'Displaced Resident',
            campLocation: extraProfile.campLocation || 'Transit Center',
            familySize: Number(extraProfile.familySize) || 1,
            idType: extraProfile.idType || 'UNHCR Registration Certificate',
            idNumber: extraProfile.idNumber || `REG-${Date.now().toString().slice(-6)}`,
            verificationStatus: VERIFICATION_STATUS.PENDING,
            verificationNotes: 'New registration submitted. Awaiting administrative review.',
            ...extraProfile
          };
          await firestoreService.updateRefugeeProfile(newUid, profile);
          setUserProfile(profile);
        } else if (selectedRole === USER_ROLES.NGO) {
          const profile = {
            uid: newUid,
            orgName: extraProfile.orgName || 'NGO Partner',
            registrationNumber: extraProfile.registrationNumber || `NGO-${Date.now().toString().slice(-5)}`,
            categories: extraProfile.categories || ['food'],
            contactPerson: extraProfile.contactPerson || 'Lead Coordinator',
            phone: extraProfile.phone || '',
            operatingArea: extraProfile.operatingArea || 'Camp Operations',
            email: cleanEmail,
            isVerified: true,
            ...extraProfile
          };

          await firestoreService.replaceWithSingleNgo(profile);

          const cleanCreds = [
            { email: 'admin@rais.org', password: 'password123', role: USER_ROLES.ADMIN, uid: 'admin-001' },
            { email: cleanEmail, password: password.trim(), role: USER_ROLES.NGO, uid: newUid }
          ];
          localStorage.setItem(CREDENTIALS_KEY, JSON.stringify(cleanCreds));
          setUserProfile(profile);
        }

        setCurrentUser(newUser);
        setRole(selectedRole);
        localStorage.setItem('rais_active_user_session', JSON.stringify(newUser));
        return { success: true, user: newUser };
      }
    } catch (error) {
      return { success: false, error: error.message };
    } finally {
      setLoading(false);
    }
  };

  const logout = async () => {
    api.logout();
    if (isFirebaseConfigured && auth) {
      await firebaseSignOut(auth);
    }
    setCurrentUser(null);
    setUserProfile(null);
    setRole(USER_ROLES.GUEST);
    localStorage.removeItem('rais_active_user_session');
    localStorage.removeItem('rais_active_demo_uid');
  };

  const refreshProfile = async () => {
    if (!currentUser) return;
    if (role === USER_ROLES.REFUGEE) {
      const p = await api.getRefugee(currentUser.uid);
      setUserProfile(p);
    } else if (role === USER_ROLES.NGO) {
      const p = await api.getNgo(currentUser.uid);
      setUserProfile(p);
    }
  };

  const value = {
    currentUser,
    userProfile,
    role,
    loading,
    isFirebaseLive,
    isCloudConnected,
    login,
    register,
    logout,
    refreshProfile
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};
