"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import {
  ArrowRight,
  LogIn,
  LogOut,
  ShieldCheck,
  Sparkles,
  UserCheck,
  UserRound,
} from "lucide-react";
import { createClient } from "@/lib/supabase/client";
import {
  AUTH_CHANGE_EVENT,
  clearGuestProfile,
  createOrGetGuestProfile,
  getGuestProfile,
  type GuestProfile,
} from "@/lib/guest";
import { Reveal } from "@/components/MotionPrimitives";

interface LoginPortalProps {
  configured: boolean;
  userEmail: string | null;
  isAdmin: boolean;
}

export function LoginPortal({ configured, userEmail, isAdmin }: LoginPortalProps) {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [guestLoading, setGuestLoading] = useState(false);
  const [message, setMessage] = useState<{ type: "ok" | "err"; text: string } | null>(
    null
  );
  const [guest, setGuest] = useState<GuestProfile | null>(null);

  useEffect(() => {
    setGuest(getGuestProfile());
  }, []);

  async function handleAccountLogin(e: React.FormEvent) {
    e.preventDefault();
    const supabase = createClient();
    if (!supabase) {
      setMessage({ type: "err", text: "Supabase 尚未配置。" });
      return;
    }

    setLoading(true);
    setMessage(null);

    const { data, error } = await supabase.auth.signInWithPassword({
      email: email.trim(),
      password,
    });

    if (error || !data.user) {
      setLoading(false);
      setMessage({ type: "err", text: `登录失败：${error?.message ?? "请检查邮箱和密码"}` });
      return;
    }

    // 清除本地游客身份，改为真实账号会话
    clearGuestProfile();

    // 登录后自动根据数据库 admin_users 判断是否具有管理员权限
    const { data: adminRow } = await supabase
      .from("admin_users")
      .select("user_id")
      .eq("user_id", data.user.id)
      .maybeSingle();

    window.dispatchEvent(new Event(AUTH_CHANGE_EVENT));
    setLoading(false);

    if (adminRow) {
      setMessage({ type: "ok", text: "已识别为管理员身份，正在进入博主后台..." });
      router.push("/admin");
      router.refresh();
    } else {
      setMessage({
        type: "ok",
        text: "登录成功！当前为普通访客账号，可自由浏览与评论，正在返回首页...",
      });
      router.push("/");
      router.refresh();
    }
  }

  async function handleGuestLogin() {
    setGuestLoading(true);
    setMessage(null);

    const supabase = createClient();
    if (supabase) {
      // 若之前登录过其他账号先退出
      if (userEmail) {
        await supabase.auth.signOut();
      }
      // 如果 Supabase 后台开启了匿名登录则顺带创建匿名会话；未开启也不影响，平滑降级为本地唯一访客 ID
      try {
        await supabase.auth.signInAnonymously();
      } catch {
        // 忽略匿名登录未开启时的错误，使用下方自动分配的访客 ID
      }
    }

    const profile = createOrGetGuestProfile();
    setGuest(profile);
    setGuestLoading(false);
    setMessage({
      type: "ok",
      text: `已为你自动分配访客身份：${profile.name}（ID: ${profile.id}），可直接浏览与评论！`,
    });
    router.refresh();
  }

  async function handleSignOut() {
    const supabase = createClient();
    if (supabase) {
      await supabase.auth.signOut();
    }
    clearGuestProfile();
    setGuest(null);
    setMessage({ type: "ok", text: "已退出当前身份。" });
    router.refresh();
  }

  return (
    <div className="mx-auto max-w-4xl space-y-6">
      <Reveal>
        <div className="glass-card rounded-[28px] p-6 sm:p-8">
          <div className="inline-flex items-center gap-1.5 rounded-full border border-sky-300/30 bg-sky-400/12 px-3 py-1 font-mono text-[11px] text-sky-200">
            <Sparkles className="h-3.5 w-3.5" />
            <span>NIANSPACE ACCESS</span>
          </div>
          <h1 className="mt-3 text-2xl font-bold text-white sm:text-3xl">
            身份登录中心
          </h1>
          <p className="mt-1.5 text-sm text-slate-300">
            访客免邮箱一键分配专属 ID 即可浏览互动；邮箱密码登录仅作博主专属后台入口。
          </p>

          {/* 当前已登录状态条 */}
          {(userEmail || guest) && (
            <div className="mt-5 flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-white/10 bg-white/[0.04] p-4">
              <div className="flex items-center gap-3">
                <span
                  className={`flex h-10 w-10 items-center justify-center rounded-xl border ${
                    isAdmin
                      ? "border-violet-300/40 bg-violet-400/20 text-violet-200"
                      : "border-sky-300/40 bg-sky-400/20 text-sky-200"
                  }`}
                >
                  {isAdmin ? (
                    <ShieldCheck className="h-5 w-5" />
                  ) : (
                    <UserCheck className="h-5 w-5" />
                  )}
                </span>
                <div>
                  <p className="text-sm font-semibold text-white">
                    {userEmail
                      ? isAdmin
                        ? `管理员：${userEmail}`
                        : `普通账号：${userEmail}`
                      : `游客身份：${guest?.name}`}
                  </p>
                  <p className="font-mono text-xs text-slate-400">
                    {isAdmin
                      ? "权限：编辑/隐藏文章与项目 · 管理全站评论"
                      : `权限：浏览公开内容 · 互动评论${guest ? ` · ID: ${guest.id}` : ""}`}
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-2">
                {isAdmin && (
                  <Link
                    href="/admin"
                    className="inline-flex items-center gap-1 rounded-xl bg-violet-400/20 px-3.5 py-2 text-xs font-medium text-violet-100 hover:bg-violet-400/30"
                  >
                    进入后台 <ArrowRight className="h-3.5 w-3.5" />
                  </Link>
                )}
                <button
                  type="button"
                  onClick={handleSignOut}
                  className="inline-flex items-center gap-1.5 rounded-xl border border-white/10 bg-white/[0.05] px-3.5 py-2 text-xs text-slate-200 hover:border-rose-300/40 hover:text-rose-200"
                >
                  <LogOut className="h-3.5 w-3.5" />
                  退出
                </button>
              </div>
            </div>
          )}
        </div>
      </Reveal>

      {message && (
        <div
          className={`rounded-2xl border px-4 py-3 text-sm ${
            message.type === "ok"
              ? "border-teal-300/35 bg-teal-400/12 text-teal-100"
              : "border-rose-300/35 bg-rose-400/12 text-rose-100"
          }`}
        >
          {message.text}
        </div>
      )}

      <div className="grid gap-5 md:grid-cols-2">
        {/* 左侧：免邮箱游客一键登录 */}
        <Reveal delay={0.05}>
          <div className="glass-card flex h-full flex-col justify-between rounded-3xl p-6 sm:p-7">
            <div className="space-y-4">
              <span className="inline-flex h-11 w-11 items-center justify-center rounded-2xl border border-sky-300/35 bg-sky-400/18 text-sky-200">
                <UserRound className="h-5 w-5" />
              </span>
              <div>
                <h2 className="text-xl font-bold text-white">游客免注册快捷登录</h2>
                <p className="mt-1.5 text-sm leading-6 text-slate-300">
                  无需填写邮箱和密码，点击下方按钮自动分配专属访客 ID，直接畅游空间并发表评论。
                </p>
              </div>

              <div className="rounded-xl border border-white/10 bg-slate-900/50 p-3.5 font-mono text-xs text-slate-300">
                自动分配示例：<span className="text-sky-300">访客 #7K2M</span>（评论时自动填充昵称，可随时修改）
              </div>
            </div>

            <div className="mt-6 space-y-2.5">
              <button
                type="button"
                disabled={guestLoading}
                onClick={handleGuestLogin}
                className="flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-sky-400 to-teal-300 py-3 text-sm font-semibold text-slate-950 shadow-[0_8px_24px_rgba(56,189,248,0.28)] transition hover:brightness-105 disabled:opacity-50"
              >
                <Sparkles className="h-4 w-4" />
                <span>{guestLoading ? "分配 ID 中..." : "一键游客登录（自动分配 ID）"}</span>
              </button>
              <Link
                href="/"
                className="flex w-full items-center justify-center gap-1 rounded-xl border border-white/10 bg-white/[0.04] py-2.5 text-xs text-slate-300 hover:text-white"
              >
                直接返回首页浏览 <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            </div>
          </div>
        </Reveal>

        {/* 右侧：账号密码登录（自动判断管理员权限） */}
        <Reveal delay={0.1}>
          <div className="glass-card flex h-full flex-col justify-between rounded-3xl p-6 sm:p-7">
            <div className="space-y-4">
              <span className="inline-flex h-11 w-11 items-center justify-center rounded-2xl border border-violet-300/35 bg-violet-400/18 text-violet-200">
                <ShieldCheck className="h-5 w-5" />
              </span>
              <div>
                <h2 className="text-xl font-bold text-white">博主专属登录</h2>
                <p className="mt-1.5 text-sm leading-6 text-slate-300">
                  仅面向空间主人开放，不对外提供邮箱注册。登录后自动校验管理员权限并解锁创作与隐藏帖子功能。
                </p>
              </div>
            </div>

            <form onSubmit={handleAccountLogin} className="mt-5 space-y-3.5">
              <input
                type="email"
                required
                disabled={!configured}
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="邮箱地址"
                className="w-full rounded-xl border border-white/12 bg-slate-900/65 px-4 py-2.5 text-sm text-white placeholder:text-slate-400 focus:border-violet-300/55 focus:outline-none"
              />
              <input
                type="password"
                required
                disabled={!configured}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="登录密码"
                className="w-full rounded-xl border border-white/12 bg-slate-900/65 px-4 py-2.5 text-sm text-white placeholder:text-slate-400 focus:border-violet-300/55 focus:outline-none"
              />
              <button
                type="submit"
                disabled={loading || !configured}
                className="flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-indigo-400 to-violet-400 py-3 text-sm font-semibold text-slate-950 shadow-[0_8px_24px_rgba(139,92,246,0.28)] transition hover:brightness-105 disabled:opacity-50"
              >
                <LogIn className="h-4 w-4" />
                <span>{loading ? "校验博主权限中..." : "博主登录"}</span>
              </button>
            </form>
          </div>
        </Reveal>
      </div>
    </div>
  );
}
