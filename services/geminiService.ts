import { GoogleGenAI } from "@google/genai";
import { AspectRatio, BannerSize } from "../types";

const fileToBase64 = (file: File): Promise<string> => {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => {
      const result = reader.result as string;
      // Remove data URL prefix (e.g., "data:image/jpeg;base64,")
      const base64 = result.split(',')[1];
      resolve(base64);
    };
    reader.onerror = reject;
    reader.readAsDataURL(file);
  });
};

const getClosestAspectRatio = (width: number, height: number): AspectRatio => {
  const targetRatio = width / height;
  const ratios: { ratio: number; value: AspectRatio }[] = [
    { ratio: 1, value: '1:1' },
    { ratio: 3 / 4, value: '3:4' },
    { ratio: 4 / 3, value: '4:3' },
    { ratio: 9 / 16, value: '9:16' },
    { ratio: 16 / 9, value: '16:9' },
  ];

  // Find the ratio with the minimum difference
  const closest = ratios.reduce((prev, curr) => {
    return Math.abs(curr.ratio - targetRatio) < Math.abs(prev.ratio - targetRatio)
      ? curr
      : prev;
  });

  return closest.value;
};

export const generateBannerImage = async (
  prompt: string,
  size: BannerSize,
  referenceImage: File | null
): Promise<string> => {
  if (!process.env.API_KEY) {
    throw new Error("API Key is missing in environment variables.");
  }

  const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
  
  // Construct a detailed prompt that emphasizes the layout
  const enhancedPrompt = `
    Create a professional Google Ads display banner.
    Target Dimensions: ${size.width}x${size.height} pixels.
    Style: Commercial, high-resolution, eye-catching.
    Content details: ${prompt}.
    Ensure the composition works well for the ${size.width}x${size.height} aspect ratio. 
    If text is requested, ensure it is legible and placed logically within the specified bounds.
  `;

  const parts: any[] = [];

  // If a reference image is provided, add it to parts
  if (referenceImage) {
    const base64Data = await fileToBase64(referenceImage);
    parts.push({
      inlineData: {
        data: base64Data,
        mimeType: referenceImage.type,
      },
    });
  }

  // Add the text prompt
  parts.push({ text: enhancedPrompt });

  const aspectRatio = getClosestAspectRatio(size.width, size.height);

  try {
    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash-image',
      contents: {
        parts: parts,
      },
      config: {
        imageConfig: {
          aspectRatio: aspectRatio,
          // note: imageSize is not supported on flash-image, it defaults to 1024x1024 equivalent
        },
      },
    });

    // Extract image
    for (const part of response.candidates?.[0]?.content?.parts || []) {
      if (part.inlineData) {
        return `data:image/png;base64,${part.inlineData.data}`;
      }
    }

    throw new Error("No image data found in response.");
  } catch (error) {
    console.error("Gemini API Error:", error);
    throw error;
  }
};
