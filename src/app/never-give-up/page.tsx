import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, Calendar, Flame, Lock } from "lucide-react";
import { CommentsSection } from "@/components/CommentsSection";
import { ParallaxFrame, Reveal, SpotlightCard } from "@/components/MotionPrimitives";
import { getComments, getPosts } from "@/lib/data";
import { getAdminStatus } from "@/lib/supabase/server";

export default async function NeverGiveUpPage() {
  const { isAdmin } = await getAdminStatus();
  const [{ posts }, { comments, isDemo }] = await Promise.all([
    getPosts("never-give-up", isAdmin),
    getComments("wall", "never-give-up"),
  ]);

  return (
    <div className="space-y-8">
      <Reveal>
        <section className="glass-card relative overflow-hidden rounded-[28px] border-violet-300/20">
          <ParallaxFrame className="h-44 w-full sm:h-56">
            <Image
              src="/images/gouache-ngu.jpg"
              alt="廿泊 never give up 手绘水粉追星小猫"
              fill
              priority
              className="object-cover"
              sizes="100vw"
            />
          </ParallaxFrame>
          <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#131b30] via-[#131b30]/45 to-transparent" />
          <div className="absolute inset-x-0 bottom-0 flex items-end justify-between p-5 sm:p-8">
            <div>
              <div className="inline-flex items-center gap-1.5 rounded-full border border-violet-300/40 bg-violet-400/20 px-3 py-0.5 font-mono text-[11px] text-violet-100 backdrop-blur">
                <Flame className="h-3.5 w-3.5" />
                KEEP ITERATING
              </div>
              <h1 className="mt-2 text-2xl font-bold text-white sm:text-4xl">
                廿泊 never give up
              </h1>
            </div>
            <span className="rounded-xl border border-violet-300/30 bg-slate-900/65 px-3 py-1.5 font-mono text-xs text-violet-200 backdrop-blur">
              {posts.length} 条足迹
            </span>
          </div>
        </section>
      </Reveal>

      {/* 紧凑图标时间轴 + 滚动逐条入场 */}
      <section className="relative space-y-3.5 border-l border-white/15 pl-5 sm:pl-6">
        {posts.map((post, i) => (
          <Reveal key={post.id} delay={i * 0.08}>
            <div className="relative">
              <span className="absolute -left-[27px] top-6 z-10 h-3 w-3 rounded-full border-2 border-violet-300 bg-[#151e35] shadow-[0_0_12px_rgba(196,181,253,0.9)] sm:-left-[31px]" />
              <SpotlightCard className="group rounded-2xl">
                <Link href={`/posts/${post.slug}`} className="block p-4 sm:p-5">
                  <div className="flex items-start justify-between gap-3">
                    <div className="min-w-0 space-y-2">
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="inline-flex items-center gap-1 font-mono text-xs text-slate-300">
                          <Calendar className="h-3.5 w-3.5 text-violet-300" />
                          {new Date(post.created_at).toLocaleDateString("zh-CN")}
                        </span>
                        {!post.published && (
                          <span className="inline-flex items-center gap-1 rounded-md border border-amber-300/40 bg-amber-400/18 px-2 py-0.5 font-mono text-[10px] text-amber-200">
                            <Lock className="h-2.5 w-2.5" />
                            仅你可见
                          </span>
                        )}
                        {post.tags.slice(0, 2).map((tag) => (
                          <span
                            key={tag}
                            className="rounded-md bg-violet-400/15 px-2 py-0.5 font-mono text-[11px] text-violet-200"
                          >
                            #{tag}
                          </span>
                        ))}
                      </div>
                      <h2 className="text-base font-semibold text-white transition group-hover:text-violet-200 sm:text-lg">
                        {post.title}
                      </h2>
                    </div>
                    <ArrowUpRight className="h-4 w-4 shrink-0 text-slate-400 transition group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-violet-300" />
                  </div>
                </Link>
              </SpotlightCard>
            </div>
          </Reveal>
        ))}
      </section>

      <Reveal delay={0.1}>
        <CommentsSection
          targetType="wall"
          targetSlug="never-give-up"
          initialComments={comments}
          isDemo={isDemo}
          isAdmin={isAdmin}
          heading="互动留言墙"
        />
      </Reveal>
    </div>
  );
}
