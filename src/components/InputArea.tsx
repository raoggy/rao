'use client';

import { GenerateFixParams } from "@/lib/ai";

interface InputAreaProps {
  code: string;
  setCode: (code: string) => void;
  onGenerateFix: (intent: GenerateFixParams['intent']) => void;
  isLoading: boolean;
}

export default function InputArea({ code, setCode, onGenerateFix, isLoading }: InputAreaProps) {

  const intents: GenerateFixParams['intent'][] = ['Fix Header', 'Fix Footer', 'Build Nav Menu'];

  return (
    <div className="p-6 bg-white rounded-lg shadow-md">
      <h2 className="text-2xl font-semibold mb-4">1. Provide Your Intent</h2>
      <div className="flex flex-col gap-4">
        <div>
          <label htmlFor="prompt" className="block text-sm font-medium text-gray-700 mb-1">Text Prompt (Optional)</label>
          <textarea
            id="prompt"
            rows={3}
            className="w-full p-2 border border-gray-300 rounded-md shadow-sm focus:ring-blue-500 focus:border-blue-500 disabled:bg-gray-100"
            placeholder="e.g., 'Fix the alignment on my header' or 'Make this look more modern'"
            disabled={isLoading}
          />
        </div>
        <div>
          <label htmlFor="code" className="block text-sm font-medium text-gray-700 mb-1">Paste Your Code</label>
          <textarea
            id="code"
            rows={8}
            className="w-full p-2 border border-gray-300 rounded-md shadow-sm font-mono text-sm focus:ring-blue-500 focus:border-blue-500 disabled:bg-gray-100"
            placeholder="<header>...</header>"
            value={code}
            onChange={(e) => setCode(e.target.value)}
            disabled={isLoading}
          />
        </div>
        <div>
          <label htmlFor="screenshot" className="block text-sm font-medium text-gray-700 mb-1">Upload Screenshot (Optional)</label>
          <input
            type="file"
            id="screenshot"
            className="w-full text-sm text-gray-500 file:mr-4 file:py-2 file:px-4 file:rounded-full file:border-0 file:text-sm file:font-semibold file:bg-blue-50 file:text-blue-700 hover:file:bg-blue-100 disabled:opacity-50"
            disabled={isLoading}
          />
        </div>
        <div>
            <h3 className="text-lg font-medium text-gray-800 mb-2">Select an action</h3>
            <div className="flex flex-wrap gap-2">
                {intents.map(intent => (
                    <button
                        key={intent}
                        onClick={() => onGenerateFix(intent)}
                        disabled={isLoading}
                        className="px-4 py-2 bg-blue-500 text-white rounded-full text-sm font-medium hover:bg-blue-600 disabled:bg-blue-300 disabled:cursor-not-allowed"
                    >
                      {isLoading ? 'Generating...' : intent}
                    </button>
                ))}
            </div>
        </div>
      </div>
    </div>
  );
}
