'use client';
import { useState } from 'react';
import { AIFix } from "@/lib/ai";

interface OutputAreaProps {
  aiFix: AIFix | null;
}

export default function OutputArea({ aiFix }: OutputAreaProps) {
  const [copied, setCopied] = useState(false);

  const handleCopy = () => {
    if (!aiFix?.fixedCode) return;
    navigator.clipboard.writeText(aiFix.fixedCode).then(() => {
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }).catch(err => {
      console.error('Failed to copy text: ', err);
      alert('Failed to copy text.');
    });
  };

  if (!aiFix) {
    return (
        <div className="p-6 bg-white rounded-lg shadow-md min-h-[200px]">
            <h2 className="text-2xl font-semibold mb-4">3. Apply & Test</h2>
            <div className="flex items-center justify-center h-full">
                <p className="text-gray-500">The final code and test checklist will appear here.</p>
            </div>
        </div>
    );
  }

  return (
    <div className="p-6 bg-white rounded-lg shadow-md">
      <h2 className="text-2xl font-semibold mb-4">3. Apply & Test</h2>
      <div>
        <h3 className="text-lg font-medium mb-2">Copy-Pasteable Code</h3>
        <div className="relative">
            <pre className="bg-gray-900 text-white p-4 rounded-md overflow-x-auto text-sm">
                <code>{aiFix.fixedCode}</code>
            </pre>
            <button
              onClick={handleCopy}
              className="absolute top-2 right-2 px-3 py-1 bg-gray-700 text-white rounded-md text-xs hover:bg-gray-600 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-gray-900 focus:ring-white"
            >
              {copied ? 'Copied!' : 'Copy'}
            </button>
        </div>
      </div>
      <div className="mt-6">
        <h3 className="text-lg font-medium mb-2">Test Checklist</h3>
        <ul className="list-disc list-inside space-y-1 text-gray-700">
            {aiFix.testChecklist.map((item, index) => (
              <li key={index}>{item}</li>
            ))}
        </ul>
      </div>
    </div>
  );
}
