import React from 'react';
import { Download } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { formatDateTime } from '@/utils';

const buildReportText = ({ data, title, type }) => {
  const summary = data?.summary || {};
  const vulnerabilities = data?.vulnerabilities || [];
  const createdAt = formatDateTime(new Date().toISOString());

  return [
    title,
    `Report type: ${type}`,
    `Generated: ${createdAt}`,
    '',
    'Summary:',
    `- Critical: ${summary.critical || 0}`,
    `- High: ${summary.high || 0}`,
    `- Medium: ${summary.medium || 0}`,
    `- Low: ${summary.low || 0}`,
    `- Total: ${summary.total || 0}`,
    '',
    'Findings:',
    vulnerabilities.length
      ? vulnerabilities.map((finding, idx) => `#${idx + 1} ${finding.title || 'Finding'} (${finding.severity || 'unknown'})`).join('\n')
      : 'No findings included in this report.',
    ''
  ].join('\n');
};

export default function ReportGenerator({ data, title = 'Security Report', type = 'general' }) {
  const handleDownload = () => {
    if (typeof window === 'undefined') return;

    const content = buildReportText({ data, title, type });
    const blob = new Blob([content], { type: 'text/plain;charset=utf-8' });
    const url = window.URL.createObjectURL(blob);

    const link = document.createElement('a');
    link.href = url;
    link.download = `${title.toLowerCase().replace(/[^a-z0-9]+/g, '-')}.txt`;
    link.click();

    window.URL.revokeObjectURL(url);
  };

  return (
    <Button onClick={handleDownload} className="bg-cyan-400 hover:bg-cyan-300 text-slate-950">
      <Download className="h-4 w-4 mr-2" />
      Download Report
    </Button>
  );
}
