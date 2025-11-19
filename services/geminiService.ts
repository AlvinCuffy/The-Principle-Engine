import { GoogleGenAI, Type, Schema } from "@google/genai";
import { PrincipleData, CategoryData } from "../types";

// Define the expected JSON schema for the Principle Answer
const principleSchema: Schema = {
  type: Type.OBJECT,
  properties: {
    title: {
      type: Type.STRING,
      description: "A rephrased, compelling title of the user's query in quotes.",
    },
    userContext: {
      type: Type.STRING,
      description: "A fictionalized or inferred context line, e.g., 'Submitted by: [Name], [Age], [Location]'.",
    },
    shortAnswer: {
      type: Type.STRING,
      description: "A direct, empathetic, and biblically sound short answer (2-3 sentences).",
    },
    scriptures: {
      type: Type.ARRAY,
      description: "List of 2-3 relevant bible verses.",
      items: {
        type: Type.OBJECT,
        properties: {
          text: { type: Type.STRING, description: "The verse text." },
          reference: { type: Type.STRING, description: "Book Chapter:Verse" },
          note: { type: Type.STRING, description: "Optional context or clarification." },
        },
        required: ["text", "reference"],
      },
    },
    tags: {
      type: Type.ARRAY,
      description: "2-3 Theological principle tags.",
      items: { type: Type.STRING },
    },
    domains: {
      type: Type.ARRAY,
      description: "2-3 Life domains (e.g. Marriage, Finances, Work).",
      items: { type: Type.STRING },
    },
    actionItems: {
      type: Type.ARRAY,
      description: "3 immediate, practical things the user can do today.",
      items: { type: Type.STRING },
    },
    sevenDayPlan: {
      type: Type.ARRAY,
      description: "7 distinct steps for a 7-day plan.",
      items: { type: Type.STRING },
    },
    boundary: {
      type: Type.STRING,
      description: "A closing spiritual boundary or call to prayer/stillness.",
    },
  },
  required: ["title", "userContext", "shortAnswer", "scriptures", "tags", "domains", "actionItems", "sevenDayPlan", "boundary"],
};

// Define schema for Category Page
const categorySchema: Schema = {
  type: Type.OBJECT,
  properties: {
    topic: { type: Type.STRING, description: "The main topic name (e.g. Marriage)." },
    description: { type: Type.STRING, description: "A 2-sentence biblical overview of this topic." },
    items: {
      type: Type.ARRAY,
      description: "List of 6-8 items mixed between Questions and Principles related to the topic.",
      items: {
        type: Type.OBJECT,
        properties: {
          id: { type: Type.STRING, description: "Unique ID." },
          type: { type: Type.STRING, enum: ["question", "principle"] },
          title: { type: Type.STRING, description: "The question text or principle name." },
          preview: { type: Type.STRING, description: "A short 1-sentence preview of the answer or concept." },
          tags: { type: Type.ARRAY, items: { type: Type.STRING } }
        },
        required: ["id", "type", "title", "preview", "tags"]
      }
    }
  },
  required: ["topic", "description", "items"]
};

export const generatePrincipleAdvice = async (query: string): Promise<PrincipleData> => {
  if (!process.env.API_KEY) throw new Error("API Key missing");
  const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

  try {
    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: `You are a wise, compassionate, and biblically grounded counselor. 
      The user is asking a difficult life question. 
      Analyze their query and provide a structured response based on biblical principles.
      
      Query: "${query}"
      
      Ensure the tone is gracious yet truth-filled. 
      The "shortAnswer" should start with a clear affirmation or negation.`,
      config: {
        responseMimeType: "application/json",
        responseSchema: principleSchema,
      },
    });

    const text = response.text;
    if (!text) throw new Error("Empty response from Gemini");
    return JSON.parse(text) as PrincipleData;
  } catch (error) {
    console.error("Gemini API Error (Advice):", error);
    throw error;
  }
};

export const generateCategoryContent = async (topic: string): Promise<CategoryData> => {
  if (!process.env.API_KEY) throw new Error("API Key missing");
  const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

  try {
    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: `You are a curator of biblical wisdom. The user is interested in the topic: "${topic}".
      Generate a list of common questions people ask about this topic, and key biblical principles that govern it.
      
      Provide 4 specific questions people might ask (type: 'question').
      Provide 4 timeless principles or theological truths about this topic (type: 'principle').
      
      Ensure the titles are engaging.
      `,
      config: {
        responseMimeType: "application/json",
        responseSchema: categorySchema,
      },
    });

    const text = response.text;
    if (!text) throw new Error("Empty response from Gemini");
    return JSON.parse(text) as CategoryData;
  } catch (error) {
    console.error("Gemini API Error (Category):", error);
    throw error;
  }
};
