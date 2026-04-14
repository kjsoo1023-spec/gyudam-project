"use client";

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Search, Plus, BookOpen, Leaf, Sparkles, Trash2, Sprout } from 'lucide-react';

// --- 타입 정의 ---
interface Word {
  id: string;
  text: string;
  meaning: string;
  pronunciation: string;
  example: string;
  level: number; // 0: 씨앗 ~ 5: 열매
  createdAt: number;
}

export default function WordGrowthApp() {
  const [words, setWords] = useState<Word[]>([]);
  const [inputText, setInputText] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [activeTab, setActiveTab] = useState<'garden' | 'list'>('garden');

  // 로컬 저장소 로드
  useEffect(() => {
    const saved = localStorage.getItem('gyudam-words');
    if (saved) setWords(JSON.parse(saved));
  }, []);

  // 로컬 저장소 저장
  useEffect(() => {
    localStorage.setItem('gyudam-words', JSON.stringify(words));
  }, [words]);

  // AI 단어 분석 (Gemini 호출 모사 및 로직)
  const handleAddWord = async () => {
    if (!inputText.trim()) return;
    setIsLoading(true);
  
    try {
      const { analyzeWord } = await import('@/lib/gemini');
      const aiData = await analyzeWord(inputText);
  
      const newWord: Word = {
        id: Date.now().toString(),
        text: inputText,
        meaning: aiData.meaning,
        pronunciation: aiData.pronunciation,
        example: aiData.example,
        level: 0,
        createdAt: Date.now(),
      };
  
      setWords([newWord, ...words]);
      setInputText('');
    } catch (error) {
      console.error("AI 분석 실패:", error);
    } finally {
      setIsLoading(false);
    }
  };

  const deleteWord = (id: string) => {
    setWords(words.filter(w => w.id !== id));
  };

  const evolveWord = (id: string) => {
    setWords(words.map(w => 
      w.id === id ? { ...w, level: Math.min(w.level + 1, 5) } : w
    ));
  };

  return (
    <div className="min-h-screen bg-[#FDFCF0] text-[#4A4543] p-4 md:p-8 font-sans">
      {/* 헤더 */}
      <header className="max-w-4xl mx-auto mb-12 text-center">
        <motion.h1 
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-4xl font-bold text-[#5D7E5D] mb-2 flex justify-center items-center gap-2"
        >
          <Leaf className="w-8 h-8" /> 단어 쑥쑥 (Word Growth)
        </motion.h1>
        <p className="text-[#8C857E]">나만의 지혜가 열매 맺는 정원</p>
      </header>

      <main className="max-w-4xl mx-auto">
        {/* 입력 섹션 */}
        <div className="flex gap-2 mb-8 bg-white p-2 rounded-2xl shadow-sm border border-[#E8E4D9]">
          <input 
            type="text" 
            value={inputText}
            onChange={(e) => setInputText(e.target.value)}
            placeholder="심고 싶은 단어를 입력하세요..."
            className="flex-1 bg-transparent border-none focus:ring-0 px-4 py-2"
          />
          <button 
            onClick={handleAddWord}
            disabled={isLoading}
            className="bg-[#5D7E5D] text-white px-6 py-2 rounded-xl hover:bg-[#4A664A] transition-colors flex items-center gap-2"
          >
            {isLoading ? "분석 중..." : <><Plus className="w-4 h-4" /> 심기</>}
          </button>
        </div>

        {/* 탭 메뉴 */}
        <div className="flex gap-4 mb-6 border-b border-[#E8E4D9]">
          <button 
            onClick={() => setActiveTab('garden')}
            className={`pb-2 px-4 ${activeTab === 'garden' ? 'border-b-2 border-[#5D7E5D] text-[#5D7E5D] font-bold' : 'text-[#8C857E]'}`}
          >
            단어 정원
          </button>
          <button 
            onClick={() => setActiveTab('list')}
            className={`pb-2 px-4 ${activeTab === 'list' ? 'border-b-2 border-[#5D7E5D] text-[#5D7E5D] font-bold' : 'text-[#8C857E]'}`}
          >
            단어장
          </button>
        </div>

        {/* 콘텐츠 영역 */}
        <AnimatePresence mode="wait">
          {activeTab === 'garden' ? (
            <motion.div 
              key="garden"
              initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
              className="grid grid-cols-2 md:grid-cols-4 gap-6"
            >
              {words.map((word) => (
                <div key={word.id} className="bg-white p-6 rounded-3xl shadow-sm border border-[#E8E4D9] text-center relative group">
                  <div className="mb-4 h-24 flex items-end justify-center">
                    {/* 성장 단계별 아이콘/애니메이션 */}
                    <PlantIcon level={word.level} />
                  </div>
                  <h3 className="font-bold text-lg mb-1">{word.text}</h3>
                  <p className="text-sm text-[#8C857E] mb-4">Level {word.level + 1}</p>
                  <button 
                    onClick={() => evolveWord(word.id)}
                    className="text-xs bg-[#F3F7F3] text-[#5D7E5D] py-1 px-3 rounded-full hover:bg-[#E7F0E7]"
                  >
                    물주기 (복습)
                  </button>
                </div>
              ))}
            </motion.div>
          ) : (
            <motion.div 
              key="list"
              initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
              className="space-y-4"
            >
              {words.map((word) => (
                <div key={word.id} className="bg-white p-5 rounded-2xl border border-[#E8E4D9] flex justify-between items-center">
                  <div>
                    <h3 className="font-bold text-xl flex items-center gap-2">
                      {word.text} <span className="text-sm font-normal text-[#8C857E]">{word.pronunciation}</span>
                    </h3>
                    <p className="text-[#5D7E5D] font-medium">{word.meaning}</p>
                    <p className="text-sm text-[#8C857E] mt-1 italic">"{word.example}"</p>
                  </div>
                  <button onClick={() => deleteWord(word.id)} className="text-[#D98E8E] hover:text-[#C47575] p-2">
                    <Trash2 className="w-5 h-5" />
                  </button>
                </div>
              ))}
            </motion.div>
          )}
        </AnimatePresence>
      </main>
    </div>
  );
}

// --- 성장 단계별 컴포넌트 ---
function PlantIcon({ level }: { level: number }) {
  const stages = [
    { icon: <div className="w-4 h-4 bg-[#8C857E] rounded-full" />, label: '씨앗' },
    { icon: <Sprout className="w-8 h-8 text-[#A3C9A8]" />, label: '새싹' },
    { icon: <Leaf className="w-10 h-10 text-[#7FB685]" />, label: '잎새' },
    { icon: <Sparkles className="w-12 h-12 text-[#5D7E5D]" />, label: '꽃봉오리' },
    { icon: <div className="text-3xl">🌸</div>, label: '꽃' },
    { icon: <div className="text-4xl">🍎</div>, label: '열매' }
  ];

  return (
    <motion.div 
      initial={{ scale: 0.5 }}
      animate={{ scale: 1 }}
      className="flex flex-col items-center gap-2"
    >
      {stages[level].icon}
      <span className="text-[10px] text-[#C1BCB6]">{stages[level].label}</span>
    </motion.div>
  );
}