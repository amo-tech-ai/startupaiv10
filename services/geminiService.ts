import { GoogleGenAI } from "@google/genai";

const apiKey = process.env.API_KEY || '';
const ai = new GoogleGenAI({ apiKey });

export const generateInsight = async (context: string, prompt: string): Promise<string> => {
  try {
    const model = 'gemini-3-flash-preview';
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
      model,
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
    const model = 'gemini-3-pro-preview'; // Use Pro for complex reasoning
    const prompt = `
      Based on the following startup profile, generate a 3-sentence strategic positioning statement.
      
      Profile: ${JSON.stringify(profileData)}
    `;

    const response = await ai.models.generateContent({
      model,
      contents: prompt,
    });

    return response.text || "Analyzing strategy...";
  } catch (error) {
    console.error("Gemini API Error:", error);
    return "Strategy analysis failed.";
  }
}
