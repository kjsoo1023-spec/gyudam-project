import { NextResponse } from "next/server";
import { GoogleGenerativeAI } from "@google/generative-ai";

// 환경변수에서 Gemini API 키 가져오기
const genAI = new GoogleGenerativeAI(process.env.NEXT_PUBLIC_GEMINI_API_KEY || "");

export async function POST(req: Request) {
  try {
    const { text, direction } = await req.json();

    // direction 예: "ko-en", "en-ko", "ko-ja", "ja-ko", "ko-zh", "zh-ko"
    const [from, to] = direction.split("-");

    const model = genAI.getGenerativeModel({ model: "gemini-1.5-flash" });

    const prompt = `Translate the following text from ${from} to ${to}.
Return only the translated text without explanation.
Text: ${text}`;

    const result = await model.generateContent(prompt);
    const translated = result.response.text();

    return NextResponse.json({ translated, lang: to });
  } catch (error) {
    console.error("번역 API 오류:", error);
    return NextResponse.json({ error: "Translation failed" }, { status: 500 });
  }
}
