"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { Cat, LogIn, UserRound } from "lucide-react";
import {
  CatAlgoIcon,
  CatFlameIcon,
  CatHomeIcon,
  CatProjectIcon,
  CatShieldIcon,
} from "@/components/CatIcons";
import { createClient } from "@/lib/supabase/client";
import { AUTH_CHANGE_EVENT, getGuestProfile, type GuestProfile } from "@/lib/guest";

const NAV_ITEMS = [
  { href: "/", label: "首页", icon: CatHomeIcon },
  { href: "/algorithms", label: "算法总结", icon: CatAlgoIcon },
  { href: "/projects", label: "项目展示", icon: CatProjectIcon },
  { href: "/never-give-up", label: "廿泊 never give up", icon: CatFlameIcon },
];

export function Navbar({
  initialIsAdmin = false,
  initialUserEmail = null,
}: {
  initialIsAdmin?: boolean;
  initialUserEmail?: string | null;
}) {
  const pathname = usePathname();
  const [roleState, setRoleState] = useState<{
    isAdmin: boolean;
    userEmail: string | null;
    guest: GuestProfile | null;
  }>({ isAdmin: initialIsAdmin, userEmail: initialUserEmail, guest: null });

  useEffect(() => {
    setRoleState((prev) => ({
      ...prev,
      isAdmin: initialIsAdmin,
      userEmail: initialUserEmail,
      guest: initialUserEmail ? null : getGuestProfile(),
    }));
  }, [initialIsAdmin, initialUserEmail]);

  useEffect(() => {
    let active = true;

    async function syncIdentity() {
      const guest = getGuestProfile();
      const supabase = createClient();
      if (!supabase) {
        if (active) setRoleState({ isAdmin: false, userEmail: null, guest });
        return;
      }

      const {
        data: { session },
      } = await supabase.auth.getSession();
      const user = session?.user;

      if (!user || !user.email) {
        if (active) setRoleState({ isAdmin: false, userEmail: null, guest });
        return;
      }

      const { data: adminRow } = await supabase
        .from("admin_users")
        .select("user_id")
        .eq("user_id", user.id)
        .maybeSingle();

      if (active) {
        setRoleState({
          isAdmin: Boolean(adminRow),
          userEmail: user.email,
          guest: null,
        });
      }
    }

    // 仅在登录/退出事件时再查一次，切页面不再重复发起网络请求！
    window.addEventListener(AUTH_CHANGE_EVENT, syncIdentity);
    return () => {
      active = false;
      window.removeEventListener(AUTH_CHANGE_EVENT, syncIdentity);
    };
  }, []);

  const isActive = (href: string) => {
    if (href === "/") return pathname === "/";
    return pathname.startsWith(href);
  };

  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-white/[0.08] bg-[#0f172a]/72 backdrop-blur-2xl">
      <div className="mx-auto flex h-14 max-w-6xl items-center justify-between px-4 sm:h-16 sm:px-6 lg:px-8">
        <Link href="/" className="group flex items-center gap-2.5">
          <span className="flex h-8 w-8 items-center justify-center rounded-xl border border-pink-300/30 bg-gradient-to-br from-sky-400/20 via-violet-400/20 to-pink-400/20 text-pink-200 shadow-[0_0_20px_rgba(244,114,182,0.22)] transition duration-300 group-hover:rotate-6 group-hover:scale-105 sm:h-9 sm:w-9">
            <Cat className="h-4 w-4" />
          </span>
          <div className="flex flex-col leading-none">
            <span className="font-mono text-sm font-bold tracking-wider text-slate-100 sm:text-base">
              Nian<span className="text-sky-300">Space</span>
            </span>
            <span className="mt-0.5 font-mono text-[9px] uppercase tracking-[0.22em] text-slate-400">
              Never Give Up
            </span>
          </div>
        </Link>

        {/* 桌面端居中弹簧滑动胶囊导航 */}
        <nav className="hidden items-center gap-1 rounded-2xl border border-white/[0.08] bg-slate-900/55 p-1 backdrop-blur-xl md:flex">
          {NAV_ITEMS.map(({ href, label, icon: Icon }) => {
            const active = isActive(href);
            return (
              <Link
                key={href}
                href={href}
                className={`relative flex items-center gap-1.5 rounded-xl px-3.5 py-1.5 text-sm font-medium transition-colors ${
                  active ? "text-white" : "text-slate-300 hover:text-white"
                }`}
              >
                {active && (
                  <motion.span
                    layoutId="desktop-nav-pill"
                    transition={{ type: "spring", stiffness: 380, damping: 30 }}
                    className="absolute inset-0 -z-10 rounded-xl border border-sky-300/30 bg-gradient-to-r from-sky-400/22 via-indigo-400/22 to-violet-400/22 shadow-[0_0_18px_rgba(56,189,248,0.18)]"
                  />
                )}
                <Icon className={`h-4 w-4 ${active ? "text-sky-300" : ""}`} />
                <span>{label}</span>
              </Link>
            );
          })}
        </nav>

        {/* 右侧智能身份入口：管理员直达后台，游客显示自动分配的 ID，未登录显示登录/游客入口 */}
        <div className="flex items-center gap-2">
          {roleState.isAdmin ? (
            <Link
              href="/admin"
              className={`inline-flex items-center gap-1.5 rounded-xl border px-3 py-1.5 font-mono text-xs transition ${
                pathname.startsWith("/admin")
                  ? "border-violet-300/50 bg-violet-500/25 text-violet-100"
                  : "border-violet-300/30 bg-violet-500/15 text-violet-200 hover:border-violet-300/60"
              }`}
            >
              <CatShieldIcon className="h-3.5 w-3.5 text-violet-300" />
              <span>博主后台</span>
            </Link>
          ) : roleState.guest ? (
            <Link
              href="/login"
              className="inline-flex items-center gap-1.5 rounded-xl border border-sky-300/30 bg-sky-400/15 px-3 py-1.5 font-mono text-xs text-sky-100 transition hover:border-sky-300/55"
            >
              <UserRound className="h-3.5 w-3.5 text-sky-300" />
              <span>{roleState.guest.name}</span>
            </Link>
          ) : (
            <Link
              href="/login"
              className={`inline-flex items-center gap-1.5 rounded-xl border px-3 py-1.5 font-mono text-xs transition ${
                pathname.startsWith("/login")
                  ? "border-sky-300/45 bg-sky-500/20 text-sky-100"
                  : "border-white/12 bg-slate-800/65 text-slate-200 hover:border-sky-300/40 hover:text-white"
              }`}
            >
              <LogIn className="h-3.5 w-3.5 text-sky-300" />
              <span>登录 / 游客</span>
            </Link>
          )}
        </div>
      </div>
    </header>
  );
}
