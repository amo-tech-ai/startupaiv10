import React, { useState } from 'react';
import { useNavigate, useOutletContext } from 'react-router-dom';
import { Button } from '../components/Button';
import { AppState, WizardStep } from '../types';

export const Wizard: React.FC = () => {
  const navigate = useNavigate();
  // In a real app, this would update the global state context
  // Here we simulate local state for the UI demo
  const [step, setStep] = useState<WizardStep>(WizardStep.PROFILE);
  const [formData, setFormData] = useState<any>({
    name: '',
    industry: '',
    description: '',
    problem: '',
    solution: '',
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const nextStep = () => {
    if (step === WizardStep.CRM) {
      navigate('/app/dashboard');
    } else {
      setStep(prev => prev + 1);
    }
  };

  const prevStep = () => {
    if (step > 1) setStep(prev => prev - 1);
  };

  const renderStepContent = () => {
    switch(step) {
      case WizardStep.PROFILE:
        return (
          <div className="space-y-6 animate-fadeIn">
            <div>
              <label className="block text-sm font-medium text-stone-700 mb-1">Startup Name</label>
              <input 
                type="text" 
                name="name" 
                value={formData.name} 
                onChange={handleChange}
                className="w-full p-3 border border-stone-300 focus:ring-2 focus:ring-stone-500 focus:border-stone-500 outline-none transition-all bg-white" 
                placeholder="e.g. Acme Corp"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-stone-700 mb-1">Industry</label>
              <input 
                type="text" 
                name="industry" 
                value={formData.industry} 
                onChange={handleChange}
                className="w-full p-3 border border-stone-300 focus:ring-2 focus:ring-stone-500 focus:border-stone-500 outline-none transition-all bg-white" 
                placeholder="e.g. SaaS, Biotech, Fintech"
              />
            </div>
             <div>
              <label className="block text-sm font-medium text-stone-700 mb-1">One-liner Description</label>
              <textarea 
                name="description" 
                value={formData.description} 
                onChange={handleChange}
                className="w-full p-3 border border-stone-300 focus:ring-2 focus:ring-stone-500 focus:border-stone-500 outline-none transition-all bg-white h-32 resize-none" 
                placeholder="What does your company do?"
              />
            </div>
          </div>
        );
      case WizardStep.LEAN_CANVAS:
        return (
           <div className="grid grid-cols-2 gap-6 animate-fadeIn">
             <div className="col-span-2 p-4 bg-stone-100 border border-stone-200 text-sm text-stone-600 italic">
               AI is analyzing your profile to suggest canvas blocks...
             </div>
             <div>
              <label className="block text-sm font-medium text-stone-700 mb-1">Top 3 Problems</label>
              <textarea 
                name="problem" 
                value={formData.problem} 
                onChange={handleChange}
                className="w-full p-3 border border-stone-300 focus:ring-2 focus:ring-stone-500 outline-none h-40 bg-white" 
                placeholder="List top 3 problems..."
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-stone-700 mb-1">Solution</label>
              <textarea 
                name="solution" 
                value={formData.solution} 
                onChange={handleChange}
                className="w-full p-3 border border-stone-300 focus:ring-2 focus:ring-stone-500 outline-none h-40 bg-white" 
                placeholder="Outline your solution..."
              />
            </div>
           </div>
        );
      default:
        return (
          <div className="text-center py-20 text-stone-500 animate-fadeIn">
            <p>Step {step} Content Placeholder</p>
            <p className="text-sm mt-2">AI Generator Standing By</p>
          </div>
        );
    }
  };

  const getStepTitle = () => {
    switch(step) {
      case WizardStep.PROFILE: return "Startup Profile";
      case WizardStep.READINESS: return "Readiness Assessment";
      case WizardStep.LEAN_CANVAS: return "Lean Canvas";
      case WizardStep.STRATEGY: return "Strategy & Positioning";
      case WizardStep.PITCH_DECK: return "Pitch Deck Draft";
      case WizardStep.ROADMAP: return "Execution Roadmap";
      case WizardStep.CRM: return "CRM Setup";
      default: return "";
    }
  }

  return (
    <div className="max-w-3xl mx-auto">
      <div className="mb-10">
        <div className="flex items-center justify-between mb-4">
           <h1 className="text-3xl font-serif font-medium text-stone-900">{getStepTitle()}</h1>
           <span className="text-sm text-stone-400 font-medium">Step {step} of 7</span>
        </div>
        <div className="w-full bg-stone-200 h-1">
          <div 
            className="bg-stone-900 h-full transition-all duration-500 ease-out" 
            style={{ width: `${(step / 7) * 100}%` }}
          ></div>
        </div>
      </div>

      <div className="bg-white border border-stone-200 p-8 shadow-sm min-h-[400px]">
        {renderStepContent()}
      </div>

      <div className="flex justify-between mt-8">
        <Button 
          variant="secondary" 
          onClick={prevStep} 
          disabled={step === 1}
        >
          Back
        </Button>
        <Button onClick={nextStep}>
          {step === WizardStep.CRM ? 'Launch Dashboard' : 'Continue'}
        </Button>
      </div>
    </div>
  );
};