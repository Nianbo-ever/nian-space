import Image from "next/image";
import { Cpu } from "lucide-react";
import { AlgorithmExplorer } from "@/components/AlgorithmExplorer";
import { ParallaxFrame, Reveal } from "@/components/MotionPrimitives";
import { getPosts } from "@/lib/data";
import { getAdminStatus } from "@/lib/supabase/server";

export default async function AlgorithmsPage() {
  const { isAdmin } = await getAdminStatus();
  const { posts } = await getPosts("algorithms", isAdmin);

  return (
    <div className="space-y-6 sm:space-y-8">
      <Reveal>
        <section className="glass-card relative overflow-hidden rounded-[28px]">
          <ParallaxFrame className="h-40 w-full sm:h-52">
            <Image
              src="/images/gouache-algo.jpg"
              alt="算法总结手绘水粉眼镜橘猫"
              fill
              priority
              className="object-cover"
              sizes="100vw"
            />
          </ParallaxFrame>
          <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#131b30] via-[#131b30]/55 to-transparent" />
          <div className="absolute inset-x-0 bottom-0 flex items-end justify-between p-5 sm:p-8">
            <div>
              <div className="inline-flex items-center gap-1.5 rounded-full border border-sky-300/35 bg-sky-400/20 px-3 py-0.5 font-mono text-[11px] text-sky-200 backdrop-blur">
                <Cpu className="h-3.5 w-3.5" />
                ALGORITHMS
              </div>
              <h1 className="mt-2 text-2xl font-bold text-white sm:text-3xl">算法总结</h1>
            </div>
            <span className="rounded-xl border border-white/15 bg-slate-900/65 px-3 py-1.5 font-mono text-xs text-sky-200 backdrop-blur">
              {posts.length} 篇笔记
            </span>
          </div>
        </section>
      </Reveal>

      <AlgorithmExplorer posts={posts} />
    </div>
  );
}
