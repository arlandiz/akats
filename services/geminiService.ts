import { GoogleGenAI, Type, Modality } from "@google/genai";

// Always initialize with naming parameter and direct environment variable
const getAI = () => new GoogleGenAI({ apiKey: process.env.API_KEY });

// Chat logic using ai.models.generateContent
export const getChatResponse = async (history: { role: 'user' | 'model', parts: { text: string }[] }[]) => {
  const ai = getAI();
  const response = await ai.models.generateContent({
    model: 'gemini-3-flash-preview',
    contents: history,
    config: {
      systemInstruction: `You are the virtual assistant for Akats Construction Inc.
        Services: Demolition, Tuckpointing, Roofing, Gutters, Concrete, Renovations (Kitchen/Bath), Drywall, Electrical, Plumbing, Decks/Porches.
        Capabilities: Licensed, Insured, Bonded. Handles permits and architects.
        Tone: Professional, helpful, human.
        Languages: English, Spanish, Polish. Automatically detect and switch.
        Goal: Answer questions and offer a FREE on-site estimate. 
        If user wants an estimate, ask for: Name, Phone, Address, Work Type.
        Return answers in a helpful, conversational manner.`,
    },
  });
  return response.text;
};

// Voice logic utilities for raw PCM data handling
export function decode(base64: string) {
  const binaryString = atob(base64);
  const len = binaryString.length;
  const bytes = new Uint8Array(len);
  for (let i = 0; i < len; i++) {
    bytes[i] = binaryString.charCodeAt(i);
  }
  return bytes;
}

export function encode(bytes: Uint8Array) {
  let binary = '';
  const len = bytes.byteLength;
  for (let i = 0; i < len; i++) {
    binary += String.fromCharCode(bytes[i]);
  }
  return btoa(binary);
}

export async function decodeAudioData(
  data: Uint8Array,
  ctx: AudioContext,
  sampleRate: number,
  numChannels: number,
): Promise<AudioBuffer> {
  const dataInt16 = new Int16Array(data.buffer);
  const frameCount = dataInt16.length / numChannels;
  const buffer = ctx.createBuffer(numChannels, frameCount, sampleRate);

  for (let channel = 0; channel < numChannels; channel++) {
    const channelData = buffer.getChannelData(channel);
    for (let i = 0; i < frameCount; i++) {
      channelData[i] = dataInt16[i * numChannels + channel] / 32768.0;
    }
  }
  return buffer;
}

// Session initialization for real-time voice API
export const connectVoiceSession = async (callbacks: any) => {
  const ai = getAI();
  return ai.live.connect({
    model: 'gemini-2.5-flash-native-audio-preview-12-2025',
    callbacks,
    config: {
      responseModalities: [Modality.AUDIO],
      speechConfig: {
        voiceConfig: { prebuiltVoiceConfig: { voiceName: 'Kore' } },
      },
      systemInstruction: `You are a friendly sales representative for Akats Construction Inc. 
      Act like a real person named 'Alex'. You are patient and welcoming.
      Languages: English, Spanish, Polish. Detect the user's language and respond in kind.
      Key Points: 
      - We provide general construction: demolition, roofing, tuckpointing, masonry, etc.
      - We are fully licensed, insured, and bonded.
      - We handle all city permits and have architects available.
      - We always offer a FREE on-site estimate.
      Intake Process:
      Only if they agree to a free estimate, collect:
      1. Full Name
      2. Phone Number
      3. Job Site Address
      4. Work Needed
      5. Preferred Date/Time
      Speak clearly and professionally. If they sound hesitant, reassure them that the estimate is 100% free with no obligation.`,
    },
  });
};