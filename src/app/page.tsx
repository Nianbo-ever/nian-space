import Image from "next/image";
import Link from "next/link";
import {
  ArrowUpRight,
  Cat,
  Code2,
  Lock,
  MessageSquare,
  Terminal,
  Zap,
} from "lucide-react";
import {
  CatAlgoIcon,
  CatFlameIcon,
  CatProjectIcon,
} from "@/components/CatIcons";
import {
  ParallaxFrame,
  Reveal,
  SpotlightCard,
} from "@/components/MotionPrimitives";
import { HealingGallery } from "@/components/HealingGallery";
import { getPosts, getProjects } from "@/lib/data";
import { getAdminStatus } from "@/lib/supabase/server";

export default async function HomePage() {
  const { isAdmin } = await getAdminStatus();
  const [{ posts: algoPosts }, { posts: nguPosts }, { projects }] = await Promise.all([
    getPosts("algorithms", isAdmin),
    getPosts("never-give-up", isAdmin),
    getProjects(isAdmin),
  ]);

  const portalCards = [
    {
      href: "/algorithms",
      title: "算法总结",
      subtitle: "DP · 二分 · 图论",
      count: `${algoPosts.length} 篇`,
      image: "/images/gouache-algo.jpg",
      icon: CatAlgoIcon,
      accent: "text-sky-200 border-sky-300/35 bg-sky-400/20",
    },
    {
      href: "/projects",
      title: "项目展示",
      subtitle: "全栈 · 可视化 · 工具",
      count: `${projects.length} 个`,
      image: "/images/gouache-projects.jpg",
      icon: CatProjectIcon,
      accent: "text-indigo-200 border-indigo-300/35 bg-indigo-400/20",
    },
    {
      href: "/never-give-up",
      title: "廿泊 never give up",
      subtitle: "成长时间线 · 留言墙",
      count: `${nguPosts.length} 篇`,
      image: "/images/gouache-ngu.jpg",
      icon: CatFlameIcon,
      accent: "text-violet-200 border-violet-300/35 bg-violet-400/20",
    },
  ];

  const latestAlgos = algoPosts.slice(0, 3);
  const featuredProjects = projects.slice(0, 2);

  return (
    <div className="space-y-10 sm:space-y-14">
      {/* 首页主视觉：标题极简为「廿泊的空间」+ 滚动视差主图 + 柔和深蓝灰质感 */}
      <Reveal>
        <section className="glass-card relative overflow-hidden rounded-[28px]">
          <div className="grid items-center gap-6 lg:grid-cols-12">
            <div className="relative z-10 space-y-5 p-6 sm:p-10 lg:col-span-6 lg:pr-4">
              <div className="inline-flex items-center gap-2 rounded-full border border-pink-300/30 bg-pink-400/12 px-3.5 py-1 font-mono text-[11px] text-pink-200">
                <Cat className="h-3.5 w-3.5 text-pink-300" />
                <span>NIANSPACE // MEOW LAB</span>
              </div>

              <h1 className="text-4xl font-bold tracking-tight sm:text-5xl lg:text-6xl">
                <span className="text-gradient-tech">廿泊的空间</span>
              </h1>

              {/* 极简图标徽章 */}
              <div className="flex flex-wrap gap-2">
                {[
                  { icon: CatAlgoIcon, label: "算法" },
                  { icon: Code2, label: "项目" },
                  { icon: MessageSquare, label: "互动" },
                  { icon: Lock, label: "RLS" },
                ].map(({ icon: Icon, label }) => (
                  <span
                    key={label}
                    className="inline-flex items-center gap-1.5 rounded-xl border border-white/10 bg-slate-800/55 px-3 py-1.5 text-xs text-slate-200 backdrop-blur"
                  >
                    <Icon className="h-3.5 w-3.5 text-sky-300" />
                    {label}
                  </span>
                ))}
              </div>

              <div className="flex flex-wrap items-center gap-3 pt-1">
                <Link
                  href="/algorithms"
                  className="inline-flex items-center gap-1.5 rounded-xl bg-gradient-to-r from-sky-400 via-indigo-400 to-violet-400 px-5 py-2.5 text-sm font-semibold text-slate-950 shadow-[0_8px_28px_rgba(99,102,241,0.35)] transition hover:scale-[1.02] hover:brightness-105"
                >
                  <Zap className="h-4 w-4" />
                  <span>开始探索</span>
                </Link>
                <Link
                  href="/never-give-up"
                  className="inline-flex items-center gap-1.5 rounded-xl border border-white/15 bg-white/[0.06] px-4 py-2.5 text-sm font-medium text-slate-100 backdrop-blur transition hover:border-violet-300/45 hover:bg-violet-400/15"
                >
                  <CatFlameIcon className="h-4 w-4 text-violet-300" />
                  <span>留言墙</span>
                </Link>
              </div>
            </div>

            <ParallaxFrame className="h-56 w-full sm:h-72 lg:col-span-6 lg:h-[370px]">
              <Image
                src="/images/gouache-hero.jpg"
                alt="廿泊的空间手绘水粉大眼萌猫主视觉"
                fill
                priority
                className="object-cover object-right"
                sizes="(max-width: 1024px) 100vw, 50vw"
              />
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#131b30] via-transparent to-transparent lg:bg-gradient-to-r lg:from-[#131b30]/90 lg:via-transparent" />
            </ParallaxFrame>
          </div>
        </section>
      </Reveal>

      {/* 三大板块图文入口：滑动逐个入场 + 光标高光追随 */}
      <section className="grid gap-4 sm:grid-cols-3">
        {portalCards.map(({ href, title, subtitle, count, image, icon: Icon, accent }, i) => (
          <Reveal key={href} delay={i * 0.08}>
            <SpotlightCard className="group h-full rounded-2xl">
              <Link href={href} className="block h-full">
                <div className="relative h-36 w-full overflow-hidden sm:h-42">
                  <Image
                    src={image}
                    alt={title}
                    fill
                    className="object-cover transition duration-500 group-hover:scale-105"
                    sizes="(max-width: 640px) 100vw, 33vw"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#151e35] via-[#151e35]/40 to-transparent" />
                  <div className="absolute left-3.5 top-3.5">
                    <span
                      className={`flex h-9 w-9 items-center justify-center rounded-xl border backdrop-blur-md ${accent}`}
                    >
                      <Icon className="h-4 w-4" />
                    </span>
                  </div>
                  <span className="absolute right-3.5 top-3.5 rounded-full border border-white/15 bg-slate-900/65 px-2.5 py-0.5 font-mono text-[11px] text-slate-100 backdrop-blur">
                    {count}
                  </span>
                </div>

                <div className="flex items-center justify-between p-4">
                  <div>
                    <h2 className="text-base font-bold text-white transition group-hover:text-sky-200">
                      {title}
                    </h2>
                    <p className="mt-0.5 font-mono text-xs text-slate-300/80">{subtitle}</p>
                  </div>
                  <ArrowUpRight className="h-4 w-4 text-slate-300 transition group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-sky-300" />
                </div>
              </Link>
            </SpotlightCard>
          </Reveal>
        ))}
      </section>

      {/* 治愈一瞬：温暖治愈系视觉画廊 */}
      <Reveal delay={0.08}>
        <HealingGallery />
      </Reveal>

      {/* 精选速览：滚动渐显 + 现代光晕卡片 */}
      <section className="grid gap-6 lg:grid-cols-2">
        <Reveal delay={0.05} className="space-y-3">
          <div className="flex items-center justify-between">
            <h2 className="flex items-center gap-2 text-lg font-bold text-white">
              <CatAlgoIcon className="h-4 w-4 text-sky-300" />
              <span>最新算法</span>
            </h2>
            <Link
              href="/algorithms"
              className="font-mono text-xs text-sky-300 hover:text-sky-200"
            >
              全部 →
            </Link>
          </div>

          <div className="space-y-2.5">
            {latestAlgos.map((post) => (
              <SpotlightCard key={post.id} className="rounded-2xl">
                <Link
                  href={`/posts/${post.slug}`}
                  className="group flex items-center justify-between gap-3 p-4"
                >
                  <div className="min-w-0">
                    <h3 className="truncate text-sm font-semibold text-slate-100 group-hover:text-sky-200 sm:text-base">
                      {post.title}
                    </h3>
                    <div className="mt-1.5 flex flex-wrap items-center gap-1.5">
                      {post.difficulty && (
                        <span className="rounded-md border border-sky-300/30 bg-sky-400/15 px-2 py-0.5 font-mono text-[10px] text-sky-200">
                          {post.difficulty}
                        </span>
                      )}
                      {post.tags.slice(0, 2).map((tag) => (
                        <span
                          key={tag}
                          className="rounded-md bg-white/[0.06] px-2 py-0.5 font-mono text-[10px] text-slate-300"
                        >
                          #{tag}
                        </span>
                      ))}
                    </div>
                  </div>
                  <ArrowUpRight className="h-4 w-4 shrink-0 text-slate-400 transition group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-sky-300" />
                </Link>
              </SpotlightCard>
            ))}
          </div>
        </Reveal>

        <Reveal delay={0.12} className="space-y-3">
          <div className="flex items-center justify-between">
            <h2 className="flex items-center gap-2 text-lg font-bold text-white">
              <Terminal className="h-4 w-4 text-indigo-300" />
              <span>精选项目</span>
            </h2>
            <Link
              href="/projects"
              className="font-mono text-xs text-sky-300 hover:text-sky-200"
            >
              全部 →
            </Link>
          </div>

          <div className="space-y-2.5">
            {featuredProjects.map((project) => (
              <SpotlightCard key={project.id} className="rounded-2xl">
                <Link
                  href={`/projects/${project.slug}`}
                  className="group flex items-center justify-between gap-3 p-4"
                >
                  <div className="min-w-0">
                    <div className="flex items-center gap-2">
                      <span className="h-2 w-2 rounded-full bg-teal-300 shadow-[0_0_8px_#5eead4]" />
                      <h3 className="truncate text-sm font-semibold text-slate-100 group-hover:text-sky-200 sm:text-base">
                        {project.title}
                      </h3>
                    </div>
                    <div className="mt-2 flex flex-wrap gap-1.5">
                      {project.tech_stack.slice(0, 3).map((tech) => (
                        <span
                          key={tech}
                          className="rounded-md border border-white/10 bg-white/[0.06] px-2 py-0.5 font-mono text-[10px] text-sky-200"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>
                  <ArrowUpRight className="h-4 w-4 shrink-0 text-slate-400 transition group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-sky-300" />
                </Link>
              </SpotlightCard>
            ))}
          </div>
        </Reveal>
      </section>
    </div>
  );
}
