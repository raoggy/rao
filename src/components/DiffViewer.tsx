interface DiffViewerProps {
  originalCode: string;
  fixedCode?: string;
  isLoading: boolean;
}

export default function DiffViewer({ originalCode, fixedCode, isLoading }: DiffViewerProps) {

  const renderContent = () => {
    if (isLoading) {
      return (
        <div className="flex items-center justify-center h-full">
          <p className="text-gray-500 animate-pulse">Generating fix...</p>
        </div>
      );
    }

    if (!originalCode) {
      return (
        <div className="flex items-center justify-center h-full">
          <p className="text-gray-500">Enter your code and select a fix to see a preview.</p>
        </div>
      );
    }

    return (
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div>
          <h3 className="text-lg font-medium mb-2 text-gray-800">Before</h3>
          <pre className="bg-gray-100 p-4 rounded-md overflow-x-auto text-sm h-full">
            <code>{originalCode}</code>
          </pre>
        </div>
        <div>
          <h3 className="text-lg font-medium mb-2 text-green-700">After (Suggested Fix)</h3>
          <pre className="bg-green-50 p-4 rounded-md overflow-x-auto text-sm border border-green-200 h-full">
            <code>{fixedCode || '// Your fix will appear here'}</code>
          </pre>
        </div>
      </div>
    );
  };

  return (
    <div className="p-6 bg-white rounded-lg shadow-md min-h-[400px]">
      <h2 className="text-2xl font-semibold mb-4">2. Review the Fix</h2>
      <div className="h-full">
        {renderContent()}
      </div>
    </div>
  );
}
