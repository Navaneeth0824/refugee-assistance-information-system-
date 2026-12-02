import express from 'express';
import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import { db } from '../config/db.js';
import { authenticateToken, JWT_SECRET } from '../middleware/auth.js';

const router = express.Router();

// Helper to hash password with fallback
const hashPassword = async (password) => {
  try {
    return await bcrypt.hash(password, 10);
  } catch (err) {
    return password; // Fallback
  }
};

// Helper to compare password
const comparePassword = async (plain, hashed) => {
  try {
    if (hashed.startsWith('$2a$') || hashed.startsWith('$2b$')) {
      return await bcrypt.compare(plain, hashed);
    }
    return plain === hashed;
  } catch (err) {
    return plain === hashed;
  }
};

// POST /api/auth/register
router.post('/register', async (req, res) => {
  try {
    const { email, password, role, ...profileData } = req.body;

    if (!email || !password || !role) {
      return res.status(400).json({ success: false, error: 'Email, password, and role are required.' });
    }

    if (password.length < 6) {
      return res.status(400).json({ success: false, error: 'Password must be at least 6 characters long.' });
    }

    const cleanEmail = email.trim().toLowerCase();
    const existing = db.findUserByEmail(cleanEmail);

    if (existing) {
      return res.status(409).json({ success: false, error: 'An account with this email address already exists.' });
    }

    const passwordHash = await hashPassword(password.trim());
    const newUid = `${role}-${Date.now().toString().slice(-5)}`;
    const displayName = profileData.fullName || profileData.orgName || cleanEmail.split('@')[0];

    const newUser = {
      uid: newUid,
      email: cleanEmail,
      passwordHash,
      role,
      displayName,
      createdAt: new Date().toISOString()
    };

    db.createUser(newUser);

    let profile = null;
    if (role === 'refugee') {
      profile = {
        uid: newUid,
        fullName: profileData.fullName || displayName,
        email: cleanEmail,
        phone: profileData.phone || '',
        nationality: profileData.nationality || 'Displaced Resident',
        campLocation: profileData.campLocation || 'Transit Center',
        familySize: Number(profileData.familySize) || 1,
        idType: profileData.idType || 'UNHCR Registration Certificate',
        idNumber: profileData.idNumber || `REG-${Date.now().toString().slice(-6)}`,
        verificationStatus: 'pending',
        verificationNotes: 'New digital registration submitted. Pending administrative review.',
        ...profileData
      };
      db.saveRefugee(profile);
    } else if (role === 'ngo') {
      profile = {
        uid: newUid,
        orgName: profileData.orgName || displayName,
        registrationNumber: profileData.registrationNumber || `NGO-${Date.now().toString().slice(-5)}`,
        categories: profileData.categories || ['food', 'shelter'],
        contactPerson: profileData.contactPerson || 'Lead Aid Coordinator',
        phone: profileData.phone || '',
        operatingArea: profileData.operatingArea || 'Camp Distribution Sector 4',
        email: cleanEmail,
        website: profileData.website || '',
        description: profileData.description || 'Humanitarian aid provider',
        isVerified: true,
        ...profileData
      };
      db.saveNgo(profile);
    }

    const token = jwt.sign(
      { uid: newUid, email: cleanEmail, role, displayName },
      JWT_SECRET,
      { expiresIn: '30d' }
    );

    return res.status(201).json({
      success: true,
      token,
      user: { uid: newUid, email: cleanEmail, role, displayName },
      profile
    });
  } catch (err) {
    console.error('Registration error:', err);
    return res.status(500).json({ success: false, error: 'Internal server error during registration.' });
  }
});

// POST /api/auth/login
router.post('/login', async (req, res) => {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      return res.status(400).json({ success: false, error: 'Email and password are required.' });
    }

    const cleanEmail = email.trim().toLowerCase();
    const user = db.findUserByEmail(cleanEmail);

    if (!user) {
      return res.status(404).json({ success: false, error: 'No account found with this email address. Please register.' });
    }

    const isMatch = await comparePassword(password.trim(), user.passwordHash);
    if (!isMatch) {
      return res.status(401).json({ success: false, error: 'Incorrect password. Please enter the correct password.' });
    }

    let profile = null;
    if (user.role === 'refugee') {
      profile = db.getRefugeeById(user.uid);
    } else if (user.role === 'ngo') {
      profile = db.getNgoById(user.uid);
    } else {
      profile = { displayName: user.displayName, email: user.email, role: 'admin' };
    }

    const token = jwt.sign(
      { uid: user.uid, email: user.email, role: user.role, displayName: user.displayName },
      JWT_SECRET,
      { expiresIn: '30d' }
    );

    return res.json({
      success: true,
      token,
      user: { uid: user.uid, email: user.email, role: user.role, displayName: user.displayName },
      profile
    });
  } catch (err) {
    console.error('Login error:', err);
    return res.status(500).json({ success: false, error: 'Internal server error during sign in.' });
  }
});

// GET /api/auth/me
router.get('/me', authenticateToken, (req, res) => {
  const user = db.findUserById(req.user.uid);
  if (!user) {
    return res.status(404).json({ success: false, error: 'User session not found.' });
  }

  let profile = null;
  if (user.role === 'refugee') profile = db.getRefugeeById(user.uid);
  else if (user.role === 'ngo') profile = db.getNgoById(user.uid);
  else profile = { displayName: user.displayName, email: user.email, role: 'admin' };

  return res.json({
    success: true,
    user: { uid: user.uid, email: user.email, role: user.role, displayName: user.displayName },
    profile
  });
});

export default router;
