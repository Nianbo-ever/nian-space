"use client";

import Image from "next/image";
import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Cat, Sparkles } from "lucide-react";

const HEALING_SLIDES = [
  {
    src: "/images/gouache-healing-1.jpg",
    tag: "湖畔布偶喵",
    quote: "慢慢来，湖面和星光都在陪你发光喵",
  },
  {
    src: "/images/gouache-healing-2.jpg",
    tag: "暖灯橘猫",
    quote: "写完这一行代码，摸摸打盹的小橘猫吧",
  },
  {
    src: "/images/gouache-healing-3.jpg",
    tag: "星野双喵",
    quote: "抬头看银河，总有温柔与你并肩同行",
  },
];

export function HealingGallery() {
  const [active, setActive] = useState(0);
  const current = HEALING_SLIDES[active];

  return (
    <section className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <h2 className="flex items-center gap-2 text-lg font-bold text-white">
          <Cat className="h-4 w-4 text-pink-300" />
          <span>猫猫治愈馆</span>
        </h2>

        <div className="flex items-center gap-1.5">
          {HEALING_SLIDES.map((slide, idx) => (
            <button
              key={slide.tag}
              type="button"
              onClick={() => setActive(idx)}
              className={`rounded-full px-3 py-1 text-xs transition ${
                active === idx
                  ? "border border-pink-200/40 bg-pink-400/20 text-pink-100"
                  : "border border-white/10 bg-white/[0.04] text-slate-300 hover:text-white"
              }`}
            >
              {slide.tag}
            </button>
          ))}
        </div>
      </div>

      <div className="glass-card relative overflow-hidden rounded-[26px]">
        <div className="relative h-56 w-full sm:h-72 md:h-80">
          <AnimatePresence mode="wait">
            <motion.div
              key={current.src}
              initial={{ opacity: 0, scale: 1.04 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.98 }}
              transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
              className="absolute inset-0"
            >
              <Image
                src={current.src}
                alt={current.tag}
                fill
                className="object-cover"
                sizes="100vw"
              />
            </motion.div>
          </AnimatePresence>

          <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#11182c] via-[#11182c]/25 to-transparent" />

          <div className="absolute inset-x-0 bottom-0 flex flex-col justify-between gap-3 p-5 sm:flex-row sm:items-end sm:p-7">
            <motion.div
              key={current.quote}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4 }}
              className="space-y-1.5"
            >
              <span className="inline-flex items-center gap-1.5 rounded-full border border-amber-200/35 bg-amber-300/15 px-3 py-0.5 font-mono text-[11px] text-amber-100 backdrop-blur">
                <Sparkles className="h-3 w-3" />
                {current.tag}
              </span>
              <p className="text-base font-medium text-white sm:text-xl">
                {current.quote}
              </p>
            </motion.div>

            <div className="flex items-center gap-2">
              {HEALING_SLIDES.map((slide, idx) => (
                <button
                  key={slide.src}
                  type="button"
                  onClick={() => setActive(idx)}
                  aria-label={slide.tag}
                  className={`relative h-10 w-16 overflow-hidden rounded-lg border transition sm:h-11 sm:w-20 ${
                    active === idx
                      ? "scale-105 border-pink-200/70 shadow-[0_0_16px_rgba(249,168,212,0.45)]"
                      : "border-white/15 opacity-65 hover:opacity-100"
                  }`}
                >
                  <Image
                    src={slide.src}
                    alt={slide.tag}
                    fill
                    className="object-cover"
                    sizes="80px"
                  />
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
