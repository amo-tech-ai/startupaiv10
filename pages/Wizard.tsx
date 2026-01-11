import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Button } from '../components/Button';
import { WizardStep } from '../types';

export const Wizard: React.FC = () => {
  const navigate = useNavigate();
  const [step, setStep] = useState<WizardStep>(WizardStep.CONTEXT);
  const [formData, setFormData] = useState<any>({
    name: '',
    url: '',
    founders: '',
    businessModel: '',
    competitors: '',
    traction: '',
    fundraisingGoal: '',
    valuation: '',
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const nextStep = () => {
    if (step === WizardStep.REVIEW) {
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
      case WizardStep.CONTEXT:
        return (
          <div className="space-y-6 animate-fadeIn">
            <div>
              <label className="block text-sm font-medium text-stone-700 mb-1">Company Name</label>
              <input 
                type="text" 
                name="name" 
                value={formData.name} 
                onChange={handleChange}
                className="w-full p-3 border border-stone-300 focus:ring-2 focus:ring-stone-500 outline-none transition-all bg-white" 
                placeholder="e.g. Acme Corp"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-stone-700 mb-1">Website URL</label>
              <input 
                type="text" 
                name="url" 
                value={formData.url} 
                onChange={handleChange}
                className="w-full p-3 border border-stone-300 focus:ring-2 focus:ring-stone-500 outline-none transition-all bg-white" 
                placeholder="https://acme.com"
              />
              <p className="text-xs text-stone-400 mt-1">AI will extract info from your site.</p>
            </div>
            <div>
              <label className="block text-sm font-medium text-stone-700 mb-1">Founders & Team</label>
              <textarea 
                name="founders" 
                value={formData.founders} 
                onChange={handleChange}
                className="w-full p-3 border border-stone-300 focus:ring-2 focus:ring-stone-500 outline-none h-24 bg-white" 
                placeholder="List key team members and roles..."
              />
            </div>
          </div>
        );
      case WizardStep.ANALYSIS:
        return (
          <div className="space-y-8 animate-fadeIn text-center py-10">
            <div className="inline-block p-4 rounded-full bg-stone-100 mb-4">
              <svg className="w-12 h-12 text-stone-400 animate-pulse" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19.428 15.428a2 2 0 00-1.022-.547l-2.384-.477a6 6 0 00-3.86.517l-.318.158a6 6 0 01-3.86.517L6.05 15.21a2 2 0 00-1.806.547M8 4h8l-1 1v5.172a2 2 0 00.586 1.414l5 5c1.26 1.26.367 3.414-1.415 3.414H4.828c-1.782 0-2.674-2.154-1.414-3.414l5-5A2 2 0 009 10.172V5L8 4z"></path></svg>
            </div>
            <h3 className="text-xl font-medium text-stone-900">AI Readiness Analysis</h3>
            <p className="text-stone-500 max-w-md mx-auto">We are analyzing your market fit, competitor landscape, and execution risks using Google Search grounding.</p>
            
            <div className="max-w-md mx-auto bg-stone-50 p-6 border border-stone-200 mt-8 text-left">
              <div className="flex justify-between items-center mb-2">
                <span className="text-sm font-semibold text-stone-700">Estimated Readiness Score</span>
                <span className="text-xl font-bold text-stone-900">72/100</span>
              </div>
              <div className="w-full bg-stone-200 h-2 rounded-full overflow-hidden">
                <div className="bg-stone-800 h-full w-[72%]"></div>
              </div>
            </div>
          </div>
        );
      case WizardStep.BUSINESS:
        return (
          <div className="space-y-6 animate-fadeIn">
             <div>
              <label className="block text-sm font-medium text-stone-700 mb-1">Business Model</label>
              <textarea 
                name="businessModel" 
                value={formData.businessModel} 
                onChange={handleChange}
                className="w-full p-3 border border-stone-300 focus:ring-2 focus:ring-stone-500 outline-none h-32 bg-white" 
                placeholder="How do you make money? (e.g. Subscription, Marketplace %)"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-stone-700 mb-1">Key Competitors</label>
              <textarea 
                name="competitors" 
                value={formData.competitors} 
                onChange={handleChange}
                className="w-full p-3 border border-stone-300 focus:ring-2 focus:ring-stone-500 outline-none h-32 bg-white" 
                placeholder="Who else is solving this problem?"
              />
            </div>
          </div>
        );
      case WizardStep.TRACTION:
        return (
          <div className="space-y-6 animate-fadeIn">
            <div>
              <label className="block text-sm font-medium text-stone-700 mb-1">Key Metrics (Traction)</label>
              <textarea 
                name="traction" 
                value={formData.traction} 
                onChange={handleChange}
                className="w-full p-3 border border-stone-300 focus:ring-2 focus:ring-stone-500 outline-none h-40 bg-white" 
                placeholder="e.g. $5k MRR, 1000 WAUs, 3 LOIs signed..."
              />
            </div>
          </div>
        );
      case WizardStep.FUNDING:
         return (
          <div className="space-y-6 animate-fadeIn">
            <div>
              <label className="block text-sm font-medium text-stone-700 mb-1">Fundraising Goal ($)</label>
              <input 
                type="number" 
                name="fundraisingGoal" 
                value={formData.fundraisingGoal} 
                onChange={handleChange}
                className="w-full p-3 border border-stone-300 focus:ring-2 focus:ring-stone-500 outline-none bg-white" 
                placeholder="e.g. 1500000"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-stone-700 mb-1">Target Valuation (Post-Money Cap)</label>
              <input 
                type="number" 
                name="valuation" 
                value={formData.valuation} 
                onChange={handleChange}
                className="w-full p-3 border border-stone-300 focus:ring-2 focus:ring-stone-500 outline-none bg-white" 
                placeholder="e.g. 10000000"
              />
            </div>
          </div>
        );
      case WizardStep.REVIEW:
        return (
          <div className="space-y-6 animate-fadeIn">
            <h3 className="text-lg font-medium text-stone-900">Summary Review</h3>
            <div className="bg-stone-50 p-6 border border-stone-200 space-y-4 text-sm">
              <div className="grid grid-cols-3 gap-4">
                <span className="text-stone-500">Company:</span>
                <span className="col-span-2 font-medium">{formData.name || 'N/A'}</span>
              </div>
              <div className="grid grid-cols-3 gap-4">
                 <span className="text-stone-500">Model:</span>
                 <span className="col-span-2 font-medium">{formData.businessModel || 'N/A'}</span>
              </div>
              <div className="grid grid-cols-3 gap-4">
                 <span className="text-stone-500">Goal:</span>
                 <span className="col-span-2 font-medium">${formData.fundraisingGoal || '0'}</span>
              </div>
            </div>
            <p className="text-stone-500 text-sm">Clicking "Complete" will generate your full Startup Profile and Strategy Documents.</p>
          </div>
        );
      default:
        return <div>Unknown Step</div>;
    }
  };

  const getStepTitle = () => {
    switch(step) {
      case WizardStep.CONTEXT: return "Context & Founders";
      case WizardStep.ANALYSIS: return "AI Analysis";
      case WizardStep.BUSINESS: return "Business & Market";
      case WizardStep.TRACTION: return "Traction & Metrics";
      case WizardStep.FUNDING: return "Funding Goals";
      case WizardStep.REVIEW: return "Review & Confirm";
      default: return "";
    }
  }

  return (
    <div className="max-w-3xl mx-auto">
      <div className="mb-10">
        <div className="flex items-center justify-between mb-4">
           <h1 className="text-3xl font-serif font-medium text-stone-900">{getStepTitle()}</h1>
           <span className="text-sm text-stone-400 font-medium">Step {step} of 6</span>
        </div>
        <div className="w-full bg-stone-200 h-1">
          <div 
            className="bg-stone-900 h-full transition-all duration-500 ease-out" 
            style={{ width: `${(step / 6) * 100}%` }}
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
          {step === WizardStep.REVIEW ? 'Complete Setup' : 'Continue'}
        </Button>
      </div>
    </div>
  );
};