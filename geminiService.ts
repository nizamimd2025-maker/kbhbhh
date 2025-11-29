import { GoogleGenAI } from "@google/genai";

export const generateProductDescription = async (productName: string): Promise<string> => {
  try {
    const apiKey = process.env.API_KEY;
    if (!apiKey) {
      throw new Error("API Key is missing");
    }

    const ai = new GoogleGenAI({ apiKey });
    
    const prompt = `
      Write a luxurious, captivating, and short marketing description (max 2 sentences) for a high-end perfume named "${productName}". 
      Focus on sensory details, elegance, and premium ingredients suitable for an Omani or Middle Eastern luxury market.
    `;

    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: prompt,
      config: {
        maxOutputTokens: 100,
        temperature: 0.8,
      }
    });

    return response.text || "A luxurious fragrance suitable for royalty.";
  } catch (error) {
    console.error("Gemini API Error:", error);
    return "A premium fragrance with exquisite notes.";
  }
};