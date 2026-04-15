"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import { Plus } from "lucide-react";

interface TranslationResult {
  text: string;
  lang: string; // 결과 언어 코드 (en, ko, ja, zh 등)
}

export default function Page() {
  const [inputText, setInputText] = useState("");
  const [direction, setDirection] = useState("ko-en"); // 기본: 한국어→영어
  const [result, setResult] = useState<TranslationResult | null>(null);
  const [isLoading, setIsLoading] = useState(false);

  const handleTranslate = async () => {
    if (!inputText.trim()) return;
    setIsLoading(true);

    try {
      const res = await fetch("/api/translate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ text: inputText, direction }),
      });

      const data = await res.json();
      setResult({ text: data.translated, lang: data.lang });
    } catch (error) {
      console.error("번역 실패:", error);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#FDFCF0] text-[#4A4543] p-6 font-sans">
      <header className="text-center mb-8">
        <motion.h1
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-3xl font-bold text-[#5D7E5D]"
        >
          단어 쑥쑥 번역기
        </motion.h1>
        <p className="text-[#8C857E]">한국어 ↔ 영어/일본어/중국어</p>
      </header>

      <main className="max-w-2xl mx-auto space-y-6">
        {/* 입력 */}
        <div className="flex gap-2">
          <input
            type="text"
            value={inputText}
            onChange={(e) => setInputText(e.target.value)}
            placeholder="번역할 단어나 문장을 입력하세요..."
            className="flex-1 px-4 py-2 border rounded-lg"
          />
          <button
            onClick={handleTranslate}
            disabled={isLoading}
            className="bg-[#5D7E5D] text-white px-6 py-2 rounded-lg hover:bg-[#4A664A] flex items-center gap-2"
          >
            {isLoading ? "번역 중..." : <><Plus className="w-4 h-4" /> 번역</>}
          </button>
        </div>

        {/* 방향 선택 */}
        <div className="flex gap-4">
          <select
            value={direction}
            onChange={(e) => setDirection(e.target.value)}
            className="px-4 py-2 border rounded-lg"
          >
            <option value="ko-en">한국어 → 영어</option>
            <option value="en-ko">영어 → 한국어</option>
            <option value="ko-ja">한국어 → 일본어</option>
            <option value="ja-ko">일본어 → 한국어</option>
            <option value="ko-zh">한국어 → 중국어</option>
            <option value="zh-ko">중국어 → 한국어</option>
          </select>
        </div>

        {/* 결과 */}
        {result && (
          <div className="bg-white p-4 rounded-lg shadow">
            <h2 className="font-bold mb-2">번역 결과</h2>
            <p lang={result.lang} className="text-[#5D7E5D] text-lg">
              {result.text}
            </p>
          </div>
        )}
      </main>
    </div>
  );
}
