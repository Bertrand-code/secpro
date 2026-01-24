const STORAGE_KEY = 'secpro_mock_store_v2';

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

const loadStore = () => {
  if (typeof window === 'undefined') {
    return seedStore();
  }

  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) {
      const seeded = seedStore();
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(seeded));
      return seeded;
    }
    return JSON.parse(raw);
  } catch {
    return seedStore();
  }
};

let store = loadStore();

const persistStore = () => {
  if (typeof window === 'undefined') return;
  window.localStorage.setItem(STORAGE_KEY, JSON.stringify(store));
};

const sortRecords = (records, sortBy, limit) => {
  if (sortBy) {
    const isDesc = sortBy.startsWith('-');
    const key = isDesc ? sortBy.slice(1) : sortBy;
    records.sort((a, b) => {
      const left = a?.[key] ?? '';
      const right = b?.[key] ?? '';
      if (left < right) return isDesc ? 1 : -1;
      if (left > right) return isDesc ? -1 : 1;
      return 0;
    });
  }

  if (limit) {
    return records.slice(0, limit);
  }

  return records;
};

const createEntity = (name) => ({
  list: async (sortBy, limit) => sortRecords([...(store[name] || [])], sortBy, limit),
  filter: async (criteria = {}, sortBy, limit) => {
    const results = (store[name] || []).filter((item) =>
      Object.entries(criteria).every(([key, value]) => item?.[key] === value)
    );
    return sortRecords([...results], sortBy, limit);
  },
  create: async (data) => {
    const entry = {
      id: createId(name.toLowerCase()),
      created_date: new Date().toISOString(),
      ...data
    };
    store[name] = [entry, ...(store[name] || [])];
    persistStore();
    return entry;
  },
  update: async (id, updates) => {
    store[name] = (store[name] || []).map((item) =>
      item.id === id ? { ...item, ...updates } : item
    );
    persistStore();
    return store[name].find((item) => item.id === id);
  },
  delete: async (id) => {
    store[name] = (store[name] || []).filter((item) => item.id !== id);
    persistStore();
    return true;
  }
});

const mockScanResponse = () => ({
  summary: { critical: 1, high: 2, medium: 3, low: 1, total: 7 },
  vulnerabilities: [
    {
      severity: 'high',
      title: 'SQL Injection in User Lookup',
      description: 'Unvalidated input is concatenated into a SQL query, allowing injection.',
      cwe_id: 'CWE-89',
      cve_id: 'CVE-2024-9999',
      owasp_category: 'A03:2021 - Injection',
      lineNumber: '42-47',
      affectedCode: 'SELECT * FROM users WHERE email = ' + '${email}',
      attackScenario: 'An attacker can submit a crafted payload to bypass authentication.',
      remediation: 'Use parameterized queries and input validation.',
      secureCodeExample: 'const query = "SELECT * FROM users WHERE email = ?";',
      references: ['https://owasp.org/www-community/attacks/SQL_Injection']
    }
  ]
});

const mockThreatResponse = (query) => ({
  threat_level: 'high',
  summary: `Recent threat intelligence indicates elevated activity related to ${query}.`,
  cves: [
    {
      id: 'CVE-2024-1234',
      cvss: 8.6,
      description: 'Remote code execution in outdated dependency.',
      published: '2024-10-14'
    }
  ],
  attack_vectors: ['Phishing', 'Credential stuffing', 'Supply chain compromise'],
  mitre_tactics: ['Initial Access', 'Execution', 'Persistence'],
  indicators: {
    ip_addresses: ['185.12.44.21'],
    domains: ['malicious-example.com'],
    file_hashes: ['e3b0c44298fc1c149afbf4c8996fb924']
  },
  remediation: 'Patch affected systems, rotate credentials, and enable MFA.',
  references: ['https://attack.mitre.org/', 'https://nvd.nist.gov/']
});

const mockAssistantResponse = () =>
  'Here is a quick recommendation: prioritize input validation, enforce MFA, and run continuous dependency scanning to reduce risk.';

export const secproClient = {
  auth: {
    me: async () => {
      if (!store.currentUser) {
        throw new Error('Not authenticated');
      }
      return store.currentUser;
    },
    logout: async () => {
      store.currentUser = null;
      persistStore();
    }
  },
  users: {
    inviteUser: async (email, role) => {
      const user = {
        id: createId('user'),
        email,
        full_name: email.split('@')[0],
        role,
        created_date: new Date().toISOString()
      };
      store.User = [user, ...(store.User || [])];
      persistStore();
      return user;
    }
  },
  entities: {
    User: createEntity('User'),
    TrialRequest: createEntity('TrialRequest'),
    Lead: createEntity('Lead'),
    Visitor: createEntity('Visitor'),
    AdminNote: createEntity('AdminNote'),
    ScanHistory: createEntity('ScanHistory'),
    ActivityLog: createEntity('ActivityLog'),
    Notification: createEntity('Notification'),
    ScheduledScan: createEntity('ScheduledScan')
  },
  integrations: {
    Core: {
      UploadFile: async ({ file }) => ({
        file_url: `mock://upload/${file?.name || 'file'}`
      }),
      InvokeLLM: async ({ prompt, response_json_schema }) => {
        if (response_json_schema?.properties?.vulnerabilities) {
          return mockScanResponse();
        }
        if (response_json_schema?.properties?.threat_level) {
          return mockThreatResponse(prompt?.slice(0, 32) || 'your query');
        }
        return mockAssistantResponse();
      },
      SendEmail: async () => true
    }
  }
};
