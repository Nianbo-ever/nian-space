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
  const whiskerColor = isDarkFur ? "rgba(248,250,252,0.45)" : "rgba(30,41,59,0.35)";
  const excited = mood !== "normal" && mood !== "sleepy";

  // 真实的贝塞尔曲线软尾形态（根部深嵌在身体后方 (44, 54)，尾尖自然左右 S 型摆动，绝不“断节”）
  const tailFrames = excited
    ? [
        "M 44 54 C 55 54 63 45 59 34 C 57 29 53 28 52 31",
        "M 44 54 C 53 56 59 47 64 38 C 66 34 65 29 61 30",
        "M 44 54 C 56 52 60 41 55 32 C 53 28 49 28 49 32",
        "M 44 54 C 55 54 63 45 59 34 C 57 29 53 28 52 31",
      ]
    : [
        "M 44 54 C 54 55 61 47 59 37 C 58 33 55 32 54 34",
        "M 44 54 C 53 56 58 49 62 41 C 64 37 62 34 59 35",
        "M 44 54 C 55 53 60 44 56 35 C 54 32 51 32 51 35",
        "M 44 54 C 54 55 61 47 59 37 C 58 33 55 32 54 34",
      ];

  return (
    <svg viewBox="0 0 72 72" className="h-14 w-14 sm:h-[60px] sm:w-[60px] overflow-visible">
      {/* 1. 底层柔性摇摆尾巴（贝塞尔路径变形，自然左右摇曳） */}
      <motion.path
        d={tailFrames[0]}
        animate={{ d: tailFrames }}
        transition={{
          duration: excited ? 1.05 : 2.8,
          repeat: Infinity,
          ease: "easeInOut",
        }}
        stroke={breed.tail}
        strokeWidth="5"
        strokeLinecap="round"
        strokeLinejoin="round"
        fill="none"
      />
      {/* 尾尖柔和浅色高光点缀 */}
      {breed.id === "orange" && (
        <motion.path
          d={tailFrames[0]}
          animate={{ d: tailFrames }}
          transition={{
            duration: excited ? 1.05 : 2.8,
            repeat: Infinity,
            ease: "easeInOut",
          }}
          stroke="#fde68a"
          strokeWidth="1.6"
          strokeLinecap="round"
          strokeDasharray="3 6"
          fill="none"
          opacity="0.7"
        />
      )}

      {/* 2. 身体与头部整体做极轻柔呼吸起伏 */}
      <motion.g
        animate={{ y: excited ? [0, -1.6, 0] : [0, -0.8, 0] }}
        transition={{
          duration: excited ? 0.7 : 3.2,
          repeat: Infinity,
          ease: "easeInOut",
        }}
      >
        {/* 圆润软萌左耳（带偶尔自然抖耳动效） */}
        <motion.g
          animate={{ rotate: [0, 0, -5, 1, 0, 0] }}
          transition={{ duration: 4.6, repeat: Infinity, times: [0, 0.76, 0.81, 0.85, 0.89, 1] }}
          style={{ transformOrigin: "24px 26px" }}
        >
          <path
            d="M 16 32 C 13.5 23 15 14 20 12.5 C 24 11.2 29.5 16.5 32 23 Z"
            fill={breed.earOuter}
          />
          <path
            d="M 18.8 29 C 17.4 23 18.4 17.4 21 16.4 C 23.4 15.6 26.8 19.2 28.6 23.5 Z"
            fill={breed.earInner}
          />
        </motion.g>

        {/* 圆润软萌右耳（错开节奏自然抖耳） */}
        <motion.g
          animate={{ rotate: [0, 0, 5, -1, 0, 0] }}
          transition={{ duration: 5.4, repeat: Infinity, times: [0, 0.62, 0.67, 0.71, 0.75, 1] }}
          style={{ transformOrigin: "48px 26px" }}
        >
          <path
            d="M 56 32 C 58.5 23 57 14 52 12.5 C 48 11.2 42.5 16.5 40 23 Z"
            fill={breed.id === "calico" ? "#78350f" : breed.earOuter}
          />
          <path
            d="M 53.2 29 C 54.6 23 53.6 17.4 51 16.4 C 48.6 15.6 45.2 19.2 43.4 23.5 Z"
            fill={breed.earInner}
          />
        </motion.g>

        {/* 圆滚滚身体（覆盖住尾巴根部，完全自然衔接） */}
        <path
          d="M 18 55 C 18 45 25 42 36 42 C 47 42 54 45 54 55 C 54 62 46 64 36 64 C 26 64 18 62 18 55 Z"
          fill={breed.body}
        />

        {/* 圆润包子脸猫头（略扁椭圆比正圆更有软萌绘本感） */}
        <ellipse cx="36" cy="36" rx="19" ry="16.5" fill={breed.head} />

        {/* 品种专属精致花纹 */}
        {breed.id === "orange" && (
          <>
            <ellipse cx="36" cy="41.5" rx="13.5" ry="9" fill="#fffbeb" opacity="0.94" />
            <path
              d="M30 22.5 Q31.5 25.5 32.5 27 M36 21.5 L36 27 M42 22.5 Q40.5 25.5 39.5 27"
              stroke="#d97706"
              strokeWidth="2"
              strokeLinecap="round"
              fill="none"
            />
          </>
        )}
        {breed.id === "calico" && (
          <>
            <path d="M 17.5 34 C 19 24 27 20 33 20.5 C 31 28 24 33 17.5 34 Z" fill="#f97316" opacity="0.9" />
            <path d="M 54.5 33 C 53 24 46 20 40 20.5 C 42 28 48 32 54.5 33 Z" fill="#78350f" opacity="0.82" />
          </>
        )}
        {breed.id === "ragdoll" && (
          <ellipse cx="36" cy="37" rx="12.5" ry="8" fill="#94a3b8" opacity="0.22" />
        )}

        {/* 细腻小胡须 */}
        <path
          d="M 15 36.5 L 20.5 37.5 M 15.5 40.5 L 21 39.8 M 57 36.5 L 51.5 37.5 M 56.5 40.5 L 51 39.8"
          stroke={whiskerColor}
          strokeWidth="1.2"
          strokeLinecap="round"
        />

        {/* 软粉腮红 */}
        <ellipse
          cx="23.5"
          cy="39.5"
          rx={mood === "shy" ? 4.2 : 3.2}
          ry={mood === "shy" ? 2.8 : 2.1}
          fill={breed.blush}
          opacity={mood === "shy" ? 0.88 : 0.62}
        />
        <ellipse
          cx="48.5"
          cy="39.5"
          rx={mood === "shy" ? 4.2 : 3.2}
          ry={mood === "shy" ? 2.8 : 2.1}
          fill={breed.blush}
          opacity={mood === "shy" ? 0.88 : 0.62}
        />

        {/* 7 种灵动表情 */}
        {mood === "happy" && (
          <>
            <path d="M24.5 35.5 Q28 31 31.5 35.5" stroke={mouthColor} strokeWidth="2.2" strokeLinecap="round" fill="none" />
            <path d="M40.5 35.5 Q44 31 47.5 35.5" stroke={mouthColor} strokeWidth="2.2" strokeLinecap="round" fill="none" />
          </>
        )}

        {mood === "starry" && (
          <>
            <path d="M28 30 L29.3 33.4 L32.8 34.5 L29.3 35.6 L28 39 L26.7 35.6 L23.2 34.5 L26.7 33.4 Z" fill="#fde047" />
            <path d="M44 30 L45.3 33.4 L48.8 34.5 L45.3 35.6 L44 39 L42.7 35.6 L39.2 34.5 L42.7 33.4 Z" fill="#fde047" />
          </>
        )}

        {mood === "wink" && (
          <>
            <circle cx="28" cy="34.5" r="3" fill={breed.eyeColor} />
            <circle cx="29" cy="33.4" r="1" fill="#ffffff" />
            <path d="M40.5 35 Q44 31.5 47.5 35" stroke={mouthColor} strokeWidth="2.2" strokeLinecap="round" fill="none" />
          </>
        )}

        {mood === "shy" && (
          <>
            <path d="M25 32.5 L30.5 35 L25 37.5" stroke={mouthColor} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" fill="none" />
            <path d="M47 32.5 L41.5 35 L47 37.5" stroke={mouthColor} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" fill="none" />
          </>
        )}

        {mood === "sleepy" && (
          <>
            <path d="M24.5 35.5 Q28 37.5 31.5 35.5" stroke={mouthColor} strokeWidth="2" strokeLinecap="round" fill="none" />
            <path d="M40.5 35.5 Q44 37.5 47.5 35.5" stroke={mouthColor} strokeWidth="2" strokeLinecap="round" fill="none" />
            <text x="51" y="22" fontSize="8.5" fill="#bae6fd" fontWeight="bold">zZ</text>
          </>
        )}

        {mood === "curious" && (
          <>
            <circle cx="28" cy="34" r="4.1" fill={breed.id === "orange" ? "#fde047" : breed.eyeColor} stroke={mouthColor} strokeWidth="1.1" />
            <circle cx="28" cy="34" r="2.2" fill="#0f172a" />
            <circle cx="29.1" cy="32.7" r="1" fill="#ffffff" />
            <circle cx="44" cy="34" r="4.1" fill={breed.id === "orange" ? "#fde047" : breed.eyeColor} stroke={mouthColor} strokeWidth="1.1" />
            <circle cx="44" cy="34" r="2.2" fill="#0f172a" />
            <circle cx="45.1" cy="32.7" r="1" fill="#ffffff" />
          </>
        )}

        {mood === "normal" && (
          <>
            <circle cx="28" cy="34.5" r="3.1" fill={breed.eyeColor} />
            <circle cx="29" cy="33.3" r="1.05" fill="#ffffff" />
            <circle cx="26.8" cy="35.6" r="0.55" fill="#ffffff" opacity="0.7" />
            <circle cx="44" cy="34.5" r="3.1" fill={breed.eyeColor} />
            <circle cx="45" cy="33.3" r="1.05" fill="#ffffff" />
            <circle cx="42.8" cy="35.6" r="0.55" fill="#ffffff" opacity="0.7" />
          </>
        )}

        {/* 小鼻子与软萌猫嘴 */}
        <path d="M 34.7 37.7 Q 36 37 37.3 37.7 L 36 39.2 Z" fill="#fb7185" />
        {mood === "curious" ? (
          <circle cx="36" cy="41.8" r="1.8" stroke={mouthColor} strokeWidth="1.5" fill="none" />
        ) : (
          <path d="M32.2 40.2 Q34.1 42.4 36 40.2 Q37.9 42.4 39.8 40.2" stroke={mouthColor} strokeWidth="1.6" strokeLinecap="round" fill="none" />
        )}

        {/* 项圈与金铃铛 */}
        <path d="M23.5 50.5 Q36 54.5 48.5 50.5" stroke={breed.collar} strokeWidth="2.6" strokeLinecap="round" fill="none" />
        <circle cx="36" cy="53.5" r="2.5" fill="#fde047" />

        {/* 两只乖巧揣在身前的小肉垫爪爪 */}
        <ellipse cx="27.5" cy="61.5" rx="4.2" ry="2.7" fill={breed.head} stroke={breed.body} strokeWidth="0.8" />
        <ellipse cx="44.5" cy="61.5" rx="4.2" ry="2.7" fill={breed.head} stroke={breed.body} strokeWidth="0.8" />
      </motion.g>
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
          className="group relative flex h-16 w-16 items-center justify-center rounded-2xl border border-white/15 bg-gradient-to-br from-[#1d2a4d]/92 to-[#111930]/95 shadow-[0_12px_32px_rgba(4,9,24,0.68)] backdrop-blur-xl focus:outline-none focus-visible:ring-2 focus-visible:ring-sky-300/60 sm:h-[70px] sm:w-[70px]"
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
