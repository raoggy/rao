'use client';

import { headerTemplates } from '@/lib/templates';

interface TemplateGalleryProps {
  onSelectTemplate: (code: string) => void;
}

export default function TemplateGallery({ onSelectTemplate }: TemplateGalleryProps) {
  return (
    <div className="w-full max-w-7xl mt-16 mb-16">
      <div className="text-center mb-10">
        <h2 className="text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl">Or, Start with a Template</h2>
        <p className="mt-4 text-lg leading-8 text-gray-600">
          Kickstart your project with professionally designed components.
        </p>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {headerTemplates.map((template) => (
          <div key={template.id} className="bg-white rounded-lg shadow-lg p-6 flex flex-col border border-gray-200">
            <h3 className="text-xl font-semibold mb-2 text-gray-900">{template.name}</h3>
            <p className="text-gray-600 mb-4 flex-grow">{template.description}</p>
            <div className="mb-4 p-4 bg-gray-50 rounded-md border overflow-hidden">
                <p className="text-sm text-gray-500 font-mono truncate">{template.code}</p>
            </div>
            <button
              onClick={() => onSelectTemplate(template.code)}
              className="mt-auto px-4 py-2 bg-green-500 text-white rounded-md text-sm font-medium hover:bg-green-600 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-green-500"
            >
              Use This Template
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}
