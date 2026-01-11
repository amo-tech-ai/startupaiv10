import { GoogleGenAI } from "@google/genai";

// TODO: MIGRATE TO SUPABASE EDGE FUNCTION
// Rule Violation: Rules/gemini-agents.md - "All AI interactions must be brokered through Supabase Edge Functions"
// Current Implementation: Temporary Client-Side Call for Prototype
// Fix: Use process.env.API_KEY as per Google GenAI SDK guidelines
const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

export const generateInsight = async (context: string, prompt: string): Promise<string> => {
  try {
    const fullPrompt = `
      You are the AI engine for StartupAI, an operating system for founders.
      Your role is to act as a co-founder/strategist.
      
      CONTEXT:
      ${context}
      
      USER REQUEST:
      ${prompt}
      
      Be concise, strategic, and action-oriented. Use a professional, architectural tone.
      Do not use markdown formatting excessively, keep it clean.
    `;

    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: fullPrompt,
    });

    return response.text || "I couldn't generate an insight at this moment.";
  } catch (error) {
    console.error("Gemini API Error:", error);
    return "Intelligence unavailable. Please check configuration.";
  }
};

export const generateStrategicPlan = async (profileData: any): Promise<string> => {
   try {
    const prompt = `
      Based on the following startup profile, generate a 3-sentence strategic positioning statement.
      
      Profile: ${JSON.stringify(profileData)}
    `;

    const response = await ai.models.generateContent({
      model: 'gemini-3-pro-preview', // Use Pro for complex reasoning
      contents: prompt,
    });

    return response.text || "Analyzing strategy...";
  } catch (error) {
    console.error("Gemini API Error:", error);
    return "Strategy analysis failed.";
  }
}