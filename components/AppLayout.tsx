import React from 'react';
import { Outlet } from 'react-router-dom';
import { Sidebar } from './Sidebar';
import { IntelligencePanel } from './IntelligencePanel';
import { AppState } from '../types';

interface AppLayoutProps {
  appData: AppState;
}

export const AppLayout: React.FC<AppLayoutProps> = ({ appData }) => {
  return (
    <div className="flex h-screen w-screen overflow-hidden bg-white text-stone-900 font-sans">
      <Sidebar />
      
      <main className="flex-1 flex flex-col min-w-0 overflow-hidden bg-stone-50 relative">
        <div className="flex-1 overflow-y-auto p-8 scroll-smooth">
          <div className="max-w-5xl mx-auto w-full">
            <Outlet context={appData} />
          </div>
        </div>
      </main>

      <IntelligencePanel contextData={appData} />
    </div>
  );
};