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

const mockAssistantResponse =
  'Here is a quick recommendation: prioritize input validation, enforce MFA, and run continuous dependency scanning to reduce risk.';

export default function handler(req, res) {
  if (req.method !== 'POST') {
    res.status(405).json({ error: 'Method not allowed' });
    return;
  }

  const { prompt, response_json_schema } = req.body || {};

  if (response_json_schema?.properties?.vulnerabilities) {
    res.status(200).json(mockScanResponse());
    return;
  }

  if (response_json_schema?.properties?.threat_level) {
    res.status(200).json(mockThreatResponse((prompt || '').slice(0, 32)));
    return;
  }

  res.status(200).json(mockAssistantResponse);
}
