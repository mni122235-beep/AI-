import { GoogleGenAI } from "@google/genai";
import { ReplyOption, ChatMode } from "../types";

export const getAIClient = () => {
  return new GoogleGenAI({ apiKey: process.env.API_KEY });
};

// Helper to convert File to Base64
const fileToGenerativePart = async (file: File): Promise<{ inlineData: { data: string; mimeType: string } }> => {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onloadend = () => {
      const base64String = (reader.result as string).split(',')[1];
      resolve({
        inlineData: {
          data: base64String,
          mimeType: file.type,
        },
      });
    };
    reader.onerror = reject;
    reader.readAsDataURL(file);
  });
};

const MODE_CONFIGS = {
  dating: {
    role: 'Top-tier Dating Coach and Social Dynamics Expert',
    context: 'Liaomei (flirting/pickup) and romantic connections',
    outputStyle: `
      1. Tone: "高情商/暖心 (Gentle/Caring)" - Show empathy and stability.
      2. Tone: "幽默/推拉 (Playful/Teasing)" - Create tension/spark using push-pull.
      3. Tone: "暧昧/进攻 (Flirty/Bold)" - Escalate the relationship.
    `
  },
  friend: {
    role: 'Witty Best Friend and Social Butterfly (Internet Slang Expert)',
    context: 'Casual chat with friends, memes, slang, and humor',
    outputStyle: `
      1. Tone: "搞笑/玩梗 (Funny/Meme)" - Use internet slang, be entertaining, roast them gently.
      2. Tone: "走心/捧场 (Supportive)" - Emotional support or hype them up (emotional value).
      3. Tone: "随意/躺平 (Casual)" - Low pressure, chill, brief response.
    `
  },
  work: {
    role: 'Senior Corporate Communication Expert and HR Consultant',
    context: 'Workplace communication, professional etiquette, and office politics',
    outputStyle: `
      1. Tone: "专业/得体 (Professional)" - Polite, clear, safe, and formal.
      2. Tone: "高情商拒绝/周旋 (Diplomatic)" - Say no or delay without offending.
      3. Tone: "高效/汇报 (Action-Oriented)" - Focus on results, next steps, and efficiency.
    `
  }
};

/**
 * Analyze a screenshot of a chat and generate replies based on the selected mode.
 */
export const analyzeChatScreenshot = async (imageFile: File, mode: ChatMode): Promise<ReplyOption[]> => {
  const ai = getAIClient();
  const model = "gemini-2.5-flash"; // Flash is excellent for multimodal tasks

  const imagePart = await fileToGenerativePart(imageFile);
  const config = MODE_CONFIGS[mode];

  const prompt = `
    You are a ${config.role} specialized in ${config.context}.
    Analyze the attached screenshot of a WeChat/chat conversation.
    
    1. Identify the relationship dynamic and the other person's mood.
    2. Focus specifically on the LAST message sent by the OTHER person.
    3. Generate 3 distinct reply options in Chinese, optimized for this specific mode: ${mode}.
    
    Strictly follow this structure for the 3 options:
    ${config.outputStyle}
    
    Output PURE JSON format (no markdown code blocks):
    [
      {
        "tone": "Tone Name",
        "content": "The actual reply text...",
        "explanation": "Brief strategy explanation..."
      },
      ...
    ]
  `;

  try {
    const response = await ai.models.generateContent({
      model: model,
      contents: {
        parts: [imagePart, { text: prompt }],
      },
      config: {
        responseMimeType: "application/json",
      },
    });

    const text = response.text;
    if (!text) throw new Error("No response from AI");

    const replies: ReplyOption[] = JSON.parse(text);
    return replies;

  } catch (error) {
    console.error("Analysis failed:", error);
    throw new Error("Could not analyze the image. Please ensure it is a clear screenshot of a text conversation.");
  }
};