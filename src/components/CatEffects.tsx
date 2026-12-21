"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Heart, Minimize2, RefreshCw } from "lucide-react";

interface PawBurst {
  id: number;
  x: number;
  y: number;
  rotate: number;
  color: string;
}

const PAW_COLORS = ["#7dd3fc", "#f9a8d4", "#fde68a", "#c4b5fd"];

/** 点击屏幕任意处绽放发光猫爪印（极轻量，自动避开输入框） */
export function CatPawClickEffect() {
  const [paws, setPaws] = useState<PawBurst[]>([]);

  useEffect(() => {
    let seq = 0;

    function handlePointerDown(e: PointerEvent) {
      const target = e.target as HTMLElement | null;
      if (target && target.closest("input, textarea, select, [contenteditable='true']")) {
        return;
      }

      const id = ++seq;
      const burst: PawBurst = {
        id,
        x: e.clientX,
        y: e.clientY,
        rotate: Math.round((Math.random() - 0.5) * 34),
        color: PAW_COLORS[id % PAW_COLORS.length],
      };

      setPaws((prev) => [...prev.slice(-8), burst]);
      window.setTimeout(() => {
        setPaws((prev) => prev.filter((item) => item.id !== id));
      }, 850);
    }

    window.addEventListener("pointerdown", handlePointerDown, { passive: true });
    return () => window.removeEventListener("pointerdown", handlePointerDown);
  }, []);

  return (
    <div className="pointer-events-none fixed inset-0 z-[70] overflow-hidden">
      <AnimatePresence>
        {paws.map((paw) => (
          <motion.div
            key={paw.id}
            initial={{ opacity: 0.95, scale: 0.55, y: 0, rotate: paw.rotate }}
            animate={{ opacity: 0, scale: 1.15, y: -36, rotate: paw.rotate + 10 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.78, ease: [0.22, 1, 0.36, 1] }}
            style={{ left: paw.x - 14, top: paw.y - 14 }}
            className="absolute"
          >
            <svg
              width="28"
              height="28"
              viewBox="0 0 32 32"
              style={{ filter: `drop-shadow(0 0 8px ${paw.color})` }}
            >
              <ellipse cx="9" cy="12.5" rx="3" ry="3.8" transform="rotate(-18 9 12.5)" fill={paw.color} />
              <ellipse cx="14.5" cy="9.5" rx="2.8" ry="3.8" transform="rotate(-5 14.5 9.5)" fill={paw.color} />
              <ellipse cx="20.5" cy="10" rx="2.8" ry="3.8" transform="rotate(10 20.5 10)" fill={paw.color} />
              <ellipse cx="24.5" cy="14" rx="2.8" ry="3.5" transform="rotate(24 24.5 14)" fill={paw.color} />
              <path
                d="M10.5 21.5 C10.5 16.8 21.5 16.8 21.5 21.5 C21.5 24.8 18.8 26 16 25.2 C13.2 26 10.5 24.8 10.5 21.5 Z"
                fill={paw.color}
              />
            </svg>
          </motion.div>
        ))}
      </AnimatePresence>
    </div>
  );
}

type CatBreedId = "orange" | "white" | "calico" | "ragdoll" | "black";
type CatMood = "normal" | "happy" | "starry" | "shy" | "wink" | "sleepy" | "curious";

interface CatBreed {
  id: CatBreedId;
  name: string;
  head: string;
  body: string;
  earOuter: string;
  earInner: string;
  eyeColor: string;
  collar: string;
  blush: string;
  tail: string;
}

const CAT_BREEDS: CatBreed[] = [
  {
    id: "orange",
    name: "大眼橘猫",
    head: "#fbbf24",
    body: "#f59e0b",
    earOuter: "#f59e0b",
    earInner: "#fed7aa",
    eyeColor: "#1e293b",
    collar: "#34d399",
    blush: "#fb7185",
    tail: "#f59e0b",
  },
  {
    id: "white",
    name: "雪团白猫",
    head: "#ffffff",
    body: "#e2e8f0",
    earOuter: "#f8fafc",
    earInner: "#fbcfe8",
    eyeColor: "#1e293b",
    collar: "#38bdf8",
    blush: "#fda4af",
    tail: "#e2e8f0",
  },
  {
    id: "calico",
    name: "三花甜心",
    head: "#fffbeb",
    body: "#fef3c7",
    earOuter: "#f97316",
    earInner: "#fecdd3",
    eyeColor: "#1e293b",
    collar: "#f472b6",
    blush: "#fda4af",
    tail: "#78350f",
  },
  {
    id: "ragdoll",
    name: "星眸布偶",
    head: "#f8fafc",
    body: "#e2e8f0",
    earOuter: "#64748b",
    earInner: "#cbd5e1",
    eyeColor: "#0284c7",
    collar: "#a78bfa",
    blush: "#f9a8d4",
    tail: "#64748b",
  },
  {
    id: "black",
    name: "夜影黑猫",
    head: "#1e293b",
    body: "#0f172a",
    earOuter: "#1e293b",
    earInner: "#fda4af",
    eyeColor: "#fde047",
    collar: "#c084fc",
    blush: "#f472b6",
    tail: "#334155",
  },
];

const MOOD_CYCLE: { mood: CatMood; quote: string }[] = [
  { mood: "happy", quote: "咕噜咕噜… 被摸头超开心喵 ♡" },
  { mood: "starry", quote: "哇！这道算法题的灵感亮起来了 ✦" },
  { mood: "wink", quote: "Bug 退散！猫爪护体，一把 AC 🐾" },
  { mood: "shy", quote: "哎呀… 再摸就要脸红融化啦 >///<" },
  { mood: "curious", quote: "探头偷看你在写什么厉害项目喵？" },
  { mood: "sleepy", quote: "写累了就伸个懒腰，喝口热茶再战 zZz" },
];

function CompanionCatSvg({ breed, mood }: { breed: CatBreed; mood: CatMood }) {
  const isDarkFur = breed.id === "black";
  const mouthColor = isDarkFur ? "#f8fafc" : "#1e293b";

  return (
    <svg viewBox="0 0 68 68" className="h-12 w-12 sm:h-14 sm:w-14">
      {/* 摇摆小尾巴 */}
      <motion.path
        animate={{ rotate: mood !== "normal" ? [0, 16, -12, 0] : [0, 7, -5, 0] }}
        transition={{ duration: mood !== "normal" ? 0.55 : 2.6, repeat: Infinity }}
        style={{ transformOrigin: "50px 50px" }}
        d="M49 51 C58 47 60 38 55 32"
        stroke={breed.tail}
        strokeWidth="4.2"
        strokeLinecap="round"
        fill="none"
      />

      {/* 猫耳朵 */}
      <polygon points="16,28 19,11 31,22" fill={breed.earOuter} />
      <polygon points="19,25 20.5,15.5 27.5,21.5" fill={breed.earInner} />
      <polygon points="52,28 49,11 37,22" fill={breed.id === "calico" ? "#78350f" : breed.earOuter} />
      <polygon points="49,25 47.5,15.5 40.5,21.5" fill={breed.earInner} />

      {/* 圆滚滚身体和头 */}
      <ellipse cx="34" cy="51" rx="17" ry="10.5" fill={breed.body} />
      <circle cx="34" cy="35" r="16" fill={breed.head} />

      {/* 品种专属花纹 */}
      {breed.id === "orange" && (
        <>
          {/* 橘猫经典奶白下半脸 + 额头橘纹（致敬大眼探头橘猫！） */}
          <ellipse cx="34" cy="40.5" rx="12" ry="8.5" fill="#fffbeb" opacity="0.92" />
          <path d="M29 22 L31 26 M34 21 L34 26 M39 22 L37 26" stroke="#d97706" strokeWidth="1.9" strokeLinecap="round" />
        </>
      )}
      {breed.id === "calico" && (
        <>
          <path d="M18 33 A16 16 0 0 1 30 20 Q28 29 18 33 Z" fill="#f97316" opacity="0.88" />
          <path d="M50 32 A16 16 0 0 0 39 20 Q41 29 50 32 Z" fill="#78350f" opacity="0.82" />
        </>
      )}
      {breed.id === "ragdoll" && (
        <ellipse cx="34" cy="36" rx="11.5" ry="7.5" fill="#94a3b8" opacity="0.24" />
      )}

      {/* 腮红 */}
      <circle cx="22.5" cy="38" r={mood === "shy" ? 3.8 : 2.8} fill={breed.blush} opacity={mood === "shy" ? 0.9 : 0.65} />
      <circle cx="45.5" cy="38" r={mood === "shy" ? 3.8 : 2.8} fill={breed.blush} opacity={mood === "shy" ? 0.9 : 0.65} />

      {/* 7 种灵动表情 */}
      {mood === "happy" && (
        <>
          <path d="M23.5 34.5 Q26.5 30.5 29.5 34.5" stroke={mouthColor} strokeWidth="2.1" strokeLinecap="round" fill="none" />
          <path d="M38.5 34.5 Q41.5 30.5 44.5 34.5" stroke={mouthColor} strokeWidth="2.1" strokeLinecap="round" fill="none" />
        </>
      )}

      {mood === "starry" && (
        <>
          <path d="M26.5 29.5 L27.7 32.5 L30.8 33.5 L27.7 34.5 L26.5 37.5 L25.3 34.5 L22.2 33.5 L25.3 32.5 Z" fill="#fde047" />
          <path d="M41.5 29.5 L42.7 32.5 L45.8 33.5 L42.7 34.5 L41.5 37.5 L40.3 34.5 L37.2 33.5 L40.3 32.5 Z" fill="#fde047" />
        </>
      )}

      {mood === "wink" && (
        <>
          <circle cx="26.5" cy="33.5" r="2.7" fill={breed.eyeColor} />
          <circle cx="27.3" cy="32.5" r="0.9" fill="#ffffff" />
          <path d="M38.5 34 Q41.5 31 44.5 34" stroke={mouthColor} strokeWidth="2.1" strokeLinecap="round" fill="none" />
        </>
      )}

      {mood === "shy" && (
        <>
          <path d="M24 32 L29 34 L24 36" stroke={mouthColor} strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" fill="none" />
          <path d="M44 32 L39 34 L44 36" stroke={mouthColor} strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" fill="none" />
        </>
      )}

      {mood === "sleepy" && (
        <>
          <line x1="23.5" y1="34.5" x2="29.5" y2="34.5" stroke={mouthColor} strokeWidth="2" strokeLinecap="round" />
          <line x1="38.5" y1="34.5" x2="44.5" y2="34.5" stroke={mouthColor} strokeWidth="2" strokeLinecap="round" />
          <text x="48" y="23" fontSize="8" fill="#bae6fd" fontWeight="bold">zZ</text>
        </>
      )}

      {mood === "curious" && (
        <>
          {/* 圆溜溜亮晶晶大眼睛 */}
          <circle cx="26.5" cy="33" r="3.8" fill={breed.id === "orange" ? "#fde047" : breed.eyeColor} stroke={mouthColor} strokeWidth="1.1" />
          <circle cx="26.5" cy="33" r="2.1" fill="#0f172a" />
          <circle cx="27.5" cy="31.8" r="0.9" fill="#ffffff" />
          <circle cx="41.5" cy="33" r="3.8" fill={breed.id === "orange" ? "#fde047" : breed.eyeColor} stroke={mouthColor} strokeWidth="1.1" />
          <circle cx="41.5" cy="33" r="2.1" fill="#0f172a" />
          <circle cx="42.5" cy="31.8" r="0.9" fill="#ffffff" />
        </>
      )}

      {mood === "normal" && (
        <>
          <circle cx="26.5" cy="33.5" r="2.9" fill={breed.eyeColor} />
          <circle cx="27.3" cy="32.4" r="0.95" fill="#ffffff" />
          <circle cx="41.5" cy="33.5" r="2.9" fill={breed.eyeColor} />
          <circle cx="42.3" cy="32.4" r="0.95" fill="#ffffff" />
        </>
      )}

      {/* 小鼻子与小猫嘴 */}
      <polygon points="33,36.8 35,36.8 34,38.1" fill="#fb7185" />
      {mood === "curious" ? (
        <circle cx="34" cy="40.5" r="1.8" stroke={mouthColor} strokeWidth="1.4" fill="none" />
      ) : (
        <path d="M30.5 39.2 Q32.2 41.2 34 39.2 Q35.8 41.2 37.5 39.2" stroke={mouthColor} strokeWidth="1.5" strokeLinecap="round" fill="none" />
      )}

      {/* 项圈与铃铛 */}
      <path d="M22 48.5 Q34 52.5 46 48.5" stroke={breed.collar} strokeWidth="2.6" strokeLinecap="round" fill="none" />
      <circle cx="34" cy="51.5" r="2.4" fill="#fde047" />
    </svg>
  );
}

/** 右下角多品种、多表情可互动「伴读猫猫家族」 */
export function CatCompanion() {
  const [breedIndex, setBreedIndex] = useState(0);
  const [petCount, setPetCount] = useState(0);
  const [mood, setMood] = useState<CatMood>("curious");
  const [quote, setQuote] = useState<string | null>(null);
  const [minimized, setMinimized] = useState(false);

  const currentBreed = CAT_BREEDS[breedIndex];

  function handlePet() {
    const nextCount = petCount + 1;
    const pick = MOOD_CYCLE[(nextCount - 1) % MOOD_CYCLE.length];
    setPetCount(nextCount);
    setMood(pick.mood);
    setQuote(`${currentBreed.name}：${pick.quote}`);
  }

  function handleSwitchBreed() {
    const nextIdx = (breedIndex + 1) % CAT_BREEDS.length;
    const nextBreed = CAT_BREEDS[nextIdx];
    setBreedIndex(nextIdx);
    setMood("curious");
    setQuote(`已召唤「${nextBreed.name}」来陪你啦喵 🐾`);
  }

  useEffect(() => {
    if (!quote) return;
    const timer = window.setTimeout(() => {
      setQuote(null);
      setMood("normal");
    }, 3200);
    return () => window.clearTimeout(timer);
  }, [quote]);

  if (minimized) {
    return (
      <button
        type="button"
        onClick={() => setMinimized(false)}
        title="唤出伴读猫猫"
        className="fixed bottom-20 right-4 z-40 flex h-11 w-11 items-center justify-center rounded-full border border-sky-300/30 bg-[#151e35]/85 text-sky-200 shadow-[0_8px_24px_rgba(4,9,24,0.6)] backdrop-blur-xl transition hover:scale-105 md:bottom-6 md:right-5"
      >
        <span className="text-lg">🐾</span>
      </button>
    );
  }

  return (
    <div className="fixed bottom-20 right-4 z-40 flex flex-col items-end gap-2 md:bottom-6 md:right-5">
      <AnimatePresence>
        {quote && (
          <motion.div
            key={quote + petCount + breedIndex}
            initial={{ opacity: 0, y: 8, scale: 0.92 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 6, scale: 0.94 }}
            className="max-w-[225px] rounded-2xl rounded-br-sm border border-pink-300/30 bg-[#16203a]/94 px-3.5 py-2 text-xs leading-5 text-slate-100 shadow-[0_10px_28px_rgba(4,9,24,0.65)] backdrop-blur-xl"
          >
            {quote}
          </motion.div>
        )}
      </AnimatePresence>

      <div className="relative flex items-end gap-1.5">
        <div className="flex flex-col gap-1">
          <button
            type="button"
            onClick={handleSwitchBreed}
            title={`换一只猫猫（当前：${currentBreed.name}）`}
            className="flex h-7 w-7 items-center justify-center rounded-full border border-sky-300/25 bg-[#151e35]/90 text-sky-200 transition hover:scale-105 hover:border-sky-300/60 hover:text-white"
          >
            <RefreshCw className="h-3.5 w-3.5" />
          </button>
          <button
            type="button"
            onClick={() => setMinimized(true)}
            title="收起猫猫"
            className="flex h-7 w-7 items-center justify-center rounded-full border border-white/10 bg-[#151e35]/85 text-slate-400 transition hover:text-white"
          >
            <Minimize2 className="h-3.5 w-3.5" />
          </button>
        </div>

        <motion.button
          type="button"
          onClick={handlePet}
          whileHover={{ scale: 1.06 }}
          whileTap={{ scale: 0.93 }}
          title={`摸摸${currentBreed.name}（点击触发丰富表情！）`}
          className="group relative flex h-16 w-16 items-center justify-center rounded-2xl border border-white/15 bg-gradient-to-br from-[#1d2a4d]/92 to-[#111930]/95 shadow-[0_12px_32px_rgba(4,9,24,0.68)] backdrop-blur-xl sm:h-[68px] sm:w-[68px]"
        >
          <AnimatePresence>
            {mood === "happy" && (
              <motion.span
                key={`heart-${petCount}`}
                initial={{ opacity: 1, y: 0, scale: 0.7 }}
                animate={{ opacity: 0, y: -30, scale: 1.25 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.85 }}
                className="pointer-events-none absolute -top-2 text-pink-300"
              >
                <Heart className="h-4 w-4 fill-pink-300" />
              </motion.span>
            )}
          </AnimatePresence>

          <CompanionCatSvg breed={currentBreed} mood={mood} />

          {petCount > 0 && (
            <span className="absolute -left-1.5 -top-1.5 rounded-full border border-pink-300/40 bg-pink-500/85 px-1.5 py-0.5 font-mono text-[9px] font-bold text-white shadow">
              {petCount}
            </span>
          )}
        </motion.button>
      </div>
    </div>
  );
}
