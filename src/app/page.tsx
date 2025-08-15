'use client';

import { useState } from 'react';
import InputArea from '@/components/InputArea';
import DiffViewer from '@/components/DiffViewer';
import OutputArea from '@/components/OutputArea';
import TemplateGallery from '@/components/TemplateGallery';
import { generateFix, AIFix, GenerateFixParams } from '@/lib/ai';

export default function Home() {
  const [code, setCode] = useState<string>('');
  const [originalCodeForDiff, setOriginalCodeForDiff] = useState<string>('');
  const [aiFix, setAiFix] = useState<AIFix | null>(null);
  const [isLoading, setIsLoading] = useState<boolean>(false);

  const handleGenerateFix = async (intent: GenerateFixParams['intent']) => {
    if (!code.trim()) {
      alert('Please paste your code into the text area before generating a fix.');
      return;
    }
    setIsLoading(true);
    setAiFix(null);
    setOriginalCodeForDiff(code);
    try {
      const result = await generateFix({ code, intent });
      setAiFix(result);
    } catch (error) {
      console.error("Error generating fix:", error);
      alert("An error occurred while generating the fix. Please try again.");
    } finally {
      setIsLoading(false);
    }
  };

  const handleSelectTemplate = (templateCode: string) => {
    setCode(templateCode);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <main className="flex min-h-screen flex-col items-center p-4 sm:p-8 md:p-12 bg-gray-50 text-gray-900">
      <div className="w-full max-w-7xl">
        <header className="text-center mb-8">
          <h1 className="text-4xl font-bold">Prompt Repair & Scaffolding</h1>
          <p className="text-lg text-gray-600 mt-2">Turn messy ideas into clean code.</p>
        </header>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          <div className="flex flex-col gap-8">
            <InputArea
              code={code}
              setCode={setCode}
              onGenerateFix={handleGenerateFix}
              isLoading={isLoading}
            />
          </div>

          <div className="flex flex-col gap-8">
            <DiffViewer
              originalCode={originalCodeForDiff}
              fixedCode={aiFix?.fixedCode}
              isLoading={isLoading}
            />
            <OutputArea
              aiFix={aiFix}
            />
          </div>
        </div>
      </div>

      <TemplateGallery onSelectTemplate={handleSelectTemplate} />

    </main>
  );
}
