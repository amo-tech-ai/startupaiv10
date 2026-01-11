import React from 'react';

export const Investors: React.FC = () => {
  return (
    <div className="space-y-6 animate-fadeIn">
      <div className="flex items-center justify-between">
        <h1 className="text-3xl font-serif font-medium text-stone-900">Investor Matching</h1>
        <button className="bg-stone-900 text-white px-4 py-2 text-sm font-medium hover:bg-stone-800">Browse Directory</button>
      </div>
      <div className="bg-white border border-stone-200 p-8 text-center text-stone-500">
        <p>Investor directory and matching logic will be implemented here (Phase 2).</p>
      </div>
    </div>
  );
};