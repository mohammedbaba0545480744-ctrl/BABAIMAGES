
import { GoogleGenAI, Type } from "@google/genai";
import { EmailState } from "../types";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

export async function generateEmailContent(prompt: string): Promise<Partial<EmailState>> {
  const response = await ai.models.generateContent({
    model: "gemini-3-flash-preview",
    contents: `Generate marketing email content based on this request: "${prompt}". Return as JSON.`,
    config: {
      responseMimeType: "application/json",
      responseSchema: {
        type: Type.OBJECT,
        properties: {
          subject: { type: Type.STRING },
          headline: { type: Type.STRING },
          body: { type: Type.STRING },
          buttonText: { type: Type.STRING },
          footerText: { type: Type.STRING },
          suggestedButtonColor: { type: Type.STRING, description: "Hex code" },
          suggestedBackgroundColor: { type: Type.STRING, description: "Hex code" },
          imagePrompt: { type: Type.STRING, description: "A detailed visual prompt for a hero image based on this email context." }
        },
        required: ["subject", "headline", "body", "buttonText", "footerText", "imagePrompt"]
      },
    },
  });

  const data = JSON.parse(response.text || "{}");
  return data;
}

export async function generateHeroImage(visualPrompt: string): Promise<string> {
  const response = await ai.models.generateContent({
    model: 'gemini-2.5-flash-image',
    contents: {
      parts: [
        {
          text: `A high-quality, professional marketing hero banner for an email. Style: Modern, clean, professional. Subject: ${visualPrompt}`,
        },
      ],
    },
    config: {
      imageConfig: {
        aspectRatio: "16:9",
      },
    },
  });

  for (const part of response.candidates?.[0]?.content?.parts || []) {
    if (part.inlineData) {
      return `data:image/png;base64,${part.inlineData.data}`;
    }
  }

  throw new Error("No image data returned from Gemini");
}
