const createId = () => {
  if (typeof crypto !== 'undefined' && crypto.randomUUID) {
    return crypto.randomUUID();
  }
  return `mock_${Date.now()}_${Math.random().toString(16).slice(2)}`;
};

const createEntityApi = () => ({
  list: async () => [],
  filter: async () => [],
  create: async (data) => ({ id: createId(), ...data }),
  update: async (id, data) => ({ id, ...data }),
  delete: async (id) => ({ id, deleted: true }),
});

const entities = new Proxy(
  {},
  {
    get(target, prop) {
      if (!target[prop]) {
        target[prop] = createEntityApi();
      }
      return target[prop];
    },
  }
);

const demoUser = {
  id: 'demo-user',
  email: 'demo@secpro.com',
  fullName: 'Demo Admin',
  role: 'admin',
};

export const base44 = {
  auth: {
    me: async () => demoUser,
    logout: async () => true,
  },
  users: {
    inviteUser: async () => ({ success: true }),
  },
  entities,
  integrations: {
    Core: {
      InvokeLLM: async () =>
        'SecPro assistant is running in demo mode. Connect the Base44 client to enable live responses.',
      SendEmail: async () => ({ success: true }),
      UploadFile: async () => ({ file_url: 'https://example.com/mock-upload' }),
    },
  },
};
