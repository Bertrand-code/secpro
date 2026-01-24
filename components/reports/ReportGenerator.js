import React from 'react';
import { FileText, Download } from 'lucide-react';
import { Button } from '@/components/ui/button';

const toSlug = (value) =>
  value
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');

const downloadJson = (payload, fileName) => {
  const blob = new Blob([JSON.stringify(payload, null, 2)], { type: 'application/json' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = fileName;
  link.click();
  URL.revokeObjectURL(url);
};

export default function ReportGenerator({ data, title = 'Security Report', type = 'general', onGenerate }) {
  const handleGenerate = () => {
    if (onGenerate) {
      onGenerate({ data, title, type });
      return;
    }

    const payload = {
      title,
      type,
      generatedAt: new Date().toISOString(),
      data,
    };

    const fileName = `${toSlug(title) || 'security-report'}.json`;
    downloadJson(payload, fileName);
  };

  return (
    <div className="rounded-lg border border-gray-700 bg-gray-800/50 p-6">
      <div className="flex items-start justify-between gap-4">
        <div>
          <div className="flex items-center gap-2 text-white">
            <FileText className="h-5 w-5 text-red-500" />
            <h3 className="text-lg font-semibold">Report Generator</h3>
          </div>
          <p className="mt-2 text-sm text-gray-400">
            {title} — compile findings and remediation guidance into a shareable report.
          </p>
        </div>
        <Button onClick={handleGenerate} className="bg-red-600 hover:bg-red-700 text-white">
          <Download className="mr-2 h-4 w-4" />
          Generate
        </Button>
      </div>
    </div>
  );
}
