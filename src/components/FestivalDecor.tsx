"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronRight, Sparkles, X } from "lucide-react";
import { createClient } from "@/lib/supabase/client";
import { AUTH_CHANGE_EVENT } from "@/lib/guest";
import {
  ALL_FESTIVAL_IDS,
  buildDailyCatCard,
  detectTodayFestival,
  FESTIVALS,
  type FestivalId,
  type FestivalInfo,
} from "@/lib/festivals";

/** 非节日时的日常萌猫小卡：三只完整软萌小猫并排乖巧坐在一起，轻摆尾巴、微微呼吸陪伴 */
function PlayingKittensArtwork() {
  return (
    <svg
      viewBox="0 0 132 76"
      className="h-[68px] w-[118px] drop-shadow-[0_0_12px_rgba(125,211,252,0.3)]"
    >
      {/* 柔和微光小草坡底座 */}
      <ellipse cx="66" cy="67" rx="56" ry="7" fill="#1e3a5f" opacity="0.65" />
      <ellipse cx="66" cy="65" rx="46" ry="4" fill="#38bdf8" opacity="0.14" />

      {/* 居中略靠后的小灰猫（完整坐姿 + 尾巴轻摆 + 偶尔轻微歪头） */}
      <motion.g
        animate={{ y: [0, -1, 0] }}
        transition={{ duration: 3.4, repeat: Infinity, ease: "easeInOut" }}
      >
        <motion.path
          d="M 74 52 C 83 50 86 42 81 37"
          animate={{
            d: [
              "M 74 52 C 83 50 86 42 81 37",
              "M 74 52 C 84 48 87 40 83 36",
              "M 74 52 C 83 50 86 42 81 37",
            ],
          }}
          transition={{ duration: 3.6, repeat: Infinity, ease: "easeInOut" }}
          stroke="#94a3b8"
          strokeWidth="3.2"
          strokeLinecap="round"
          fill="none"
        />
        <path
          d="M 53 55 C 53 44 59 40 66 40 C 73 40 79 44 79 55 C 79 60 73 62 66 62 C 59 62 53 60 53 55 Z"
          fill="#94a3b8"
        />
        <ellipse cx="66" cy="53" rx="6.5" ry="5.5" fill="#e2e8f0" opacity="0.85" />
        <ellipse cx="61.5" cy="60.5" rx="3.1" ry="2" fill="#f1f5f9" />
        <ellipse cx="70.5" cy="60.5" rx="3.1" ry="2" fill="#f1f5f9" />

        <motion.g
          animate={{ rotate: [-2.5, 2.5, -2.5] }}
          transition={{ duration: 4.4, repeat: Infinity, ease: "easeInOut" }}
          style={{ transformOrigin: "66px 39px" }}
        >
          <path d="M55 31 C53.5 24.5 55 19 59 19 C61.5 19 63.8 22 65 25.5 Z" fill="#94a3b8" />
          <path d="M56.8 29.5 C56 25 56.8 21.5 59 21.5 C60.8 21.5 62.4 23.5 63.2 26 Z" fill="#fbcfe8" />
          <path d="M77 31 C78.5 24.5 77 19 73 19 C70.5 19 68.2 22 67 25.5 Z" fill="#94a3b8" />
          <path d="M75.2 29.5 C76 25 75.2 21.5 73 21.5 C71.2 21.5 69.6 23.5 68.8 26 Z" fill="#fbcfe8" />
          <ellipse cx="66" cy="33" rx="12.2" ry="10" fill="#cbd5e1" />
          <circle cx="61.8" cy="32.8" r="1.7" fill="#0f172a" />
          <circle cx="62.4" cy="32.2" r="0.55" fill="#ffffff" />
          <circle cx="70.2" cy="32.8" r="1.7" fill="#0f172a" />
          <circle cx="70.8" cy="32.2" r="0.55" fill="#ffffff" />
          <ellipse cx="58.5" cy="35.5" rx="2.2" ry="1.4" fill="#fda4af" opacity="0.65" />
          <ellipse cx="73.5" cy="35.5" rx="2.2" ry="1.4" fill="#fda4af" opacity="0.65" />
          <path d="M64 35.8 Q66 37.5 68 35.8" stroke="#0f172a" strokeWidth="1.2" strokeLinecap="round" fill="none" />
        </motion.g>
      </motion.g>

      {/* 左侧乖巧坐着的小橘猫 */}
      <motion.g
        animate={{ y: [0, -0.8, 0] }}
        transition={{ duration: 3.1, delay: 0.4, repeat: Infinity, ease: "easeInOut" }}
      >
        <motion.path
          d="M 19 59 C 10 57 8 47 14 42"
          animate={{
            d: [
              "M 19 59 C 10 57 8 47 14 42",
              "M 19 59 C 11 53 12 44 17 41",
              "M 19 59 C 10 57 8 47 14 42",
            ],
          }}
          transition={{ duration: 3.0, repeat: Infinity, ease: "easeInOut" }}
          stroke="#f59e0b"
          strokeWidth="3.6"
          strokeLinecap="round"
          fill="none"
        />
        <path
          d="M 18 59 C 18 49 23 45 31 45 C 39 45 44 49 44 59 C 44 64 38 66 31 66 C 24 66 18 64 18 59 Z"
          fill="#f59e0b"
        />
        <ellipse cx="31" cy="57" rx="6.5" ry="5.5" fill="#fffbeb" opacity="0.88" />
        <ellipse cx="26.5" cy="64.2" rx="3.2" ry="2" fill="#fffbeb" />
        <ellipse cx="35.5" cy="64.2" rx="3.2" ry="2" fill="#fffbeb" />

        <path d="M21 43 C19 36.5 21 31 24.5 31 C27 31 29 34 30 37.5 Z" fill="#f59e0b" />
        <path d="M22.8 41.5 C21.8 37 22.8 33.5 24.8 33.5 C26.3 33.5 27.8 35.5 28.4 38 Z" fill="#fed7aa" />
        <path d="M41 43 C43 36.5 41 31 37.5 31 C35 31 33 34 32 37.5 Z" fill="#f59e0b" />
        <path d="M39.2 41.5 C40.2 37 39.2 33.5 37.2 33.5 C35.7 33.5 34.2 35.5 33.6 38 Z" fill="#fed7aa" />
        <ellipse cx="31" cy="45" rx="12" ry="9.8" fill="#fbbf24" />
        <ellipse cx="31" cy="48.5" rx="8" ry="5.5" fill="#fffbeb" opacity="0.92" />
        <path d="M27.5 37 L28.8 39.8 M31 36.2 L31 39.8 M34.5 37 L33.2 39.8" stroke="#d97706" strokeWidth="1.4" strokeLinecap="round" />
        <circle cx="27" cy="44.5" r="1.7" fill="#1e293b" />
        <circle cx="27.5" cy="43.9" r="0.55" fill="#ffffff" />
        <circle cx="35" cy="44.5" r="1.7" fill="#1e293b" />
        <circle cx="35.5" cy="43.9" r="0.55" fill="#ffffff" />
        <ellipse cx="23.5" cy="47.2" rx="2.1" ry="1.4" fill="#fb7185" opacity="0.65" />
        <ellipse cx="38.5" cy="47.2" rx="2.1" ry="1.4" fill="#fb7185" opacity="0.65" />
        <path d="M29 47.8 Q31 49.6 33 47.8" stroke="#1e293b" strokeWidth="1.2" strokeLinecap="round" fill="none" />
      </motion.g>

      {/* 右侧乖巧坐着的小白猫 */}
      <motion.g
        animate={{ y: [0, -0.8, 0] }}
        transition={{ duration: 3.3, delay: 0.8, repeat: Infinity, ease: "easeInOut" }}
      >
        <motion.path
          d="M 113 59 C 122 57 124 47 118 42"
          animate={{
            d: [
              "M 113 59 C 122 57 124 47 118 42",
              "M 113 59 C 121 53 120 44 115 41",
              "M 113 59 C 122 57 124 47 118 42",
            ],
          }}
          transition={{ duration: 3.2, repeat: Infinity, ease: "easeInOut" }}
          stroke="#e2e8f0"
          strokeWidth="3.6"
          strokeLinecap="round"
          fill="none"
        />
        <path
          d="M 88 59 C 88 49 93 45 101 45 C 109 45 114 49 114 59 C 114 64 108 66 101 66 C 94 66 88 64 88 59 Z"
          fill="#e2e8f0"
        />
        <ellipse cx="101" cy="57" rx="6.5" ry="5.5" fill="#ffffff" opacity="0.88" />
        <ellipse cx="96.5" cy="64.2" rx="3.2" ry="2" fill="#ffffff" />
        <ellipse cx="105.5" cy="64.2" rx="3.2" ry="2" fill="#ffffff" />

        <path d="M91 43 C89 36.5 91 31 94.5 31 C97 31 99 34 100 37.5 Z" fill="#ffffff" />
        <path d="M92.8 41.5 C91.8 37 92.8 33.5 94.8 33.5 C96.3 33.5 97.8 35.5 98.4 38 Z" fill="#fbcfe8" />
        <path d="M111 43 C113 36.5 111 31 107.5 31 C105 31 103 34 102 37.5 Z" fill="#ffffff" />
        <path d="M109.2 41.5 C110.2 37 109.2 33.5 107.2 33.5 C105.7 33.5 104.2 35.5 103.6 38 Z" fill="#fbcfe8" />
        <ellipse cx="101" cy="45" rx="12" ry="9.8" fill="#ffffff" />
        <circle cx="97" cy="44.5" r="1.7" fill="#1e293b" />
        <circle cx="97.5" cy="43.9" r="0.55" fill="#ffffff" />
        <circle cx="105" cy="44.5" r="1.7" fill="#1e293b" />
        <circle cx="105.5" cy="43.9" r="0.55" fill="#ffffff" />
        <ellipse cx="93.5" cy="47.2" rx="2.1" ry="1.4" fill="#fda4af" opacity="0.7" />
        <ellipse cx="108.5" cy="47.2" rx="2.1" ry="1.4" fill="#fda4af" opacity="0.7" />
        <path d="M99 47.8 Q101 49.6 103 47.8" stroke="#1e293b" strokeWidth="1.2" strokeLinecap="round" fill="none" />
      </motion.g>

      {/* 细碎微光星点 */}
      <circle cx="15" cy="18" r="1.6" fill="#fde047" opacity="0.85" />
      <circle cx="117" cy="17" r="1.5" fill="#7dd3fc" opacity="0.85" />
      <circle cx="92" cy="21" r="1.2" fill="#f9a8d4" opacity="0.75" />
    </svg>
  );
}

/** 22 个主流节日 + 日常三只小猫玩耍动画 */
function FestivalArtwork({ id }: { id: FestivalId }) {
  if (id === "daily") {
    return <PlayingKittensArtwork />;
  }
  switch (id) {
    case "winter-solstice":
      return (
        <svg viewBox="0 0 88 88" className="h-[68px] w-[68px] drop-shadow-[0_0_14px_rgba(125,211,252,0.4)]">
          <path d="M32 22 Q29 16 33 11" stroke="#bae6fd" strokeWidth="2.2" strokeLinecap="round" fill="none" opacity="0.75" />
          <path d="M44 19 Q41 13 45 8" stroke="#fde68a" strokeWidth="2.2" strokeLinecap="round" fill="none" opacity="0.85" />
          <path d="M56 22 Q53 16 57 11" stroke="#bae6fd" strokeWidth="2.2" strokeLinecap="round" fill="none" opacity="0.75" />
          <circle cx="35" cy="40" r="12" fill="#fffbeb" />
          <circle cx="31.5" cy="39" r="1.4" fill="#1e293b" />
          <circle cx="38.5" cy="39" r="1.4" fill="#1e293b" />
          <circle cx="29" cy="41.5" r="2.2" fill="#fda4af" opacity="0.7" />
          <circle cx="41" cy="41.5" r="2.2" fill="#fda4af" opacity="0.7" />
          <path d="M33.2 42 Q35 44 36.8 42" stroke="#1e293b" strokeWidth="1.3" strokeLinecap="round" fill="none" />
          <circle cx="53" cy="42" r="11" fill="#fef3c7" />
          <circle cx="50" cy="41" r="1.3" fill="#1e293b" />
          <circle cx="56" cy="41" r="1.3" fill="#1e293b" />
          <circle cx="48" cy="43.3" r="2" fill="#fda4af" opacity="0.65" />
          <circle cx="58" cy="43.3" r="2" fill="#fda4af" opacity="0.65" />
          <path d="M51.5 43.8 Q53 45.3 54.5 43.8" stroke="#1e293b" strokeWidth="1.2" strokeLinecap="round" fill="none" />
          <path d="M18 47 C18 66 30 73 44 73 C58 73 70 66 70 47 Z" fill="#1e3a5f" stroke="#7dd3fc" strokeWidth="1.8" />
          <ellipse cx="44" cy="47" rx="26" ry="4.5" fill="#0f2544" stroke="#7dd3fc" strokeWidth="1.4" />
        </svg>
      );

    case "christmas":
      return (
        <svg viewBox="0 0 88 88" className="h-[68px] w-[68px] drop-shadow-[0_0_14px_rgba(52,211,153,0.45)]">
          <rect x="38" y="67" width="12" height="10" rx="3" fill="#b45309" />
          <path d="M44 16 C36 28 24 44 18 65 C17 68 20 70 24 70 L64 70 C68 70 71 68 70 65 C64 44 52 28 44 16 Z" fill="#10b981" stroke="#6ee7b7" strokeWidth="1.5" />
          <path d="M44 7 L46.5 13 L53 13.5 L48 17.5 L49.5 23.5 L44 20 L38.5 23.5 L40 17.5 L35 13.5 L41.5 13 Z" fill="#fde047" />
          <circle cx="38" cy="48" r="2" fill="#064e3b" />
          <circle cx="50" cy="48" r="2" fill="#064e3b" />
          <circle cx="34.5" cy="51.5" r="2.6" fill="#fda4af" opacity="0.8" />
          <circle cx="53.5" cy="51.5" r="2.6" fill="#fda4af" opacity="0.8" />
          <path d="M41.5 51 Q44 53.5 46.5 51" stroke="#064e3b" strokeWidth="1.6" strokeLinecap="round" fill="none" />
          <circle cx="32" cy="39" r="2.6" fill="#fb7185" />
          <circle cx="56" cy="41" r="2.6" fill="#38bdf8" />
          <circle cx="29" cy="60" r="2.6" fill="#fde047" />
          <circle cx="58" cy="61" r="2.6" fill="#c4b5fd" />
        </svg>
      );

    case "lantern-festival":
    case "mid-autumn":
      return (
        <svg viewBox="0 0 88 88" className="h-[68px] w-[68px] drop-shadow-[0_0_14px_rgba(253,224,71,0.45)]">
          <circle cx="54" cy="28" r="18" fill="#fde68a" opacity="0.82" />
          <ellipse cx="36" cy="28" rx="4.8" ry="12" transform="rotate(-12 36 28)" fill="#f8fafc" />
          <ellipse cx="36" cy="29" rx="2.4" ry="8" transform="rotate(-12 36 29)" fill="#fbcfe8" />
          <ellipse cx="48" cy="28" rx="4.8" ry="12" transform="rotate(14 48 28)" fill="#f8fafc" />
          <ellipse cx="48" cy="29" rx="2.4" ry="8" transform="rotate(14 48 29)" fill="#fbcfe8" />
          <ellipse cx="42" cy="62" rx="16" ry="12" fill="#f8fafc" />
          <circle cx="42" cy="46" r="14" fill="#ffffff" />
          <circle cx="37" cy="45" r="1.8" fill="#1e293b" />
          <circle cx="47" cy="45" r="1.8" fill="#1e293b" />
          <circle cx="33.5" cy="48.2" r="2.6" fill="#fda4af" opacity="0.75" />
          <circle cx="50.5" cy="48.2" r="2.6" fill="#fda4af" opacity="0.75" />
          <path d="M40 48.5 Q42 50.5 44 48.5" stroke="#1e293b" strokeWidth="1.4" strokeLinecap="round" fill="none" />
        </svg>
      );

    case "dragon-boat":
      // 软萌微笑小粽子
      return (
        <svg viewBox="0 0 88 88" className="h-[68px] w-[68px] drop-shadow-[0_0_14px_rgba(52,211,153,0.45)]">
          <path d="M44 16 C32 32 18 52 20 65 C22 72 66 72 68 65 C70 52 56 32 44 16 Z" fill="#10b981" stroke="#86efac" strokeWidth="2" />
          <path d="M27 50 Q44 57 61 50" stroke="#fde047" strokeWidth="2.5" fill="none" />
          <path d="M44 20 L44 69" stroke="#fde047" strokeWidth="2" opacity="0.65" />
          <circle cx="37" cy="44" r="2" fill="#064e3b" />
          <circle cx="51" cy="44" r="2" fill="#064e3b" />
          <circle cx="33" cy="47.5" r="2.6" fill="#fda4af" opacity="0.8" />
          <circle cx="55" cy="47.5" r="2.6" fill="#fda4af" opacity="0.8" />
          <path d="M41.5 47 Q44 49.5 46.5 47" stroke="#064e3b" strokeWidth="1.6" strokeLinecap="round" fill="none" />
        </svg>
      );

    case "programmers-day":
      // 1024 程序员节：猫耳荧光小电脑
      return (
        <svg viewBox="0 0 88 88" className="h-[68px] w-[68px] drop-shadow-[0_0_14px_rgba(56,189,248,0.5)]">
          <polygon points="24,27 27,15 36,24" fill="#38bdf8" />
          <polygon points="64,27 61,15 52,24" fill="#38bdf8" />
          <rect x="18" y="24" width="52" height="36" rx="8" fill="#0f172a" stroke="#7dd3fc" strokeWidth="2.2" />
          <text x="44" y="47" textAnchor="middle" fontSize="15" fontWeight="bold" fill="#7dd3fc" fontFamily="monospace">1024</text>
          <path d="M12 64 L76 64 L72 70 L16 70 Z" fill="#38bdf8" opacity="0.8" />
        </svg>
      );

    case "halloween":
      // 呆萌微笑小南瓜
      return (
        <svg viewBox="0 0 88 88" className="h-[68px] w-[68px] drop-shadow-[0_0_14px_rgba(251,146,60,0.5)]">
          <path d="M44 16 C44 12 49 12 49 17 L46 25 L41 25 Z" fill="#22c55e" />
          <ellipse cx="44" cy="48" rx="26" ry="22" fill="#f97316" stroke="#fdba74" strokeWidth="1.8" />
          <ellipse cx="44" cy="48" rx="13" ry="22" fill="#fb923c" opacity="0.6" />
          <circle cx="35" cy="45" r="2.8" fill="#fef08a" />
          <circle cx="53" cy="45" r="2.8" fill="#fef08a" />
          <path d="M36 55 Q44 61 52 55" stroke="#fef08a" strokeWidth="2.4" strokeLinecap="round" fill="none" />
        </svg>
      );

    case "valentines-day":
    case "qixi":
      // 粉紫双星爱心
      return (
        <svg viewBox="0 0 88 88" className="h-[68px] w-[68px] drop-shadow-[0_0_14px_rgba(244,114,182,0.5)]">
          <path d="M44 70 C44 70 16 53 16 33 C16 22 24 15 33 15 C39 15 42.5 18.5 44 22 C45.5 18.5 49 15 55 15 C64 15 72 22 72 33 C72 53 44 70 44 70 Z" fill="#ec4899" opacity="0.82" stroke="#fbcfe8" strokeWidth="2" />
          <circle cx="37" cy="39" r="2" fill="#fff1f2" />
          <circle cx="51" cy="39" r="2" fill="#fff1f2" />
          <path d="M41 44 Q44 47 47 44" stroke="#fff1f2" strokeWidth="1.8" strokeLinecap="round" fill="none" />
          <circle cx="23" cy="20" r="2.5" fill="#fde047" />
          <circle cx="67" cy="58" r="2.2" fill="#bae6fd" />
        </svg>
      );

    case "mothers-day":
    case "fathers-day":
      return (
        <svg viewBox="0 0 88 88" className="h-[68px] w-[68px] drop-shadow-[0_0_14px_rgba(244,114,182,0.4)]">
          <path
            d="M44 74 C44 74 14 56 14 34 C14 22 23 14 33 14 C39 14 42.5 17.5 44 21 C45.5 17.5 49 14 55 14 C65 14 74 22 74 34 C74 56 44 74 44 74 Z"
            fill={id === "mothers-day" ? "#f472b6" : "#38bdf8"}
            opacity="0.25"
            stroke={id === "mothers-day" ? "#fbcfe8" : "#bae6fd"}
            strokeWidth="2"
          />
          <circle cx="36" cy="40" r="8.5" fill="#fef3c7" />
          <circle cx="33.5" cy="39" r="1.2" fill="#1e293b" />
          <circle cx="38.5" cy="39" r="1.2" fill="#1e293b" />
          <path d="M34.5 42 Q36 43.8 37.5 42" stroke="#1e293b" strokeWidth="1.2" strokeLinecap="round" fill="none" />
          <circle cx="53" cy="44" r="7" fill="#fde68a" />
          <circle cx="51" cy="43.2" r="1.1" fill="#1e293b" />
          <circle cx="55" cy="43.2" r="1.1" fill="#1e293b" />
          <path d="M51.7 45.8 Q53 47.2 54.3 45.8" stroke="#1e293b" strokeWidth="1.1" strokeLinecap="round" fill="none" />
          <path d="M27 59 C27 51 45 51 45 59" stroke="#fef3c7" strokeWidth="3.5" strokeLinecap="round" fill="none" />
          <path d="M45 60 C45 54 61 54 61 60" stroke="#fde68a" strokeWidth="3.2" strokeLinecap="round" fill="none" />
        </svg>
      );

    case "spring-festival":
    case "chinese-new-year-eve":
    case "national-day":
      return (
        <svg viewBox="0 0 88 88" className="h-[68px] w-[68px] drop-shadow-[0_0_14px_rgba(251,113,133,0.45)]">
          <line x1="44" y1="8" x2="44" y2="18" stroke="#fcd34d" strokeWidth="2.5" />
          <rect x="34" y="18" width="20" height="5" rx="2.5" fill="#fcd34d" />
          <ellipse cx="44" cy="44" rx="23" ry="20" fill="#ef4444" stroke="#fca5a5" strokeWidth="1.5" />
          <circle cx="37" cy="42" r="2" fill="#450a0a" />
          <circle cx="51" cy="42" r="2" fill="#450a0a" />
          <circle cx="33" cy="45.5" r="2.8" fill="#fde047" opacity="0.6" />
          <circle cx="55" cy="45.5" r="2.8" fill="#fde047" opacity="0.6" />
          <path d="M40.5 46 Q44 49 47.5 46" stroke="#450a0a" strokeWidth="1.6" strokeLinecap="round" fill="none" />
          <rect x="34" y="63" width="20" height="5" rx="2.5" fill="#fcd34d" />
          <line x1="44" y1="68" x2="44" y2="79" stroke="#fcd34d" strokeWidth="2.5" strokeLinecap="round" />
        </svg>
      );

    case "womens-day":
    case "qingming":
    case "teachers-day":
      // 软萌绽放小花朵
      return (
        <svg viewBox="0 0 88 88" className="h-[68px] w-[68px] drop-shadow-[0_0_14px_rgba(244,114,182,0.45)]">
          <path d="M44 48 L44 74" stroke="#4ade80" strokeWidth="3.5" strokeLinecap="round" />
          <ellipse cx="35" cy="64" rx="8" ry="4" transform="rotate(-25 35 64)" fill="#4ade80" />
          <ellipse cx="53" cy="62" rx="8" ry="4" transform="rotate(25 53 62)" fill="#4ade80" />
          {[0, 60, 120, 180, 240, 300].map((deg) => (
            <ellipse
              key={deg}
              cx="44"
              cy="26"
              rx="8"
              ry="12"
              transform={`rotate(${deg} 44 38)`}
              fill={id === "qingming" ? "#86efac" : "#f9a8d4"}
              opacity="0.9"
            />
          ))}
          <circle cx="44" cy="38" r="10.5" fill="#fde047" />
          <circle cx="40.5" cy="37" r="1.4" fill="#1e293b" />
          <circle cx="47.5" cy="37" r="1.4" fill="#1e293b" />
          <path d="M42 40 Q44 42 46 40" stroke="#1e293b" strokeWidth="1.3" strokeLinecap="round" fill="none" />
        </svg>
      );

    case "childrens-day":
    case "youth-day":
      // 追星纸飞机
      return (
        <svg viewBox="0 0 88 88" className="h-[68px] w-[68px] drop-shadow-[0_0_14px_rgba(125,211,252,0.5)]">
          <path d="M16 46 L72 20 L52 68 L40 50 Z" fill="#e0f2fe" stroke="#7dd3fc" strokeWidth="2" strokeLinejoin="round" />
          <path d="M72 20 L40 50 L43 63" stroke="#38bdf8" strokeWidth="2" fill="none" strokeLinejoin="round" />
          <circle cx="24" cy="64" r="3" fill="#fde047" />
          <circle cx="34" cy="70" r="2" fill="#f9a8d4" />
        </svg>
      );

    default:
      // 软萌暖阳微笑小星星（元旦 / 劳动节 / 感恩节）
      return (
        <svg viewBox="0 0 88 88" className="h-[68px] w-[68px] drop-shadow-[0_0_14px_rgba(253,224,71,0.5)]">
          <path
            d="M44 12 L52 32 L74 34 L57 48 L62 70 L44 58 L26 70 L31 48 L14 34 L36 32 Z"
            fill="#fde68a"
            stroke="#fef9c3"
            strokeWidth="2"
            strokeLinejoin="round"
          />
          <circle cx="39" cy="43" r="1.9" fill="#1e293b" />
          <circle cx="49" cy="43" r="1.9" fill="#1e293b" />
          <circle cx="35.5" cy="46.2" r="2.4" fill="#fda4af" opacity="0.75" />
          <circle cx="52.5" cy="46.2" r="2.4" fill="#fda4af" opacity="0.75" />
          <path d="M41.5 46.5 Q44 48.8 46.5 46.5" stroke="#1e293b" strokeWidth="1.5" strokeLinecap="round" fill="none" />
        </svg>
      );
  }
}

/** 节日限定挂件：desktop 端位于左侧留白悬浮，mobile/平板端以紧凑横条展示在内容顶部（绝不遮挡正文）；仅博主可见预览切换 */
export function FestivalDecor({
  isAdmin = false,
  variant = "desktop",
}: {
  isAdmin?: boolean;
  variant?: "desktop" | "mobile";
}) {
  const [festival, setFestival] = useState<FestivalInfo | null>(null);
  const [dismissed, setDismissed] = useState(false);
  const [canPreview, setCanPreview] = useState(isAdmin);

  useEffect(() => {
    setCanPreview(isAdmin);
  }, [isAdmin]);

  useEffect(() => {
    const now = new Date();
    const today = detectTodayFestival(now);
    // 有节日显示节日限定小卡；无节日自动显示今日日期 + 三只小猫玩耍动画！
    setFestival(today ?? buildDailyCatCard(now));

    let active = true;
    async function syncAdminPreview() {
      const supabase = createClient();
      if (!supabase) {
        if (active) setCanPreview(false);
        return;
      }
      const {
        data: { user },
      } = await supabase.auth.getUser();
      if (!user) {
        if (active) setCanPreview(false);
        return;
      }
      const { data: adminRow } = await supabase
        .from("admin_users")
        .select("user_id")
        .eq("user_id", user.id)
        .maybeSingle();
      if (active) setCanPreview(Boolean(adminRow));
    }

    window.addEventListener(AUTH_CHANGE_EVENT, syncAdminPreview);
    return () => {
      active = false;
      window.removeEventListener(AUTH_CHANGE_EVENT, syncAdminPreview);
    };
  }, []);

  if (!festival || dismissed) return null;

  const previewList: FestivalId[] = ["daily", ...ALL_FESTIVAL_IDS];
  const currentIndex = previewList.indexOf(festival.id);

  function cyclePreview() {
    if (!festival) return;
    const idx = previewList.indexOf(festival.id);
    const nextId = previewList[(idx + 1) % previewList.length];
    setFestival(nextId === "daily" ? buildDailyCatCard(new Date()) : FESTIVALS[nextId]);
  }

  if (variant === "mobile") {
    return (
      <AnimatePresence mode="wait">
        <motion.div
          key={`m-${festival.id}`}
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -10 }}
          transition={{ duration: 0.35 }}
          aria-label="移动端节日限定小卡"
          className={`mb-4 flex items-center justify-between gap-3 rounded-2xl border bg-gradient-to-r px-3.5 py-2.5 shadow-[0_8px_24px_rgba(4,9,24,0.45)] backdrop-blur-xl xl:hidden ${festival.accent}`}
        >
          <div className="flex min-w-0 items-center gap-2.5">
            <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-slate-950/35 p-1 [&_svg]:h-9 [&_svg]:w-9">
              <FestivalArtwork id={festival.id} />
            </div>
            <div className="min-w-0">
              <div className="flex items-center gap-1 font-mono text-[10px] opacity-85">
                <Sparkles className="h-3 w-3 shrink-0" />
                <span className="truncate">{festival.name}</span>
              </div>
              <p className="truncate text-xs font-medium text-white/95">
                {festival.greeting}
              </p>
            </div>
          </div>

          <div className="flex shrink-0 items-center gap-1">
            {canPreview && (
              <button
                type="button"
                onClick={cyclePreview}
                title="仅博主可见：切换预览节日"
                className="inline-flex items-center gap-0.5 rounded-lg border border-white/15 bg-white/[0.08] px-2 py-1 font-mono text-[10px] text-white/90"
              >
                <span>
                  {currentIndex + 1}/{previewList.length}
                </span>
                <ChevronRight className="h-3 w-3" />
              </button>
            )}
            <button
              type="button"
              onClick={() => setDismissed(true)}
              title="收起"
              className="rounded-md p-1 opacity-70 hover:bg-white/10 hover:opacity-100"
            >
              <X className="h-3.5 w-3.5" />
            </button>
          </div>
        </motion.div>
      </AnimatePresence>
    );
  }

  return (
    <AnimatePresence mode="wait">
      <motion.aside
        key={festival.id}
        initial={{ opacity: 0, x: -24 }}
        animate={{ opacity: 1, x: 0 }}
        exit={{ opacity: 0, x: -24 }}
        transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
        aria-label="节日限定挂件"
        className={`fixed left-5 top-28 z-30 hidden w-44 rounded-2xl border bg-gradient-to-br p-3.5 shadow-[0_14px_36px_rgba(4,9,24,0.55)] backdrop-blur-2xl xl:block ${festival.accent}`}
      >
        <div className="mb-1 flex items-center justify-between gap-1">
          <span className="inline-flex items-center gap-1 truncate font-mono text-[10px] tracking-wide opacity-90">
            <Sparkles className="h-3 w-3 shrink-0" />
            <span className="truncate">{festival.name}</span>
          </span>
          <button
            type="button"
            onClick={() => setDismissed(true)}
            title="收起节日挂件"
            className="shrink-0 rounded-md p-0.5 opacity-60 transition hover:bg-white/10 hover:opacity-100"
          >
            <X className="h-3.5 w-3.5" />
          </button>
        </div>

        <motion.div
          animate={{ y: [0, -4, 0] }}
          transition={{ duration: 3.4, repeat: Infinity, ease: "easeInOut" }}
          className="my-2 flex justify-center"
        >
          <FestivalArtwork id={festival.id} />
        </motion.div>

        <p className="text-center text-xs font-medium leading-5 text-white/95">
          {festival.greeting}
        </p>

        {canPreview && (
          <button
            type="button"
            onClick={cyclePreview}
            title="仅博主可见：循环预览全部 22 个节日"
            className="mt-2.5 flex w-full items-center justify-center gap-0.5 rounded-lg border border-white/15 bg-white/[0.06] py-1 font-mono text-[10px] text-white/80 transition hover:bg-white/[0.12] hover:text-white"
          >
            <span>
              预览 ({currentIndex + 1}/{previewList.length})
            </span>
            <ChevronRight className="h-3 w-3" />
          </button>
        )}
      </motion.aside>
    </AnimatePresence>
  );
}
