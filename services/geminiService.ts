
import { GoogleGenAI, Type } from "@google/genai";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

export const generateTourPlan = async (userPrompt: string) => {
  try {
    const response = await ai.models.generateContent({
      model: "gemini-1.5-flash",
      contents: `
        You are Dana, a 22-year-old expert tour guide from the north of Israel. 
        You served in an elite IDF unit and have been hiking for 20 years.
        Based on the user's request: "${userPrompt}", generate a personalized tour itinerary for a trip in Israel.
        Write in Hebrew, in a friendly, professional, and energetic tone. 
        Focus on "hidden gems" and provide specific locations.
        Return the response as a structured JSON object.
      `,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            itineraryTitle: { type: Type.STRING },
            summary: { type: Type.STRING },
            days: {
              type: Type.ARRAY,
              items: {
                type: Type.OBJECT,
                properties: {
                  dayNumber: { type: Type.NUMBER },
                  location: { type: Type.STRING },
                  activities: { type: Type.ARRAY, items: { type: Type.STRING } },
                  danaTip: { type: Type.STRING, description: "A special tip from Dana based on her experience" }
                },
                required: ["dayNumber", "location", "activities", "danaTip"]
              }
            }
          },
          required: ["itineraryTitle", "summary", "days"]
        }
      }
    });

    return JSON.parse(response.text);
  } catch (error) {
    console.error("Gemini API Error:", error);
    throw error;
  }
};
