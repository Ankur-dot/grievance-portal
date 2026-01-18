
import { GoogleGenAI, Type } from "@google/genai";
import { GrievanceCategory, PriorityLevel, ClassificationResult } from "../types";

const CLASSIFICATION_SCHEMA = {
  type: Type.OBJECT,
  properties: {
    category: {
      type: Type.STRING,
      description: "The department category for the grievance.",
      enum: Object.values(GrievanceCategory),
    },
    priority: {
      type: Type.STRING,
      description: "Priority level based on urgency and impact.",
      enum: Object.values(PriorityLevel),
    },
    sentiment: {
      type: Type.STRING,
      description: "Brief sentiment analysis (e.g., Frustrated, Urgent, Informational).",
    },
    reasoning: {
      type: Type.STRING,
      description: "Short reason for the classification.",
    },
  },
  required: ["category", "priority", "sentiment", "reasoning"],
};

export const classifyGrievance = async (title: string, description: string): Promise<ClassificationResult> => {
  // Fix: Create a new GoogleGenAI instance right before making an API call to ensure it uses the most up-to-date API key from process.env.
  const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
  
  try {
    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: `Classify the following college grievance:
      Title: ${title}
      Description: ${description}`,
      config: {
        responseMimeType: "application/json",
        responseSchema: CLASSIFICATION_SCHEMA,
        systemInstruction: `You are an expert academic administrator. 
        Categorize the grievance into Academics, Hostel, Infrastructure, Finance, Administration, or Others.
        Assign a Priority (Low, Medium, High). 
        Identify the sentiment. 
        Provide a brief reasoning. 
        Focus on identifying urgency keywords like "safety", "emergency", "broken", "failed", "health".`
      },
    });

    const text = response.text || "{}";
    return JSON.parse(text.trim()) as ClassificationResult;
  } catch (error) {
    console.error("Gemini Classification Error:", error);
    // Fallback logic
    return {
      category: GrievanceCategory.OTHERS,
      priority: PriorityLevel.LOW,
      sentiment: "Neutral",
      reasoning: "Automatic classification failed. Defaulted to Others."
    };
  }
};