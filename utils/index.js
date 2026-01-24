const DEFAULT_DATE_TIME_OPTIONS = {
  month: 'short',
  day: 'numeric',
  year: 'numeric',
  hour: 'numeric',
  minute: '2-digit',
};

const RELATIVE_TIME_FORMATTER = new Intl.RelativeTimeFormat('en', { numeric: 'auto' });

const ROUTE_MAP = {
  Home: '/',
  CodeScanner: '/codeScanner',
  ThreatIntelligence: '/threatIntelligence',
  AutoRemediation: '/autoRemediation',
  SecurityTraining: '/securityTraining',
  ReportCenter: '/reportCenter',
  DefensiveDashboard: '/defensiveDashboard',
  OffensiveDashboard: '/offensiveDashboard',
  CourseLab: '/courseLab',
  SecurityDocumentation: '/securityDocumentation',
  UserManagement: '/userManagement',
  AdminNotepad: '/adminNotepad',
  AdminDashboard: '/adminDashboard',
  AiAssistant: '/aiAssistant',
  ApiSecurity: '/apiSecurity',
  CICDIntegration: '/cicdIntegration',
  CiCdIntegration: '/cicdIntegration',
  CicdIntegration: '/cicdIntegration',
};

const toDate = (value) => {
  if (!value) return null;
  const date = value instanceof Date ? value : new Date(value);
  return Number.isNaN(date.getTime()) ? null : date;
};

export const createPageUrl = (pageName = '') => {
  if (!pageName) return '/';
  if (pageName.startsWith('/') || pageName.startsWith('#')) {
    return pageName;
  }

  const normalized = pageName.replace(/\s+/g, '');
  if (ROUTE_MAP[normalized]) {
    return ROUTE_MAP[normalized];
  }

  return `/${normalized.charAt(0).toLowerCase()}${normalized.slice(1)}`;
};

export const formatDateTime = (value, options = {}) => {
  const date = toDate(value);
  if (!date) return '';
  return new Intl.DateTimeFormat('en-US', { ...DEFAULT_DATE_TIME_OPTIONS, ...options }).format(date);
};

export const formatRelativeTime = (value, now = new Date()) => {
  const date = toDate(value);
  if (!date) return '';

  const diffMs = date.getTime() - now.getTime();
  const diffSeconds = Math.round(diffMs / 1000);

  const ranges = [
    { unit: 'year', seconds: 60 * 60 * 24 * 365 },
    { unit: 'month', seconds: 60 * 60 * 24 * 30 },
    { unit: 'day', seconds: 60 * 60 * 24 },
    { unit: 'hour', seconds: 60 * 60 },
    { unit: 'minute', seconds: 60 },
    { unit: 'second', seconds: 1 },
  ];

  const range = ranges.find((rangeItem) => Math.abs(diffSeconds) >= rangeItem.seconds) || ranges[ranges.length - 1];
  const valueInUnit = Math.round(diffSeconds / range.seconds);

  return RELATIVE_TIME_FORMATTER.format(valueInUnit, range.unit);
};
