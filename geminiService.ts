import { GoogleGenAI, GenerateContentResponse } from "@google/genai";
import { Message, Language } from '../types';

const API_KEY = process.env.API_KEY || '';

// Initialize client securely
let ai: GoogleGenAI | null = null;
try {
    if (API_KEY) {
        ai = new GoogleGenAI({ apiKey: API_KEY });
    }
} catch (error) {
    console.error("Failed to initialize Gemini Client", error);
}

export const sendMessageToGemini = async (history: Message[], newMessage: string, language: Language): Promise<string> => {
  if (!ai) {
    // Fallback for demo purposes if API Key isn't present
    return new Promise(resolve => {
        setTimeout(() => {
            const msg = language === 'th' 
              ? "ฉันคือ MeeBot โปรดตั้งค่า API_KEY ในสภาพแวดล้อมเพื่อเปิดใช้งานความสามารถ AI เต็มรูปแบบของฉัน"
              : "I am MeeBot. Please configure your API_KEY in the environment to enable my full AI capabilities.";
            resolve(msg);
        }, 1000);
    });
  }

  try {
    const model = 'gemini-2.5-flash';
    
    const systemInstruction = language === 'th'
      ? "คุณคือ MeeBot ผู้ช่วย AI อัจฉริยะและทันสมัยที่ขับเคลื่อนโดย MeeChain คุณกระชับ สุภาพ และเชี่ยวชาญด้านเทคโนโลยี ตอบกลับเป็นภาษาไทยเสมอเว้นแต่จะมีการร้องขอเป็นอย่างอื่น"
      : "You are MeeBot, a helpful and futuristic AI assistant powered by MeeChain. You are concise, polite, and tech-savvy. Always reply in English unless requested otherwise.";

    const chat = ai.chats.create({
        model: model,
        config: {
            systemInstruction: systemInstruction,
        }
    });

    // In a real app, we would sync the full history here. 
    // For this simple stateless service wrapper, we rely on the prompt context or simple one-shot for now.
    
    const response: GenerateContentResponse = await chat.sendMessage({
        message: newMessage
    });

    return response.text || (language === 'th' ? "ฉันไม่ได้รับข้อความตอบกลับ" : "I didn't receive a text response.");

  } catch (error) {
    console.error("Gemini API Error:", error);
    return language === 'th' 
      ? "ข้อผิดพลาดของระบบ: ไม่สามารถเชื่อมต่อกับโครงข่ายประสาท MeeChain" 
      : "System Error: Unable to connect to MeeChain neural network.";
  }
};
