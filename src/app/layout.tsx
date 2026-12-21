import type { Metadata, Viewport } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { MobileBottomNav } from "@/components/MobileBottomNav";
import { FloatingQuickNav } from "@/components/FloatingQuickNav";
import { ScrollProgressBar } from "@/components/MotionPrimitives";
import { AmbientParticles } from "@/components/AmbientParticles";
import { FestivalDecor } from "@/components/FestivalDecor";
import { CatCompanion, CatPawClickEffect } from "@/components/CatEffects";
import { TwilightSideMurals } from "@/components/TwilightSideMurals";
import { isSupabaseConfigured } from "@/lib/supabase/client";
import { getAdminStatus } from "@/lib/supabase/server";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "廿泊的空间 · NianSpace",
  description: "NianSpace — 算法总结 · 项目展示 · 廿泊 never give up",
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
  themeColor: "#0d1324",
};

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const supabaseReady = isSupabaseConfigured();
  const { isAdmin, user } = await getAdminStatus();

  return (
    <html lang="zh-CN" className={`${geistSans.variable} ${geistMono.variable} dark`}>
      <body className="antialiased relative selection:bg-sky-400/30 selection:text-sky-100">
        {/* 顶部滑动进度条 */}
        <ScrollProgressBar />

        {/* 动态星空流萤粒子画布 + 左右黄昏彗星氛围画卷 + 软萌猫爪点击特效 */}
        <AmbientParticles />
        <TwilightSideMurals />
        <CatPawClickEffect />

        {/* 现代深蓝灰点阵纹理 + 动态呼吸极光背景（非纯黑） */}
        <div className="pointer-events-none fixed inset-0 -z-10 tech-dot-bg opacity-65" />
        <div className="pointer-events-none fixed -left-24 -top-24 -z-10 h-[460px] w-[520px] rounded-full bg-sky-400/15 blur-[110px] animate-aurora" />
        <div className="pointer-events-none fixed -right-24 top-1/4 -z-10 h-[420px] w-[460px] rounded-full bg-indigo-400/16 blur-[120px] animate-aurora-reverse" />
        <div className="pointer-events-none fixed bottom-0 left-1/3 -z-10 h-[340px] w-[480px] rounded-full bg-violet-400/12 blur-[120px] animate-aurora" />

        <div className="flex min-h-screen flex-col">
          <Navbar initialIsAdmin={isAdmin} initialUserEmail={user?.email ?? null} />
          <FloatingQuickNav />
          <FestivalDecor isAdmin={isAdmin} />
          <CatCompanion />
          <main className="mx-auto w-full max-w-6xl flex-1 px-4 pb-24 pt-20 sm:px-6 sm:pb-20 sm:pt-24 lg:px-8">
            {children}
          </main>
          <div className="pb-16 md:pb-0">
            <Footer supabaseReady={supabaseReady} />
          </div>
          <MobileBottomNav />
        </div>
      </body>
    </html>
  );
}
