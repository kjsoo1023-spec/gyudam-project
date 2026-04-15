import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "단어 쑥쑥 번역기",
  description: "한국어 ↔ 영어/일본어/중국어 번역 지원",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="ko">
      <body className="min-h-screen bg-[#FDFCF0] text-[#4A4543] font-sans">
        {children}
      </body>
    </html>
  );
}
