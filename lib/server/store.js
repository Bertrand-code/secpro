const createId = (prefix) => `${prefix}_${Math.random().toString(36).slice(2, 10)}`;

const seedStore = () => {
  const now = new Date();
  const hourAgo = new Date(now.getTime() - 60 * 60 * 1000).toISOString();
  const dayAgo = new Date(now.getTime() - 24 * 60 * 60 * 1000).toISOString();

  return {
    currentUser: {
      id: 'user_admin',
      email: 'admin@secpro.demo',
      full_name: 'Demo Admin',
      role: 'admin'
    },
    User: [
      {
        id: 'user_admin',
        email: 'admin@secpro.demo',
        full_name: 'Demo Admin',
        role: 'admin',
        created_date: dayAgo
      },
      {
        id: 'user_analyst',
        email: 'analyst@secpro.demo',
        full_name: 'Security Analyst',
        role: 'user',
        created_date: dayAgo
      }
    ],
    TrialRequest: [
      {
        id: 'trial_1',
        fullName: 'Alex Morgan',
        email: 'alex@finco.com',
        companyName: 'FinCo',
        interestedIn: 'code_scanning',
        status: 'pending',
        created_date: dayAgo
      }
    ],
    Lead: [],
    Visitor: [],
    AdminNote: [
      {
        id: 'note_1',
        title: 'Q1 Roadmap Review',
        content: 'Review red-team automation and API security roadmap.',
        category: 'planning',
        tags: ['roadmap', 'admin'],
        isPinned: true,
        created_date: dayAgo
      }
    ],
    ScanHistory: [
      {
        id: 'scan_1',
        scanType: 'file_upload',
        targetName: 'auth-service.js',
        scannedBy: 'admin@secpro.demo',
        summary: { critical: 1, high: 2, medium: 3, low: 1, total: 7 },
        vulnerabilities: [],
        scanDate: hourAgo,
        created_date: hourAgo
      }
    ],
    ActivityLog: [],
    Notification: [
      {
        id: 'notif_1',
        userEmail: 'admin@secpro.demo',
        title: 'Scan Completed',
        message: 'Your latest code scan finished with 7 findings.',
        type: 'success',
        isRead: false,
        created_date: hourAgo
      }
    ],
    ScheduledScan: [
      {
        id: 'schedule_1',
        userEmail: 'admin@secpro.demo',
        targetUrl: 'https://github.com/secpro/demo',
        scanType: 'github_repository',
        frequency: 'weekly',
        scheduledDate: dayAgo,
        nextRun: new Date(now.getTime() + 24 * 60 * 60 * 1000).toISOString(),
        status: 'active',
        created_date: dayAgo
      }
    ]
  };
};

const globalStore = globalThis;

if (!globalStore.__SECPRO_DATA__) {
  globalStore.__SECPRO_DATA__ = seedStore();
}

export const dataStore = globalStore.__SECPRO_DATA__;

export const addRecord = (entity, data) => {
  const entry = {
    id: createId(entity.toLowerCase()),
    created_date: new Date().toISOString(),
    ...data
  };
  dataStore[entity] = [entry, ...(dataStore[entity] || [])];
  return entry;
};

export const updateRecord = (entity, id, updates) => {
  dataStore[entity] = (dataStore[entity] || []).map((item) =>
    item.id === id ? { ...item, ...updates } : item
  );
  return dataStore[entity].find((item) => item.id === id);
};

export const deleteRecord = (entity, id) => {
  dataStore[entity] = (dataStore[entity] || []).filter((item) => item.id !== id);
  return true;
};

export const listRecords = (entity) => [...(dataStore[entity] || [])];
