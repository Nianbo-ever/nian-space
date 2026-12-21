"use client";

import { motion, useScroll, useTransform } from "framer-motion";

/**
 * 桌面端左右留白处的《你的名字》风格黄昏彗星 + 绯红结绳 + 逢魔湖畔动态艺术画卷
 * - 纯矢量 SVG + GPU 合成层动效：4K 无损锐利、零图片加载负担、绝不卡顿
 * - 仅在宽屏（xl 及以上）渲染，手机/平板自动隐藏
 * - 随页面上下滚动产生柔和视差漂移
 */
export function TwilightSideMurals() {
  const { scrollYProgress } = useScroll();
  const leftY = useTransform(scrollYProgress, [0, 1], [-14, 42]);
  const rightY = useTransform(scrollYProgress, [0, 1], [18, -36]);

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 -z-[5] hidden overflow-hidden xl:block"
    >
      {/* 左侧留白：《你的名字》青紫分裂彗星 + 飘动绯红结绳（结 / Musubi） */}
      <motion.div
        style={{ y: leftY }}
        className="absolute left-0 top-16 bottom-0 w-[220px] opacity-75 2xl:w-[300px] 2xl:opacity-85"
      >
        <svg
          viewBox="0 0 280 900"
          preserveAspectRatio="xMinYMid slice"
          className="h-full w-full"
        >
          <defs>
            <linearGradient id="leftDuskGlow" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#38bdf8" stopOpacity="0.22" />
              <stop offset="45%" stopColor="#818cf8" stopOpacity="0.14" />
              <stop offset="78%" stopColor="#f472b6" stopOpacity="0.16" />
              <stop offset="100%" stopColor="#0d1324" stopOpacity="0" />
            </linearGradient>
            <linearGradient id="cometBlue" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#e0f2fe" stopOpacity="0.95" />
              <stop offset="45%" stopColor="#38bdf8" stopOpacity="0.7" />
              <stop offset="100%" stopColor="#818cf8" stopOpacity="0" />
            </linearGradient>
            <linearGradient id="cometPink" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#fdf2f8" stopOpacity="0.9" />
              <stop offset="45%" stopColor="#f472b6" stopOpacity="0.65" />
              <stop offset="100%" stopColor="#c084fc" stopOpacity="0" />
            </linearGradient>
            <linearGradient id="redCord" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#fb7185" stopOpacity="0" />
              <stop offset="25%" stopColor="#f43f5e" stopOpacity="0.85" />
              <stop offset="75%" stopColor="#fb7185" stopOpacity="0.75" />
              <stop offset="100%" stopColor="#f43f5e" stopOpacity="0" />
            </linearGradient>
            <filter id="softGlow" x="-40%" y="-40%" width="180%" height="180%">
              <feGaussianBlur stdDeviation="5" result="blur" />
              <feMerge>
                <feMergeNode in="blur" />
                <feMergeNode in="SourceGraphic" />
              </feMerge>
            </filter>
          </defs>

          {/* 暮色晕染底光 */}
          <rect x="0" y="0" width="240" height="900" fill="url(#leftDuskGlow)" />

          {/* 青紫分裂彗星主尾迹（《你的名字》经典双尾构图） */}
          <g filter="url(#softGlow)">
            <path
              d="M 195 155 Q 115 245 35 350"
              stroke="url(#cometBlue)"
              strokeWidth="4.5"
              strokeLinecap="round"
              fill="none"
            />
            <path
              d="M 190 165 Q 125 270 58 395"
              stroke="url(#cometPink)"
              strokeWidth="2.8"
              strokeLinecap="round"
              fill="none"
            />
            {/* 彗星核 */}
            <circle cx="195" cy="155" r="5" fill="#ffffff" />
            <circle cx="195" cy="155" r="13" fill="#7dd3fc" opacity="0.35" />
            {/* 彗星分裂微星芒 */}
            <path
              d="M195 137 L197 153 L213 155 L197 157 L195 173 L193 157 L177 155 L193 153 Z"
              fill="#e0f2fe"
              opacity="0.9"
            />
          </g>

          {/* 随风飘动的绯红结绳（结 / Musubi） */}
          <motion.path
            animate={{ d: [
              "M 62 320 C 120 420 18 520 96 635 C 145 710 64 790 88 875",
              "M 62 320 C 132 430 28 530 106 645 C 152 720 56 795 82 875",
              "M 62 320 C 120 420 18 520 96 635 C 145 710 64 790 88 875",
            ]}}
            transition={{ duration: 9, repeat: Infinity, ease: "easeInOut" }}
            d="M 62 320 C 120 420 18 520 96 635 C 145 710 64 790 88 875"
            stroke="url(#redCord)"
            strokeWidth="2.6"
            strokeLinecap="round"
            fill="none"
            filter="url(#softGlow)"
          />
          <motion.path
            animate={{ d: [
              "M 76 340 C 134 440 32 540 108 650 C 156 720 78 800 98 880",
              "M 76 340 C 118 430 18 525 94 640 C 142 710 70 795 92 880",
              "M 76 340 C 134 440 32 540 108 650 C 156 720 78 800 98 880",
            ]}}
            transition={{ duration: 11, repeat: Infinity, ease: "easeInOut" }}
            d="M 76 340 C 134 440 32 540 108 650 C 156 720 78 800 98 880"
            stroke="url(#redCord)"
            strokeWidth="1.4"
            strokeLinecap="round"
            fill="none"
            opacity="0.6"
          />

          {/* 柔美星尘与黄昏云影 */}
          <circle cx="48" cy="210" r="2.2" fill="#fde68a" opacity="0.8" />
          <circle cx="140" cy="295" r="1.8" fill="#f9a8d4" opacity="0.8" />
          <circle cx="88" cy="485" r="2.5" fill="#7dd3fc" opacity="0.7" />
          <circle cx="152" cy="590" r="1.6" fill="#fde68a" opacity="0.75" />
          <circle cx="42" cy="720" r="2" fill="#c4b5fd" opacity="0.7" />

          {/* 底部暮色山峦与云雾剪影 */}
          <path
            d="M0 760 Q70 720 140 765 T260 800 L260 900 L0 900 Z"
            fill="#172342"
            opacity="0.55"
          />
          <path
            d="M0 815 Q90 780 175 828 L250 900 L0 900 Z"
            fill="#0d1324"
            opacity="0.75"
          />
        </svg>
      </motion.div>

      {/* 右侧留白：《你的名字》逢魔时刻（黄昏之时）夕照云霞 + 远山鸟居湖影 */}
      <motion.div
        style={{ y: rightY }}
        className="absolute right-0 top-16 bottom-0 w-[220px] opacity-75 2xl:w-[300px] 2xl:opacity-85"
      >
        <svg
          viewBox="0 0 280 900"
          preserveAspectRatio="xMaxYMid slice"
          className="h-full w-full"
        >
          <defs>
            <linearGradient id="rightKataware" x1="1" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#818cf8" stopOpacity="0.18" />
              <stop offset="48%" stopColor="#c084fc" stopOpacity="0.16" />
              <stop offset="76%" stopColor="#fb923c" stopOpacity="0.2" />
              <stop offset="100%" stopColor="#0d1324" stopOpacity="0" />
            </linearGradient>
            <radialGradient id="duskSun" cx="72%" cy="62%" r="48%">
              <stop offset="0%" stopColor="#fde68a" stopOpacity="0.45" />
              <stop offset="40%" stopColor="#f472b6" stopOpacity="0.24" />
              <stop offset="100%" stopColor="#0d1324" stopOpacity="0" />
            </radialGradient>
            <linearGradient id="shootingStarR" x1="1" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#fef3c7" stopOpacity="0.95" />
              <stop offset="50%" stopColor="#f9a8d4" stopOpacity="0.55" />
              <stop offset="100%" stopColor="#818cf8" stopOpacity="0" />
            </linearGradient>
          </defs>

          <rect x="40" y="0" width="240" height="900" fill="url(#rightKataware)" />
          <circle cx="205" cy="560" r="155" fill="url(#duskSun)" />

          {/* 划过右侧天际的细碎流星 */}
          <path
            d="M 245 140 L 135 235"
            stroke="url(#shootingStarR)"
            strokeWidth="2.4"
            strokeLinecap="round"
          />
          <circle cx="245" cy="140" r="3" fill="#fffbeb" />
          <path
            d="M 220 265 L 155 318"
            stroke="url(#shootingStarR)"
            strokeWidth="1.5"
            strokeLinecap="round"
            opacity="0.7"
          />

          {/* 右侧呼应飘动的绯红结绳 */}
          <motion.path
            animate={{ d: [
              "M 218 85 C 165 190 252 290 188 405 C 145 485 225 560 202 645",
              "M 218 85 C 152 180 242 280 176 395 C 138 475 232 555 208 645",
              "M 218 85 C 165 190 252 290 188 405 C 145 485 225 560 202 645",
            ]}}
            transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
            d="M 218 85 C 165 190 252 290 188 405 C 145 485 225 560 202 645"
            stroke="url(#redCord)"
            strokeWidth="2.2"
            strokeLinecap="round"
            fill="none"
            opacity="0.8"
          />

          {/* 远山山脊 + 极简小鸟居剪影（逢魔时刻意境） */}
          <g opacity="0.65">
            <path
              d="M 35 765 Q 130 705 215 732 L 280 718 L 280 900 L 20 900 Z"
              fill="#192444"
            />
            {/* 山顶小鸟居剪影 */}
            <g transform="translate(188, 694)" fill="#f43f5e" opacity="0.72">
              <rect x="0" y="4" width="32" height="3.2" rx="1.5" />
              <rect x="3" y="10" width="26" height="2.4" rx="1" />
              <rect x="7" y="6" width="3" height="24" />
              <rect x="22" y="6" width="3" height="24" />
            </g>
            {/* 湖面柔光波纹 */}
            <ellipse cx="195" cy="795" rx="52" ry="3" fill="#fde68a" opacity="0.32" />
            <ellipse cx="205" cy="812" rx="34" ry="2.2" fill="#f9a8d4" opacity="0.28" />
            <ellipse cx="185" cy="828" rx="22" ry="1.8" fill="#7dd3fc" opacity="0.26" />
          </g>

          {/* 右侧微光星点 */}
          <circle cx="170" cy="180" r="2" fill="#bae6fd" opacity="0.8" />
          <circle cx="235" cy="360" r="2.4" fill="#fde68a" opacity="0.75" />
          <circle cx="145" cy="510" r="1.8" fill="#f9a8d4" opacity="0.7" />
        </svg>
      </motion.div>
    </div>
  );
}
