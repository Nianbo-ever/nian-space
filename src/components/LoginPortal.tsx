"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowRight,
  CheckCircle2,
  LogIn,
  LogOut,
  ShieldCheck,
  Sparkles,
  UserCheck,
  UserRound,
  X,
} from "lucide-react";
import { createClient } from "@/lib/supabase/client";
import {
  AUTH_CHANGE_EVENT,
  clearGuestProfile,
  createOrGetGuestProfile,
  getGuestProfile,
  type GuestProfile,
} from "@/lib/guest";

interface LoginPortalProps {
  configured: boolean;
  userEmail: string | null;
  isAdmin: boolean;
}

/** 游客登录成功后的软萌猫猫提示弹窗 */
function GuestCatSuccessModal({
  guest,
  onClose,
  onGoHome,
}: {
  guest: GuestProfile;
  onClose: () => void;
  onGoHome: () => void;
}) {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-[80] flex items-center justify-center bg-slate-950/70 px-4 backdrop-blur-md"
      onClick={onClose}
    >
      <motion.div
        initial={{ opacity: 0, scale: 0.88, y: 18 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.92, y: 10 }}
        transition={{ type: "spring", stiffness: 360, damping: 26 }}
        onClick={(e) => e.stopPropagation()}
        className="glass-card relative w-full max-w-sm rounded-3xl border border-pink-300/30 p-6 text-center shadow-[0_24px_64px_rgba(4,9,24,0.85)]"
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="关闭弹窗"
          className="absolute right-4 top-4 rounded-lg p-1 text-slate-400 transition hover:bg-white/10 hover:text-white"
        >
          <X className="h-4 w-4" />
        </button>

        {/* 开心招手大眼橘猫 SVG */}
        <motion.div
          animate={{ y: [0, -5, 0] }}
          transition={{ duration: 2.2, repeat: Infinity, ease: "easeInOut" }}
          className="mx-auto mb-3 flex h-24 w-24 items-center justify-center rounded-3xl border border-amber-200/30 bg-gradient-to-br from-amber-300/20 via-pink-400/15 to-sky-400/20"
        >
          <svg viewBox="0 0 80 80" className="h-20 w-20">
            {/* 圆润双耳 */}
            <path d="M 18 34 C 15 24 17 14 23 12 C 28 11 33 17 36 24 Z" fill="#f59e0b" />
            <path d="M 21 31 C 19.5 24 21 18 24 17 C 27 16 30 20 32 24.5 Z" fill="#fed7aa" />
            <path d="M 62 34 C 65 24 63 14 57 12 C 52 11 47 17 44 24 Z" fill="#f59e0b" />
            <path d="M 59 31 C 60.5 24 59 18 56 17 C 53 16 50 20 48 24.5 Z" fill="#fed7aa" />
            {/* 圆滚滚身体 + 脑袋 */}
            <ellipse cx="40" cy="58" rx="19" ry="12" fill="#f59e0b" />
            <ellipse cx="40" cy="40" rx="22" ry="19" fill="#fbbf24" />
            <ellipse cx="40" cy="46" rx="15" ry="10" fill="#fffbeb" opacity="0.95" />
            {/* 额头橘纹 */}
            <path d="M33 24 L35 29 M40 23 L40 29 M47 24 L45 29" stroke="#d97706" strokeWidth="2.2" strokeLinecap="round" />
            {/* 开心弯弯笑眼 + 腮红 */}
            <path d="M27 39 Q31 34 35 39" stroke="#1e293b" strokeWidth="2.4" strokeLinecap="round" fill="none" />
            <path d="M45 39 Q49 34 53 39" stroke="#1e293b" strokeWidth="2.4" strokeLinecap="round" fill="none" />
            <ellipse cx="25" cy="44" rx="4" ry="2.6" fill="#fb7185" opacity="0.7" />
            <ellipse cx="55" cy="44" rx="4" ry="2.6" fill="#fb7185" opacity="0.7" />
            {/* 小鼻子和 ω 嘴 */}
            <path d="M38.5 42.5 Q40 41.7 41.5 42.5 L40 44.2 Z" fill="#fb7185" />
            <path d="M36 45.5 Q38 48 40 45.5 Q42 48 44 45.5" stroke="#1e293b" strokeWidth="1.8" strokeLinecap="round" fill="none" />
            {/* 举起打招呼的小爪子 */}
            <motion.g
              animate={{ rotate: [0, 14, -8, 12, 0] }}
              transition={{ duration: 1.4, repeat: Infinity }}
              style={{ transformOrigin: "62px 58px" }}
            >
              <ellipse cx="63" cy="52" rx="6" ry="8" transform="rotate(20 63 52)" fill="#fffbeb" stroke="#f59e0b" strokeWidth="1.5" />
              <circle cx="63" cy="51" r="2.2" fill="#fda4af" />
            </motion.g>
          </svg>
        </motion.div>

        <div className="inline-flex items-center gap-1.5 rounded-full border border-teal-300/40 bg-teal-400/15 px-3 py-1 font-mono text-xs text-teal-200">
          <CheckCircle2 className="h-3.5 w-3.5" />
          <span>游客登录成功喵！</span>
        </div>

        <h3 className="mt-3 text-xl font-bold text-white">
          欢迎你，{guest.name}
        </h3>

        <div className="mt-3 rounded-2xl border border-white/10 bg-slate-950/60 px-4 py-3">
          <p className="font-mono text-xs text-slate-400">已自动分配你的专属访客编号</p>
          <p className="mt-1 font-mono text-lg font-bold tracking-wider text-sky-300">
            {guest.id}
          </p>
        </div>

        <p className="mt-3 text-xs leading-5 text-slate-300">
          现在你可以畅游「廿泊的空间」，自由发表评论，并且随时删除自己发过的评论啦 🐾
        </p>

        <div className="mt-5 flex flex-col gap-2">
          <button
            type="button"
            onClick={onGoHome}
            className="flex w-full items-center justify-center gap-1.5 rounded-xl bg-gradient-to-r from-sky-400 via-indigo-400 to-violet-400 py-3 text-sm font-semibold text-slate-950 shadow-[0_8px_24px_rgba(99,102,241,0.35)] transition hover:brightness-105"
          >
            <span>开心逛空间</span>
            <ArrowRight className="h-4 w-4" />
          </button>
          <button
            type="button"
            onClick={onClose}
            className="w-full rounded-xl border border-white/10 bg-white/[0.04] py-2 text-xs text-slate-300 hover:text-white"
          >
            留在当前页
          </button>
        </div>
      </motion.div>
    </motion.div>
  );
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
  const [welcomeGuest, setWelcomeGuest] = useState<GuestProfile | null>(null);

  useEffect(() => {
    setGuest(getGuestProfile());
  }, []);

  async function handleAccountLogin(e: React.FormEvent) {
    e.preventDefault();
    const supabase = createClient();
    if (!supabase) {
      setMessage({
        type: "err",
        text: "云端环境变量尚未生效，请稍等片刻刷新页面后再试。",
      });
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

    clearGuestProfile();

    const { data: adminRow } = await supabase
      .from("admin_users")
      .select("user_id")
      .eq("user_id", data.user.id)
      .maybeSingle();

    window.dispatchEvent(new Event(AUTH_CHANGE_EVENT));
    setLoading(false);

    if (adminRow) {
      setMessage({ type: "ok", text: "已识别为博主管理员，正在进入创作后台..." });
      router.push("/admin");
      router.refresh();
    } else {
      setMessage({
        type: "ok",
        text: "登录成功！当前为普通访客账号，正在返回首页...",
      });
      router.push("/");
      router.refresh();
    }
  }

  async function handleGuestLogin() {
    setGuestLoading(true);
    setMessage(null);

    const supabase = createClient();
    if (supabase && userEmail) {
      await supabase.auth.signOut();
    }

    const profile = createOrGetGuestProfile();
    setGuest(profile);
    setWelcomeGuest(profile);
    setGuestLoading(false);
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
    <div className="mx-auto max-w-4xl space-y-6 pb-16">
      {/* 游客登录成功猫猫欢迎弹窗 */}
      <AnimatePresence>
        {welcomeGuest && (
          <GuestCatSuccessModal
            guest={welcomeGuest}
            onClose={() => setWelcomeGuest(null)}
            onGoHome={() => {
              setWelcomeGuest(null);
              router.push("/");
            }}
          />
        )}
      </AnimatePresence>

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

      {!configured && (
        <div className="rounded-2xl border border-amber-300/35 bg-amber-400/12 px-4 py-3 text-xs text-amber-100">
          检测到当前环境尚未读取到 Supabase 配置（若刚配置完环境变量，请等待最新部署完成后刷新页面）。
        </div>
      )}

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

      {/* 移除表单外层 blur/whileInView 动效，确保手机端输入框 100% 瞬间可点击聚焦 */}
      <div className="grid gap-5 md:grid-cols-2">
        {/* 左侧：免邮箱游客一键登录 */}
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

        {/* 右侧：博主专属登录（使用 text-base 防止手机缩放，移除禁用锁死） */}
        <div className="glass-card relative z-20 flex h-full flex-col justify-between rounded-3xl p-6 sm:p-7">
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
              inputMode="email"
              autoComplete="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="博主邮箱地址"
              className="w-full touch-manipulation rounded-xl border border-white/15 bg-slate-900/75 px-4 py-3 text-base text-white placeholder:text-slate-400 focus:border-violet-300/60 focus:outline-none"
            />
            <input
              type="password"
              autoComplete="current-password"
              required
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="登录密码"
              className="w-full touch-manipulation rounded-xl border border-white/15 bg-slate-900/75 px-4 py-3 text-base text-white placeholder:text-slate-400 focus:border-violet-300/60 focus:outline-none"
            />
            <button
              type="submit"
              disabled={loading}
              className="flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-indigo-400 to-violet-400 py-3 text-sm font-semibold text-slate-950 shadow-[0_8px_24px_rgba(139,92,246,0.28)] transition hover:brightness-105 disabled:opacity-50"
            >
              <LogIn className="h-4 w-4" />
              <span>{loading ? "校验博主权限中..." : "博主登录"}</span>
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}
