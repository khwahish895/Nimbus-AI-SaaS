import { GoogleGenAI } from "@google/genai";

// Initialization with lazy loading for API key safety
let genAI: GoogleGenAI | null = null;

const getGenAI = () => {
  if (!genAI) {
    const apiKey = process.env.GEMINI_API_KEY;
    if (!apiKey) {
      throw new Error("GEMINI_API_KEY is not defined");
    }
    genAI = new GoogleGenAI({ apiKey });
  }
  return genAI;
};

export async function generateAIContent(modelName: string, prompt: string, systemInstruction?: string) {
  const ai = getGenAI();
  
  try {
    const response = await ai.models.generateContent({
      model: modelName,
      contents: prompt,
      config: systemInstruction ? { systemInstruction } : undefined,
    });

    return response.text;
  } catch (error) {
    console.error("Gemini API Error:", error);
    throw error;
  }
}
