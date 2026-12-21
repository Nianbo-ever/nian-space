import { unstable_cache } from "next/cache";
import { createClient as createAnonClient } from "@supabase/supabase-js";
import type { CommentItem, Post, PostSection, Project } from "@/types/blog";
import { getSupabaseConfig } from "./supabase/client";
import { createServerSupabaseClient } from "./supabase/server";

export const DEMO_POSTS: Post[] = [
  {
    id: "demo-alg-1",
    slug: "dynamic-programming-state-compression",
    section: "algorithms",
    title: "动态规划：从二维状态到滚动数组与状压优化",
    summary:
      "梳理背包问题、区间 DP 与状态压缩 DP 的通用思考框架，附带时间与空间复杂度演进分析。",
    content: `## 为什么要学状态压缩？

在算法竞赛和面试高频题中，动态规划（DP）往往决定了解题上限。`,
    tags: ["动态规划", "状态压缩", "背包问题"],
    difficulty: "Hard",
    published: true,
    created_at: "2026-12-18T10:00:00Z",
    updated_at: "2026-12-18T10:00:00Z",
  },
];

export const DEMO_PROJECTS: Project[] = [
  {
    id: "demo-proj-1",
    slug: "nian-space-platform",
    title: "NianSpace 廿泊的空间",
    tagline: "基于 Next.js + Supabase RLS 构建的全栈个人学习空间",
    description: `### 项目简介\n记录算法总结、项目展示与成长复盘。`,
    tech_stack: ["Next.js", "TypeScript", "Tailwind CSS", "Supabase"],
    demo_url: "https://nian-space.vercel.app",
    repo_url: "https://github.com/Nianbo-ever/nian-space",
    status: "Live",
    featured: true,
    published: true,
    created_at: "2026-12-19T09:00:00Z",
    updated_at: "2026-12-19T09:00:00Z",
  },
];

export const DEMO_COMMENTS: CommentItem[] = [];

function createPublicSupabaseClient() {
  const config = getSupabaseConfig();
  if (!config) return null;
  return createAnonClient(config.url, config.key, {
    auth: { persistSession: false, autoRefreshToken: false },
  });
}

/** 带 60 秒服务端数据缓存的公开文章查询（博主编辑/隐藏时会通过 tag 立即刷新缓存） */
const getCachedPublicPosts = unstable_cache(
  async (sectionKey: string): Promise<{ posts: Post[]; isDemo: boolean }> => {
    const supabase = createPublicSupabaseClient();
    if (!supabase) {
      const filtered =
        sectionKey !== "all"
          ? DEMO_POSTS.filter((p) => p.section === sectionKey)
          : DEMO_POSTS;
      return { posts: filtered, isDemo: true };
    }

    let query = supabase
      .from("posts")
      .select("*")
      .eq("published", true)
      .order("created_at", { ascending: false });

    if (sectionKey !== "all") {
      query = query.eq("section", sectionKey);
    }

    const { data, error } = await query;
    if (error || !data) {
      return { posts: [], isDemo: false };
    }
    return { posts: data as Post[], isDemo: false };
  },
  ["public-posts"],
  { revalidate: 60, tags: ["posts"] }
);

/** 带 60 秒服务端数据缓存的公开项目查询 */
const getCachedPublicProjects = unstable_cache(
  async (): Promise<{ projects: Project[]; isDemo: boolean }> => {
    const supabase = createPublicSupabaseClient();
    if (!supabase) {
      return { projects: DEMO_PROJECTS, isDemo: true };
    }

    const { data, error } = await supabase
      .from("projects")
      .select("*")
      .eq("published", true)
      .order("featured", { ascending: false })
      .order("created_at", { ascending: false });

    if (error || !data) {
      return { projects: [], isDemo: false };
    }
    return { projects: data as Project[], isDemo: false };
  },
  ["public-projects"],
  { revalidate: 60, tags: ["projects"] }
);

export async function getPosts(
  section?: PostSection,
  includeDrafts = false
): Promise<{
  posts: Post[];
  isDemo: boolean;
}> {
  // 普通游客走 60 秒缓存，切换页面秒开！
  if (!includeDrafts) {
    return getCachedPublicPosts(section ?? "all");
  }

  // 博主（需要看隐藏草稿）实时走带认证 Cookie 的查询
  const supabase = await createServerSupabaseClient();
  if (!supabase) {
    const filtered = section
      ? DEMO_POSTS.filter((p) => p.section === section)
      : DEMO_POSTS;
    return { posts: filtered, isDemo: true };
  }

  let query = supabase
    .from("posts")
    .select("*")
    .order("created_at", { ascending: false });

  if (section) {
    query = query.eq("section", section);
  }

  const { data, error } = await query;
  if (error || !data) {
    return { posts: [], isDemo: false };
  }

  return { posts: data as Post[], isDemo: false };
}

export async function getPostBySlug(slug: string): Promise<{
  post: Post | null;
  isDemo: boolean;
}> {
  const supabase = await createServerSupabaseClient();
  if (!supabase) {
    return {
      post: DEMO_POSTS.find((p) => p.slug === slug) ?? null,
      isDemo: true,
    };
  }

  const { data, error } = await supabase
    .from("posts")
    .select("*")
    .eq("slug", slug)
    .maybeSingle();

  if (error) {
    return { post: null, isDemo: false };
  }

  return { post: (data as Post) ?? null, isDemo: false };
}

export async function getProjects(includeDrafts = false): Promise<{
  projects: Project[];
  isDemo: boolean;
}> {
  if (!includeDrafts) {
    return getCachedPublicProjects();
  }

  const supabase = await createServerSupabaseClient();
  if (!supabase) {
    return { projects: DEMO_PROJECTS, isDemo: true };
  }

  const { data, error } = await supabase
    .from("projects")
    .select("*")
    .order("featured", { ascending: false })
    .order("created_at", { ascending: false });

  if (error || !data) {
    return { projects: [], isDemo: false };
  }

  return { projects: data as Project[], isDemo: false };
}

export async function getProjectBySlug(slug: string): Promise<{
  project: Project | null;
  isDemo: boolean;
}> {
  const supabase = await createServerSupabaseClient();
  if (!supabase) {
    return {
      project: DEMO_PROJECTS.find((p) => p.slug === slug) ?? null,
      isDemo: true,
    };
  }

  const { data, error } = await supabase
    .from("projects")
    .select("*")
    .eq("slug", slug)
    .maybeSingle();

  if (error) {
    return { project: null, isDemo: false };
  }

  return { project: (data as Project) ?? null, isDemo: false };
}

export async function getComments(
  targetType: CommentItem["target_type"],
  targetSlug: string
): Promise<{ comments: CommentItem[]; isDemo: boolean }> {
  const supabase = createPublicSupabaseClient();
  if (!supabase) {
    return {
      comments: DEMO_COMMENTS.filter(
        (c) => c.target_type === targetType && c.target_slug === targetSlug
      ),
      isDemo: true,
    };
  }

  const { data, error } = await supabase
    .from("comments")
    .select("*")
    .eq("target_type", targetType)
    .eq("target_slug", targetSlug)
    .order("created_at", { ascending: false });

  if (error || !data) {
    return { comments: [], isDemo: false };
  }

  return { comments: data as CommentItem[], isDemo: false };
}
