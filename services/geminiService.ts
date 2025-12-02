import { GoogleGenAI, Type } from "@google/genai";
import { FormData, PresentationSchema, SlideSchema } from "../types";

// Note: In a real production app, these calls would likely be proxied through a backend 
// to keep the API key hidden. For this environment, we use the env var directly.
const getClient = () => {
  const apiKey = process.env.API_KEY;
  if (!apiKey) {
    throw new Error("API Key not found in environment variables");
  }
  return new GoogleGenAI({ apiKey });
};

// Specialized client for Image Generation (Nano Banana)
const getImageClient = () => {
  // Check for specific Nano Banana key, fallback to standard key
  const apiKey = process.env.NANO_BANANA_API_KEY || process.env.API_KEY;
  if (!apiKey) {
    throw new Error("API Key not found in environment variables");
  }
  return new GoogleGenAI({ apiKey });
};

export const generatePresentationStructure = async (data: FormData): Promise<PresentationSchema> => {
  const ai = getClient();
  
  const prompt = `
    You are an expert presentation designer. Create a PowerPoint presentation structure based on the following input.
    
    SOURCE CONTENT:
    "${data.sourceText.slice(0, 10000)}" 
    (Content truncated if too long)

    REQUIREMENTS:
    - Purpose: ${data.purpose}
    - Audience: ${data.audience}
    - Tone: ${data.tone}
    - Target Slide Count: ${data.slideCount}
    - Include Speaker Notes: ${data.includeNotes}
    - Generate Image Descriptions: ${data.useImages}

    OUTPUT INSTRUCTIONS:
    - Return strictly valid JSON matching the schema.
    - Create exactly ${data.slideCount} slides.
    - If "Generate Image Descriptions" is true, provide a vivid, descriptive "imageDescription" for visual slides that would be suitable for an AI image generator. If false, leave it empty.
    - Ensure the "layout" property is one of: 'title', 'title-and-content', 'section-header', 'two-content'.
    - The first slide MUST be a 'title' layout.
  `;

  // Define the schema for structured output
  const response = await ai.models.generateContent({
    model: 'gemini-2.5-flash',
    contents: prompt,
    config: {
      responseMimeType: "application/json",
      responseSchema: {
        type: Type.OBJECT,
        properties: {
          title: { type: Type.STRING, description: "Main title of the presentation" },
          subtitle: { type: Type.STRING, description: "Subtitle or tagline" },
          slides: {
            type: Type.ARRAY,
            items: {
              type: Type.OBJECT,
              properties: {
                title: { type: Type.STRING },
                layout: { type: Type.STRING, enum: ['title', 'title-and-content', 'section-header', 'two-content'] },
                bullets: { type: Type.ARRAY, items: { type: Type.STRING } },
                speakerNotes: { type: Type.STRING },
                imageDescription: { type: Type.STRING, nullable: true },
              },
              required: ['title', 'layout', 'bullets']
            }
          }
        },
        required: ['title', 'subtitle', 'slides']
      }
    }
  });

  const text = response.text;
  if (!text) throw new Error("No response from Gemini");

  try {
    return JSON.parse(text) as PresentationSchema;
  } catch (e) {
    console.error("Failed to parse JSON", e);
    throw new Error("Invalid JSON format returned by AI");
  }
};

export const generateSlideImage = async (imageDescription: string): Promise<string | null> => {
  if (!imageDescription) return null;
  
  // Use the image-specific client/key
  const ai = getImageClient();
  
  try {
    // Using 'gemini-2.5-flash-image' (nano banana) as requested for image generation tasks
    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash-image', 
      contents: {
        parts: [
          { text: `Create a professional, high-quality presentation illustration: ${imageDescription}. Flat vector art style, clean, corporate, minimal background.` }
        ]
      },
      config: {
        // Nano banana models do not support responseMimeType or responseSchema
      }
    });

    // Iterate through parts to find the image
    if (response.candidates?.[0]?.content?.parts) {
      for (const part of response.candidates[0].content.parts) {
        if (part.inlineData && part.inlineData.data) {
          // Return data URI format
          return `data:${part.inlineData.mimeType};base64,${part.inlineData.data}`;
        }
      }
    }
    return null;
  } catch (error) {
    console.warn("Image generation failed for prompt:", imageDescription, error);
    // Fail gracefully without crashing the whole process
    return null;
  }
};