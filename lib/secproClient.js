const API_BASE =
  typeof window === 'undefined'
    ? process.env.NEXT_PUBLIC_APP_URL || 'http://localhost:3002'
    : '';

const requestJson = async (path, options = {}) => {
  const response = await fetch(`${API_BASE}${path}`, {
    method: options.method || 'GET',
    headers: {
      'Content-Type': 'application/json',
      ...(options.headers || {})
    },
    body: options.body ? JSON.stringify(options.body) : undefined
  });

  const text = await response.text();
  const payload = text ? JSON.parse(text) : null;

  if (!response.ok) {
    const message = payload?.error || `Request failed with status ${response.status}`;
    throw new Error(message);
  }

  return payload;
};

const buildQuery = (criteria = {}, sortBy, limit) => {
  const params = new URLSearchParams();
  if (sortBy) params.set('sort', sortBy);
  if (limit) params.set('limit', String(limit));
  Object.entries(criteria).forEach(([key, value]) => {
    if (value !== undefined && value !== null) {
      params.set(key, value);
    }
  });
  const query = params.toString();
  return query ? `?${query}` : '';
};

const createEntity = (name) => ({
  list: async (sortBy, limit) =>
    requestJson(`/api/records/${name}${buildQuery({}, sortBy, limit)}`),
  filter: async (criteria = {}, sortBy, limit) =>
    requestJson(`/api/records/${name}${buildQuery(criteria, sortBy, limit)}`),
  create: async (data) =>
    requestJson(`/api/records/${name}`, { method: 'POST', body: data }),
  update: async (id, updates) =>
    requestJson(`/api/records/${name}?id=${id}`, { method: 'PUT', body: updates }),
  delete: async (id) =>
    requestJson(`/api/records/${name}?id=${id}`, { method: 'DELETE' })
});

export const secproClient = {
  auth: {
    me: async () => requestJson('/api/auth/me'),
    logout: async () => requestJson('/api/auth/logout', { method: 'POST' })
  },
  users: {
    inviteUser: async (email, role) =>
      requestJson('/api/records/User', {
        method: 'POST',
        body: { email, role, full_name: email.split('@')[0] }
      })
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
      UploadFile: async ({ file }) =>
        requestJson('/api/integrations/upload', {
          method: 'POST',
          body: { fileName: file?.name }
        }),
      InvokeLLM: async ({ prompt, response_json_schema }) =>
        requestJson('/api/integrations/llm', {
          method: 'POST',
          body: { prompt, response_json_schema }
        }),
      SendEmail: async (payload) =>
        requestJson('/api/integrations/send-email', {
          method: 'POST',
          body: payload
        })
    }
  }
};
