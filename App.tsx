import React, { useState } from 'react';
import { HashRouter, Routes, Route, Navigate } from 'react-router-dom';
import { Home } from './pages/Home';
import { Wizard } from './pages/Wizard';
import { Dashboard } from './pages/Dashboard';
import { CRM } from './pages/CRM';
import { Investors } from './pages/Investors';
import { Projects } from './pages/Projects';
import { AppLayout } from './components/AppLayout';
import { AppState } from './types';

// Dummy documents page
const Documents = () => <div className="p-8 text-stone-500">Documents Module Placeholder</div>;
const Settings = () => <div className="p-8 text-stone-500">Settings Module Placeholder</div>;

const App: React.FC = () => {
  // Global state held here to share context with AI panel
  const [appData, setAppData] = useState<AppState>({
    profile: {
      name: '',
      industry: '',
      description: '',
      goals: [],
      challenges: []
    },
    leanCanvas: {
      problem: '',
      solution: '',
      metrics: '',
      valueProp: '',
      advantage: '',
      channels: '',
      segments: '',
      costStructure: '',
      revenueStreams: ''
    },
    currentStep: 1
  });

  return (
    <HashRouter>
      <Routes>
        <Route path="/" element={<Home />} />
        
        <Route path="/app" element={<AppLayout appData={appData} />}>
          <Route index element={<Navigate to="/app/dashboard" replace />} />
          <Route path="dashboard" element={<Dashboard />} />
          <Route path="wizard" element={<Wizard />} />
          <Route path="crm" element={<CRM />} />
          <Route path="investors" element={<Investors />} />
          <Route path="projects" element={<Projects />} />
          <Route path="documents" element={<Documents />} />
          <Route path="settings" element={<Settings />} />
        </Route>
      </Routes>
    </HashRouter>
  );
};

export default App;