"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion } from "framer-motion";
import { ArrowUp } from "lucide-react";
import {
  CatAlgoIcon,
  CatFlameIcon,
  CatHomeIcon,
  CatProjectIcon,
  CatShieldIcon,
} from "@/components/CatIcons";

const DOCK_ITEMS = [
  { href: "/", label: "首页", icon: CatHomeIcon },
  { href: "/algorithms", label: "算法总结", icon: CatAlgoIcon },
  { href: "/projects", label: "项目展示", icon: CatProjectIcon },
  { href: "/never-give-up", label: "廿泊 never give up", icon: CatFlameIcon },
  { href: "/admin", label: "博主后台", icon: CatShieldIcon },
];

export function FloatingQuickNav() {
  const pathname = usePathname();

  const isActive = (href: string) => {
    if (href === "/") return pathname === "/";
    return pathname.startsWith(href);
  };

  return (
    <motion.aside
      initial={{ opacity: 0, x: 20 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
      aria-label="右侧快捷导航栏"
      className="fixed right-5 top-1/2 z-40 hidden -translate-y-1/2 flex-col items-center gap-1.5 rounded-2xl border border-white/[0.1] bg-[#141e38]/80 p-1.5 shadow-[0_14px_40px_rgba(4,9,24,0.65)] backdrop-blur-2xl xl:flex"
    >
      {DOCK_ITEMS.map(({ href, label, icon: Icon }) => {
        const active = isActive(href);
        return (
          <Link
            key={href}
            href={href}
            title={label}
            className={`group relative flex h-10 w-10 items-center justify-center rounded-xl transition ${
              active
                ? "bg-sky-400/20 text-sky-200 shadow-[inset_0_0_0_1px_rgba(125,211,252,0.4)]"
                : "text-slate-400 hover:bg-white/[0.07] hover:text-white"
            }`}
          >
            <Icon className="h-4 w-4" />
            <span className="pointer-events-none absolute right-12 whitespace-nowrap rounded-lg border border-white/10 bg-[#141e38]/95 px-2.5 py-1 text-xs text-slate-100 opacity-0 shadow-lg transition group-hover:opacity-100">
              {label}
            </span>
          </Link>
        );
      })}

      <div className="my-0.5 h-px w-6 bg-white/10" />

      <button
        type="button"
        title="回到顶部"
        onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
        className="flex h-10 w-10 items-center justify-center rounded-xl text-slate-400 transition hover:bg-white/[0.07] hover:text-sky-300"
      >
        <ArrowUp className="h-4 w-4" />
      </button>
    </motion.aside>
  );
}
