import { useState } from "react";
import { Shuffle } from "lucide-react";
import { quotes } from "../data/quotes";

function QuoteCard() {
  const [index, setIndex] = useState(0);

  // สุ่มข้อความใหม่ที่ไม่ซ้ำกับข้อความเดิม
  function showRandomQuote() {
    let next = index;
    while (next === index) {
      next = Math.floor(Math.random() * quotes.length);
    }
    setIndex(next);
  }

  return (
    <div className="rounded-3xl bg-blush p-6 shadow-sm">
      <p className="text-xs text-cocoa-soft">การ์ดกำลังใจวันนี้</p>
      <p aria-live="polite" className="mt-2 font-hand text-xl font-bold leading-snug">
        “{quotes[index]}”
      </p>
      <button
        type="button"
        onClick={showRandomQuote}
        className="mt-4 flex min-h-10 items-center gap-2 rounded-full bg-white/80 px-4 text-sm font-semibold hover:bg-white"
      >
        <Shuffle className="size-4" aria-hidden="true" /> สุ่มการ์ดใหม่
      </button>
    </div>
  );
}

export default QuoteCard;
