const PAGE_ROUTES = {
  Home: '/',
  CodeScanner: '/code-scanner',
  ThreatIntelligence: '/threat-intelligence',
  AutoRemediation: '/auto-remediation',
  SecurityTraining: '/security-training',
  ReportCenter: '/report-center',
  CourseLab: '/course-lab',
  DefensiveDashboard: '/defensive-dashboard',
  OffensiveDashboard: '/offensive-dashboard',
  AdminDashboard: '/admin-dashboard',
  AdminNotepad: '/admin-notepad',
  UserManagement: '/user-management',
  SecurityDocumentation: '/security-documentation',
  ApiSecurity: '/api-security',
  CiCdIntegration: '/cicd-integration',
  AiAssistant: '/ai-assistant'
};

export const createPageUrl = (page) => {
  if (!page) return '/';
  if (page.startsWith('/')) return page;
  if (page.startsWith('#')) return page;

  const normalized = page.replace(/\s+/g, '');
  const route =
    PAGE_ROUTES[normalized] ||
    PAGE_ROUTES[normalized.toLowerCase()] ||
    PAGE_ROUTES[normalized.charAt(0).toUpperCase() + normalized.slice(1)];

  return route || `/${normalized}`;
};

export const formatDateTime = (dateInput) => {
  const date = new Date(dateInput);
  if (Number.isNaN(date.getTime())) {
    return '';
  }

  return new Intl.DateTimeFormat('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
    hour: 'numeric',
    minute: '2-digit'
  }).format(date);
};

export const formatRelativeTime = (dateInput) => {
  const date = new Date(dateInput);
  if (Number.isNaN(date.getTime())) {
    return '';
  }

  const diffMs = Date.now() - date.getTime();
  if (diffMs < 60000) {
    return 'just now';
  }

  const minutes = Math.floor(diffMs / 60000);
  if (minutes < 60) {
    return `${minutes}m ago`;
  }

  const hours = Math.floor(minutes / 60);
  if (hours < 24) {
    return `${hours}h ago`;
  }

  const days = Math.floor(hours / 24);
  return `${days}d ago`;
};

export const cn = (...classes) => classes.filter(Boolean).join(' ');
