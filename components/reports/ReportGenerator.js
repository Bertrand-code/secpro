import React from 'react';
import { FileText, Download } from 'lucide-react';
import { Button } from '@/components/ui/button';

export default function ReportGenerator({ onGenerate }) {
  return (
    <div className="rounded-lg border border-gray-700 bg-gray-800/50 p-6">
      <div className="flex items-start justify-between gap-4">
        <div>
          <div className="flex items-center gap-2 text-white">
            <FileText className="h-5 w-5 text-red-500" />
            <h3 className="text-lg font-semibold">Report Generator</h3>
          </div>
          <p className="mt-2 text-sm text-gray-400">
            Compile scan results, findings, and remediation guidance into a shareable report.
          </p>
        </div>
        <Button onClick={onGenerate} className="bg-red-600 hover:bg-red-700 text-white">
          <Download className="mr-2 h-4 w-4" />
          Generate
        </Button>
      </div>
    </div>
  );
}
