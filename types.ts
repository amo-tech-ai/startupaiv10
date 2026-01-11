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
  PROFILE = 1,
  READINESS = 2,
  LEAN_CANVAS = 3,
  STRATEGY = 4,
  PITCH_DECK = 5,
  ROADMAP = 6,
  CRM = 7
}

export interface ChatMessage {
  role: 'user' | 'model';
  text: string;
}
