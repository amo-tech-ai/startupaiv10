import React from 'react';

export const Projects: React.FC = () => {
  return (
    <div className="space-y-6 animate-fadeIn">
      <div className="flex items-center justify-between">
        <h1 className="text-3xl font-serif font-medium text-stone-900">Project Management</h1>
        <button className="bg-stone-900 text-white px-4 py-2 text-sm font-medium hover:bg-stone-800">New Project</button>
      </div>
      <div className="bg-white border border-stone-200 p-8 text-center text-stone-500">
        <p>Kanban boards and timelines will be implemented here (Phase 3).</p>
      </div>
    </div>
  );
};