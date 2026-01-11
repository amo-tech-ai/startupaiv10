export interface StartupProfile {
  name: string;
  industry: string;
  description: string;
  goals: string[];
  challenges: string[];
}

export interface LeanCanvas {
  problem: string;
  solution: string;
  metrics: string;
  valueProp: string;
  advantage: string;
  channels: string;
  segments: string;
  costStructure: string;
  revenueStreams: string;
}

export interface AppState {
  profile: StartupProfile;
  leanCanvas: LeanCanvas;
  currentStep: number;
}

export enum WizardStep {
  CONTEXT = 1,
  ANALYSIS = 2,
  BUSINESS = 3,
  TRACTION = 4,
  FUNDING = 5,
  REVIEW = 6
}

export interface ChatMessage {
  role: 'user' | 'model';
  text: string;
}