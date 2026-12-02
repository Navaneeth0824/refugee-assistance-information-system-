export const USER_ROLES = {
  REFUGEE: 'refugee',
  NGO: 'ngo',
  ADMIN: 'admin',
  GUEST: 'guest'
};

export const VERIFICATION_STATUS = {
  PENDING: 'pending',
  VERIFIED: 'verified',
  REJECTED: 'rejected'
};

export const REQUEST_STATUS = {
  PENDING: 'pending',
  ACCEPTED: 'accepted',
  IN_PROGRESS: 'in_progress',
  COMPLETED: 'completed',
  REJECTED: 'rejected'
};

export const URGENCY_LEVELS = {
  LOW: 'low',
  MEDIUM: 'medium',
  HIGH: 'high',
  CRITICAL: 'critical'
};

export const SERVICE_CATEGORIES = [
  {
    id: 'food',
    name: 'Food & Nutrition',
    shortName: 'Food',
    description: 'Hot meals, dry rations, infant formula, and nutritional supplements.',
    icon: 'Utensils',
    color: 'bg-amber-50 text-amber-700 border-amber-200 hover:bg-amber-100',
    badgeColor: 'bg-amber-100 text-amber-800 border-amber-300',
    accent: '#f59e0b'
  },
  {
    id: 'shelter',
    name: 'Shelter & Housing',
    shortName: 'Shelter',
    description: 'Emergency tents, temporary family housing, bedding, and winterization kits.',
    icon: 'Home',
    color: 'bg-blue-50 text-blue-700 border-blue-200 hover:bg-blue-100',
    badgeColor: 'bg-blue-100 text-blue-800 border-blue-300',
    accent: '#3b82f6'
  },
  {
    id: 'healthcare',
    name: 'Healthcare & Medical',
    shortName: 'Healthcare',
    description: 'Primary clinical care, first aid, essential prescriptions, and mental health support.',
    icon: 'HeartPulse',
    color: 'bg-emerald-50 text-emerald-700 border-emerald-200 hover:bg-emerald-100',
    badgeColor: 'bg-emerald-100 text-emerald-800 border-emerald-300',
    accent: '#10b981'
  },
  {
    id: 'education',
    name: 'Education & Language',
    shortName: 'Education',
    description: 'Children learning programs, language training, vocational skills, and schooling materials.',
    icon: 'GraduationCap',
    color: 'bg-purple-50 text-purple-700 border-purple-200 hover:bg-purple-100',
    badgeColor: 'bg-purple-100 text-purple-800 border-purple-300',
    accent: '#8b5cf6'
  },
  {
    id: 'emergency',
    name: 'Emergency & Legal',
    shortName: 'Emergency Aid',
    description: 'Immediate crisis response, legal counseling, documentation assistance, and family tracing.',
    icon: 'ShieldAlert',
    color: 'bg-rose-50 text-rose-700 border-rose-200 hover:bg-rose-100',
    badgeColor: 'bg-rose-100 text-rose-800 border-rose-300',
    accent: '#ef4444'
  }
];

export const SDG_10_INFO = {
  title: 'UN SDG 10: Reduced Inequalities',
  subtitle: 'Empowering Displaced Communities Through Fair & Accessible Digital Infrastructure',
  target: 'Target 10.2 & 10.7: Facilitate orderly, safe, regular and responsible migration and mobility of people; empower and promote social and economic inclusion of all irrespective of status.',
  points: [
    'Equitable access to basic human needs without discrimination',
    'Streamlined digital verification to uphold dignity and legal protection',
    'Transparent aid distribution with real-time NGO coordination',
    'Cloud-enabled accountability to ensure zero service blindspots'
  ]
};
