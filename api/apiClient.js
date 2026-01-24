const MEMORY_STORE = new Map();
const ENTITY_STORAGE_PREFIX = 'secpro_entities:';
const AUTH_TOKEN_KEY = 'secpro_auth_token';
const USER_KEY = 'secpro_current_user';

const getRuntimeConfig = () => {
  if (typeof window === 'undefined') {
    return {};
  }
  return window.__SECPRO_CONFIG__ || {};
};

const getApiBaseUrl = () => {
  const runtime = getRuntimeConfig();
  return (
    runtime.apiBaseUrl ||
    process.env.NEXT_PUBLIC_SECPRO_API_BASE_URL ||
    process.env.NEXT_PUBLIC_API_BASE_URL ||
    process.env.NEXT_PUBLIC_API_URL ||
    '/api'
  );
};

const getApiKey = () => {
  const runtime = getRuntimeConfig();
  return (
    runtime.apiKey ||
    process.env.NEXT_PUBLIC_SECPRO_API_KEY ||
    process.env.NEXT_PUBLIC_API_KEY ||
    ''
  );
};

const getStorageValue = (key) => {
  if (typeof window === 'undefined') {
    return MEMORY_STORE.get(key) || null;
  }
  try {
    return window.localStorage.getItem(key);
  } catch (error) {
    return null;
  }
};

const setStorageValue = (key, value) => {
  if (typeof window === 'undefined') {
    MEMORY_STORE.set(key, value);
    return;
  }
  try {
    window.localStorage.setItem(key, value);
  } catch (error) {
    // Ignore storage errors (private mode, quota limits)
  }
};

const removeStorageValue = (key) => {
  if (typeof window === 'undefined') {
    MEMORY_STORE.delete(key);
    return;
  }
  try {
    window.localStorage.removeItem(key);
  } catch (error) {
    // Ignore storage errors (private mode, quota limits)
  }
};

const getAuthToken = () => getStorageValue(AUTH_TOKEN_KEY);

const buildHeaders = (headers = {}) => {
  const nextHeaders = { ...headers };
  const token = getAuthToken();
  const apiKey = getApiKey();

  if (token && !nextHeaders.Authorization) {
    nextHeaders.Authorization = `Bearer ${token}`;
  }

  if (apiKey) {
    if (!nextHeaders.Authorization) {
      nextHeaders.Authorization = `Bearer ${apiKey}`;
    }
    if (!nextHeaders['x-api-key']) {
      nextHeaders['x-api-key'] = apiKey;
    }
  }

  return nextHeaders;
};

const buildQueryString = (params = {}) => {
  const entries = Object.entries(params).filter(
    ([, value]) => value !== undefined && value !== null && value !== ''
  );

  if (entries.length === 0) {
    return '';
  }

  const query = entries
    .map(([key, value]) => {
      const encodedValue =
        typeof value === 'string' ? value : JSON.stringify(value);
      return `${encodeURIComponent(key)}=${encodeURIComponent(encodedValue)}`;
    })
    .join('&');

  return `?${query}`;
};

const buildUrl = (path) => {
  const baseUrl = getApiBaseUrl();
  const normalizedBase = baseUrl.endsWith('/')
    ? baseUrl.slice(0, -1)
    : baseUrl;

  if (path.startsWith('/')) {
    return `${normalizedBase}${path}`;
  }
  return `${normalizedBase}/${path}`;
};

const requestJson = async (path, options = {}) => {
  const { method = 'GET', body, headers, isFormData } = options;
  const nextHeaders = buildHeaders(headers);
  const requestOptions = {
    method,
    headers: nextHeaders,
    credentials: 'include',
  };

  if (body !== undefined) {
    if (isFormData) {
      requestOptions.body = body;
    } else {
      requestOptions.body = JSON.stringify(body);
      if (!nextHeaders['Content-Type']) {
        nextHeaders['Content-Type'] = 'application/json';
      }
    }
  }

  const response = await fetch(buildUrl(path), requestOptions);

  if (!response.ok) {
    const errorText = await response.text();
    throw new Error(
      errorText || `Request failed with status ${response.status}`
    );
  }

  if (response.status === 204) {
    return null;
  }

  const contentType = response.headers.get('content-type') || '';
  if (contentType.includes('application/json')) {
    return response.json();
  }

  return response.text();
};

const warnOnce = (() => {
  const seen = new Set();
  return (key, message, error) => {
    if (process.env.NODE_ENV === 'production') {
      return;
    }
    if (seen.has(key)) {
      return;
    }
    seen.add(key);
    // eslint-disable-next-line no-console
    console.warn(message, error);
  };
})();

const callRemoteOrFallback = async (key, remoteCall, fallback) => {
  const baseUrl = getApiBaseUrl();
  if (!baseUrl && fallback) {
    return fallback(new Error('API base URL is not configured.'));
  }

  try {
    return await remoteCall();
  } catch (error) {
    if (!fallback) {
      throw error;
    }
    warnOnce(
      key,
      `[apiClient] ${key} failed; using local fallback.`,
      error
    );
    return fallback(error);
  }
};

const generateId = () => {
  if (typeof crypto !== 'undefined' && crypto.randomUUID) {
    return crypto.randomUUID();
  }
  return `local_${Date.now()}_${Math.random().toString(16).slice(2)}`;
};

const loadLocalRecords = (entityName) => {
  const raw = getStorageValue(`${ENTITY_STORAGE_PREFIX}${entityName}`);
  if (!raw) {
    return [];
  }
  try {
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch (error) {
    return [];
  }
};

const saveLocalRecords = (entityName, records) => {
  setStorageValue(
    `${ENTITY_STORAGE_PREFIX}${entityName}`,
    JSON.stringify(records)
  );
};

const applyEntityDefaults = (entityName, record) => {
  const nextRecord = { ...record };
  if (entityName === 'TrialRequest' && !nextRecord.status) {
    nextRecord.status = 'pending';
  }
  if (entityName === 'Notification' && nextRecord.isRead === undefined) {
    nextRecord.isRead = false;
  }
  return nextRecord;
};

const sortRecords = (records, sort) => {
  if (!sort) {
    return [...records];
  }

  const isDesc = sort.startsWith('-');
  const field = isDesc ? sort.slice(1) : sort;
  const direction = isDesc ? -1 : 1;

  return [...records].sort((a, b) => {
    const aValue = a?.[field];
    const bValue = b?.[field];

    if (aValue === undefined && bValue === undefined) {
      return 0;
    }
    if (aValue === undefined) {
      return 1;
    }
    if (bValue === undefined) {
      return -1;
    }

    if (typeof aValue === 'number' && typeof bValue === 'number') {
      return (aValue - bValue) * direction;
    }

    const aDate = Date.parse(aValue);
    const bDate = Date.parse(bValue);
    if (!Number.isNaN(aDate) && !Number.isNaN(bDate)) {
      return (aDate - bDate) * direction;
    }

    return String(aValue).localeCompare(String(bValue)) * direction;
  });
};

const filterRecords = (records, filters = {}) => {
  if (!filters || Object.keys(filters).length === 0) {
    return [...records];
  }

  return records.filter((record) =>
    Object.entries(filters).every(([key, value]) => {
      if (value === undefined) {
        return true;
      }
      const recordValue = record?.[key];
      if (Array.isArray(value)) {
        return value.includes(recordValue);
      }
      if (value && typeof value === 'object' && Array.isArray(value.$in)) {
        return value.$in.includes(recordValue);
      }
      return recordValue === value;
    })
  );
};

const normalizeListResponse = (response) => {
  if (Array.isArray(response)) {
    return response;
  }
  if (!response || typeof response !== 'object') {
    return [];
  }
  if (Array.isArray(response.items)) {
    return response.items;
  }
  if (Array.isArray(response.data)) {
    return response.data;
  }
  return [];
};

const buildFallbackValue = (schema) => {
  if (!schema || typeof schema !== 'object') {
    return null;
  }

  if (schema.oneOf && schema.oneOf.length > 0) {
    return buildFallbackValue(schema.oneOf[0]);
  }
  if (schema.anyOf && schema.anyOf.length > 0) {
    return buildFallbackValue(schema.anyOf[0]);
  }

  const type = Array.isArray(schema.type) ? schema.type[0] : schema.type;

  if (type === 'object') {
    const result = {};
    const props = schema.properties || {};
    Object.keys(props).forEach((key) => {
      result[key] = buildFallbackValue(props[key]);
    });
    return result;
  }

  if (type === 'array') {
    return [];
  }

  if (type === 'string') {
    if (Array.isArray(schema.enum) && schema.enum.length > 0) {
      return schema.enum[0];
    }
    return '';
  }

  if (type === 'number' || type === 'integer') {
    return 0;
  }

  if (type === 'boolean') {
    return false;
  }

  return null;
};

const extractPayload = (response) => {
  if (!response || typeof response !== 'object') {
    return response;
  }
  if (response.result !== undefined) {
    return response.result;
  }
  if (response.data !== undefined) {
    return response.data;
  }
  if (response.response !== undefined) {
    return response.response;
  }
  return response;
};

const buildEntityClient = (entityName) => ({
  list: async (sort, limit) =>
    callRemoteOrFallback(
      `entities.${entityName}.list`,
      async () => {
        const query = buildQueryString({ sort, limit });
        const response = await requestJson(`/entities/${entityName}${query}`);
        return normalizeListResponse(response);
      },
      async () => {
        const records = loadLocalRecords(entityName);
        const sorted = sortRecords(records, sort);
        return typeof limit === 'number' ? sorted.slice(0, limit) : sorted;
      }
    ),

  filter: async (filters, sort, limit) =>
    callRemoteOrFallback(
      `entities.${entityName}.filter`,
      async () => {
        const response = await requestJson(`/entities/${entityName}/query`, {
          method: 'POST',
          body: { filter: filters, sort, limit },
        });
        return normalizeListResponse(response);
      },
      async () => {
        const records = loadLocalRecords(entityName);
        const filtered = filterRecords(records, filters);
        const sorted = sort ? sortRecords(filtered, sort) : filtered;
        return typeof limit === 'number' ? sorted.slice(0, limit) : sorted;
      }
    ),

  create: async (data) =>
    callRemoteOrFallback(
      `entities.${entityName}.create`,
      async () => requestJson(`/entities/${entityName}`, { method: 'POST', body: data }),
      async () => {
        const records = loadLocalRecords(entityName);
        const now = new Date().toISOString();
        const record = applyEntityDefaults(entityName, {
          ...data,
          id: data?.id || generateId(),
          created_date: data?.created_date || now,
          updated_date: now,
        });
        records.push(record);
        saveLocalRecords(entityName, records);
        return record;
      }
    ),

  update: async (id, data) =>
    callRemoteOrFallback(
      `entities.${entityName}.update`,
      async () =>
        requestJson(`/entities/${entityName}/${id}`, {
          method: 'PATCH',
          body: data,
        }),
      async () => {
        const records = loadLocalRecords(entityName);
        const index = records.findIndex((record) => record.id === id);
        if (index === -1) {
          throw new Error(`Record not found for ${entityName}: ${id}`);
        }
        const updated = applyEntityDefaults(entityName, {
          ...records[index],
          ...data,
          updated_date: new Date().toISOString(),
        });
        records[index] = updated;
        saveLocalRecords(entityName, records);
        return updated;
      }
    ),

  delete: async (id) =>
    callRemoteOrFallback(
      `entities.${entityName}.delete`,
      async () => requestJson(`/entities/${entityName}/${id}`, { method: 'DELETE' }),
      async () => {
        const records = loadLocalRecords(entityName);
        const nextRecords = records.filter((record) => record.id !== id);
        saveLocalRecords(entityName, nextRecords);
        return { id };
      }
    ),
});

const entityClientCache = new Map();
const entitiesProxy = new Proxy(
  {},
  {
    get: (_target, prop) => {
      if (typeof prop !== 'string' || prop === 'then') {
        return undefined;
      }
      if (!entityClientCache.has(prop)) {
        entityClientCache.set(prop, buildEntityClient(prop));
      }
      return entityClientCache.get(prop);
    },
  }
);

const integrations = {
  Core: {
    InvokeLLM: async (payload) =>
      callRemoteOrFallback(
        'integrations.core.invokeLlm',
        async () => {
          const response = await requestJson('/integrations/core/invoke-llm', {
            method: 'POST',
            body: payload,
          });
          const extracted = extractPayload(response);
          if (payload?.response_json_schema && typeof extracted === 'string') {
            try {
              return JSON.parse(extracted);
            } catch (error) {
              return buildFallbackValue(payload.response_json_schema);
            }
          }
          return extracted;
        },
        async () => {
          if (payload?.response_json_schema) {
            const fallback = buildFallbackValue(payload.response_json_schema);
            return fallback === null ? {} : fallback;
          }
          return 'AI response unavailable. Configure the SecPro API base URL.';
        }
      ),

    UploadFile: async ({ file }) =>
      callRemoteOrFallback(
        'integrations.core.uploadFile',
        async () => {
          const formData = new FormData();
          formData.append('file', file);
          const response = await requestJson('/integrations/core/upload-file', {
            method: 'POST',
            body: formData,
            isFormData: true,
          });
          return response?.file_url ? response : { file_url: response };
        },
        async () => ({
          file_url: file?.name || `local-file-${Date.now()}`,
        })
      ),

    SendEmail: async (payload) =>
      callRemoteOrFallback(
        'integrations.core.sendEmail',
        async () =>
          requestJson('/integrations/core/send-email', {
            method: 'POST',
            body: payload,
          }),
        async () => ({ ok: true })
      ),
  },
};

const auth = {
  me: async () =>
    callRemoteOrFallback(
      'auth.me',
      async () => requestJson('/auth/me'),
      async () => {
        const stored = getStorageValue(USER_KEY);
        if (stored) {
          try {
            return JSON.parse(stored);
          } catch (error) {
            removeStorageValue(USER_KEY);
          }
        }
        throw new Error('User not authenticated.');
      }
    ),

  logout: async () =>
    callRemoteOrFallback(
      'auth.logout',
      async () => requestJson('/auth/logout', { method: 'POST' }),
      async () => ({ ok: true })
    ).finally(() => {
      removeStorageValue(AUTH_TOKEN_KEY);
      removeStorageValue(USER_KEY);
    }),
};

const users = {
  inviteUser: async (email, role) =>
    callRemoteOrFallback(
      'users.inviteUser',
      async () =>
        requestJson('/users/invite', {
          method: 'POST',
          body: { email, role },
        }),
      async () => {
        const records = loadLocalRecords('User');
        const now = new Date().toISOString();
        const record = {
          id: generateId(),
          email,
          role,
          created_date: now,
          full_name: email?.split('@')[0] || 'User',
        };
        records.push(record);
        saveLocalRecords('User', records);
        return record;
      }
    ),
};

export const apiClient = {
  auth,
  users,
  entities: entitiesProxy,
  integrations,
};
