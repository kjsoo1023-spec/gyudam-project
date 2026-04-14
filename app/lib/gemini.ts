import { GoogleGenerativeAI } from "@google/generative-ai";

const genAI = new GoogleGenerativeAI(process.env.NEXT_PUBLIC_GEMINI_API_KEY || "");

export async function analyzeWord(word: string) {
  const model = genAI.getGenerativeModel({ model: "gemini-1.5-flash" });
  const prompt = `${word}의 발음기호, 한국어 뜻(한 단어로), 그리고 이 단어가 포함된 자연스러운 한국어 예문을 JSON 형식으로 알려줘. { "pronunciation": "...", "meaning": "...", "example": "..." }`;

  const result = await model.generateContent(prompt);
  return JSON.parse(result.response.text());
}