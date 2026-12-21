"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion } from "framer-motion";
import {
  CatAlgoIcon,
  CatFlameIcon,
  CatHomeIcon,
  CatProjectIcon,
  CatShieldIcon,
} from "@/components/CatIcons";

const MOBILE_TABS = [
  { href: "/", label: "首页", icon: CatHomeIcon },
  { href: "/algorithms", label: "算法", icon: CatAlgoIcon },
  { href: "/projects", label: "项目", icon: CatProjectIcon },
  { href: "/never-give-up", label: "廿泊", icon: CatFlameIcon },
  { href: "/login", label: "我的", icon: CatShieldIcon },
];

export function MobileBottomNav() {
  const pathname = usePathname();

  const isActive = (href: string) => {
    if (href === "/") return pathname === "/";
    return pathname.startsWith(href);
  };

  return (
    <nav
      aria-label="移动端底部导航"
      className="fixed inset-x-0 bottom-0 z-50 border-t border-white/[0.08] bg-[#111930]/88 backdrop-blur-2xl md:hidden"
      style={{ paddingBottom: "env(safe-area-inset-bottom)" }}
    >
      <div className="mx-auto grid max-w-md grid-cols-5 px-2 py-1.5">
        {MOBILE_TABS.map(({ href, label, icon: Icon }) => {
          const active = isActive(href);
          return (
            <Link
              key={href}
              href={href}
              className={`relative flex flex-col items-center justify-center gap-0.5 rounded-xl py-1.5 transition-colors ${
                active ? "text-sky-200" : "text-slate-400 active:text-slate-200"
              }`}
            >
              {active && (
                <motion.span
                  layoutId="mobile-tab-pill"
                  transition={{ type: "spring", stiffness: 420, damping: 32 }}
                  className="absolute inset-x-1.5 inset-y-0.5 -z-10 rounded-xl border border-sky-300/25 bg-sky-400/15"
                />
              )}
              <Icon className={`h-5 w-5 transition-transform ${active ? "scale-105 text-sky-300" : ""}`} />
              <span className="text-[10px] font-medium">{label}</span>
            </Link>
          );
        })}
      </div>
    </nav>
  );
}
