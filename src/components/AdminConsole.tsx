"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { AUTH_CHANGE_EVENT, clearGuestProfile } from "@/lib/guest";
import {
  Cpu,
  Edit3,
  Eye,
  EyeOff,
  Flame,
  FolderGit2,
  KeyRound,
  Lock,
  LogOut,
  MessageSquare,
  Plus,
  Save,
  ShieldAlert,
  ShieldCheck,
  Sparkles,
  Trash2,
} from "lucide-react";
import { createClient } from "@/lib/supabase/client";
import { MarkdownRenderer } from "@/components/MarkdownRenderer";
import type {
  CommentItem,
  Difficulty,
  Post,
  PostSection,
  Project,
  ProjectStatus,
} from "@/types/blog";

interface AdminConsoleProps {
  configured: boolean;
  userEmail: string | null;
  userId: string | null;
  isAdmin: boolean;
  initialPosts: Post[];
  initialProjects: Project[];
  initialComments: CommentItem[];
}

function slugify(input: string) {
  return input
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9\u4e00-\u9fa5\s-]/g, "")
    .replace(/\s+/g, "-")
    .replace(/-+/g, "-");
}

export function AdminConsole({
  configured,
  userEmail,
  userId,
  isAdmin,
  initialPosts,
  initialProjects,
  initialComments,
}: AdminConsoleProps) {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [authLoading, setAuthLoading] = useState(false);
  const [authError, setAuthError] = useState<string | null>(null);

  const [tab, setTab] = useState<"algorithms" | "never-give-up" | "projects" | "comments">(
    "algorithms"
  );
  const [posts, setPosts] = useState<Post[]>(initialPosts);
  const [projects, setProjects] = useState<Project[]>(initialProjects);
  const [comments, setComments] = useState<CommentItem[]>(initialComments);
  const [postVisibilityFilter, setPostVisibilityFilter] = useState<"all" | "public" | "hidden">("all");
  const [notice, setNotice] = useState<{ type: "ok" | "err"; text: string } | null>(null);

  // 文章编辑器状态
  const [editingPostId, setEditingPostId] = useState<string | null>(null);
  const [postSection, setPostSection] = useState<PostSection>("algorithms");
  const [postTitle, setPostTitle] = useState("");
  const [postSlug, setPostSlug] = useState("");
  const [postSummary, setPostSummary] = useState("");
  const [postTags, setPostTags] = useState("动态规划, 模板");
  const [postDifficulty, setPostDifficulty] = useState<Difficulty | "">("Medium");
  const [postPublished, setPostPublished] = useState(true);
  const [postContent, setPostContent] = useState("## 核心思路\n\n在这里使用 Markdown 撰写你的正文内容...");
  const [previewMode, setPreviewMode] = useState(false);

  // 项目编辑器状态
  const [editingProjectId, setEditingProjectId] = useState<string | null>(null);
  const [projTitle, setProjTitle] = useState("");
  const [projSlug, setProjSlug] = useState("");
  const [projTagline, setProjTagline] = useState("");
  const [projStack, setProjStack] = useState("Next.js, TypeScript, Supabase");
  const [projDemo, setProjDemo] = useState("");
  const [projRepo, setProjRepo] = useState("");
  const [projStatus, setProjStatus] = useState<ProjectStatus>("Live");
  const [projFeatured, setProjFeatured] = useState(true);
  const [projPublished, setProjPublished] = useState(true);
  const [projDesc, setProjDesc] = useState("### 项目亮点\n\n在这里介绍项目背景、架构设计与踩坑复盘...");

  const [saving, setSaving] = useState(false);

  if (!configured) {
    return (
      <div className="mx-auto max-w-3xl space-y-6">
        <div className="glass-card rounded-3xl p-8">
          <div className="inline-flex items-center gap-2 rounded-full border border-amber-400/30 bg-amber-500/10 px-3 py-1 font-mono text-xs text-amber-300">
            <KeyRound className="h-3.5 w-3.5" />
            SETUP REQUIRED
          </div>
          <h1 className="mt-4 text-2xl font-bold text-white">
            连接 Supabase 以启用博主后台与持久化评论
          </h1>
          <p className="mt-2 text-sm leading-6 text-slate-300">
            当前处于本地演示模式。按以下 3 步配置后，即可真实登录后台编辑正文、并让游客发表永久保存的评论：
          </p>

          <ol className="mt-6 space-y-4 text-sm text-slate-200">
            <li className="rounded-xl border border-slate-800 bg-slate-950/60 p-4">
              <strong className="text-sky-300">1. 执行建表与 RLS 权限脚本</strong>
              <p className="mt-1 text-xs leading-6 text-slate-400">
                打开 Supabase Dashboard → SQL Editor，粘贴并运行项目根目录下的{" "}
                <code className="text-sky-200">supabase/schema.sql</code>。
              </p>
            </li>
            <li className="rounded-xl border border-slate-800 bg-slate-950/60 p-4">
              <strong className="text-sky-300">2. 创建博主账号并绑定管理员权限</strong>
              <p className="mt-1 text-xs leading-6 text-slate-400">
                在 Supabase Authentication → Users 创建你的邮箱密码账号，然后执行{" "}
                <code className="text-sky-200">schema.sql</code> 最底部的{" "}
                <code className="text-sky-200">insert into public.admin_users</code> 语句。
              </p>
            </li>
            <li className="rounded-xl border border-slate-800 bg-slate-950/60 p-4">
              <strong className="text-sky-300">3. 填写 .env.local 环境变量</strong>
              <p className="mt-1 text-xs leading-6 text-slate-400">
                复制 <code className="text-sky-200">.env.example</code> 为{" "}
                <code className="text-sky-200">.env.local</code>，填入{" "}
                <code className="text-sky-200">NEXT_PUBLIC_SUPABASE_URL</code> 与{" "}
                <code className="text-sky-200">NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY</code>{" "}
                后重启开发服务器。
              </p>
            </li>
          </ol>
        </div>
      </div>
    );
  }

  async function handleLogin(e: React.FormEvent) {
    e.preventDefault();
    const supabase = createClient();
    if (!supabase) return;

    setAuthLoading(true);
    setAuthError(null);

    const { data, error } = await supabase.auth.signInWithPassword({
      email: email.trim(),
      password,
    });

    setAuthLoading(false);
    if (error || !data.user) {
      setAuthError(error?.message ?? "登录失败");
      return;
    }

    clearGuestProfile();
    window.dispatchEvent(new Event(AUTH_CHANGE_EVENT));

    const { data: adminRow } = await supabase
      .from("admin_users")
      .select("user_id")
      .eq("user_id", data.user.id)
      .maybeSingle();

    if (!adminRow) {
      router.push("/");
    }
    router.refresh();
  }

  async function handleLogout() {
    const supabase = createClient();
    if (!supabase) return;
    await supabase.auth.signOut();
    window.dispatchEvent(new Event(AUTH_CHANGE_EVENT));
    router.refresh();
  }

  if (!userEmail) {
    return (
      <div className="mx-auto max-w-md">
        <div className="glass-card rounded-3xl p-8">
          <div className="mb-6 flex items-center gap-3">
            <span className="flex h-10 w-10 items-center justify-center rounded-xl border border-violet-400/30 bg-violet-500/15 text-violet-300">
              <ShieldCheck className="h-5 w-5" />
            </span>
            <div>
              <h1 className="text-xl font-bold text-white">NianSpace 博主后台</h1>
              <p className="text-xs text-slate-400">仅管理员可编辑文章、项目与管理评论</p>
            </div>
          </div>

          <form onSubmit={handleLogin} className="space-y-4">
            <div>
              <label className="mb-1.5 block text-xs text-slate-300">博主邮箱</label>
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@example.com"
                className="w-full rounded-xl border border-slate-700/80 bg-slate-950/75 px-4 py-2.5 text-sm text-white focus:border-sky-400/60 focus:outline-none"
              />
            </div>
            <div>
              <label className="mb-1.5 block text-xs text-slate-300">登录密码</label>
              <input
                type="password"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••"
                className="w-full rounded-xl border border-slate-700/80 bg-slate-950/75 px-4 py-2.5 text-sm text-white focus:border-sky-400/60 focus:outline-none"
              />
            </div>

            {authError && <p className="text-xs text-rose-300">{authError}</p>}

            <button
              type="submit"
              disabled={authLoading}
              className="w-full rounded-xl bg-gradient-to-r from-sky-500 to-indigo-500 py-2.5 text-sm font-semibold text-white shadow-[0_0_24px_rgba(56,189,248,0.28)] transition hover:brightness-110 disabled:opacity-50"
            >
              {authLoading ? "验证中..." : "登录后台"}
            </button>
          </form>

          <div className="mt-5 border-t border-white/10 pt-4 text-center">
            <Link
              href="/login"
              className="text-xs text-sky-300 transition hover:text-sky-200"
            >
              不是博主？前往「身份登录中心」一键免邮箱游客登录 →
            </Link>
          </div>
        </div>
      </div>
    );
  }

  if (!isAdmin) {
    return (
      <div className="mx-auto max-w-xl">
        <div className="glass-card rounded-3xl p-8">
          <div className="flex items-center gap-3 text-amber-300">
            <ShieldAlert className="h-6 w-6" />
            <h1 className="text-xl font-bold text-white">当前账号没有管理员编辑权限</h1>
          </div>
          <p className="mt-3 text-sm leading-6 text-slate-300">
            你已登录账号 <code className="text-sky-300">{userEmail}</code>，但该账号不在{" "}
            <code className="text-sky-300">public.admin_users</code> 白名单中，因此
            Supabase RLS 会拒绝任何正文修改请求（仅允许正常浏览和发表评论）。
          </p>
          <div className="mt-4 rounded-xl border border-slate-800 bg-slate-950/80 p-4 font-mono text-xs text-sky-200">
            insert into public.admin_users (user_id) values (&apos;{userId}&apos;);
          </div>
          <button
            type="button"
            onClick={handleLogout}
            className="mt-6 inline-flex items-center gap-2 rounded-xl border border-slate-700 px-4 py-2 text-xs text-slate-200 hover:border-rose-400/50 hover:text-rose-200"
          >
            <LogOut className="h-4 w-4" />
            退出登录
          </button>
        </div>
      </div>
    );
  }

  const ALGO_TEMPLATE = `## 核心思路\n\n在这里记录解题思路、状态转移或关键性质...\n\n## 代码实现\n\n\`\`\`cpp\n// 贴入核心代码\n\`\`\`\n\n## 复杂度分析\n- 时间复杂度：\`O(...)\`\n- 空间复杂度：\`O(...)\``;

  const REVIEW_TEMPLATE = `## 遇到的问题\n\n记录今天卡住的问题、报错或失误点...\n\n## 根因分析\n\n为什么会出现这个问题？底层逻辑是什么？\n\n## 解决方案与收获\n\n最终如何解决的，提炼出哪些可复用的经验？\n\n## 下一步行动（Never Give Up）\n\n- [ ] 接下来要补齐的知识点或练习`;

  function switchToSectionTab(nextTab: "algorithms" | "never-give-up") {
    setTab(nextTab);
    setPostSection(nextTab);
    if (!editingPostId) {
      if (nextTab === "never-give-up") {
        setPostTags("复盘, 踩坑记录, 持续进步");
        setPostDifficulty("");
        if (!postTitle.trim()) setPostContent(REVIEW_TEMPLATE);
      } else {
        setPostTags("动态规划, 模板");
        setPostDifficulty("Medium");
        if (!postTitle.trim()) setPostContent(ALGO_TEMPLATE);
      }
    }
  }

  function resetPostForm(targetSection?: PostSection) {
    const sec =
      targetSection ?? (tab === "never-give-up" ? "never-give-up" : "algorithms");
    setEditingPostId(null);
    setPostSection(sec);
    setPostTitle("");
    setPostSlug("");
    setPostSummary("");
    setPostTags(sec === "never-give-up" ? "复盘, 成长记录" : "动态规划, 模板");
    setPostDifficulty(sec === "never-give-up" ? "" : "Medium");
    setPostPublished(true);
    setPostContent(sec === "never-give-up" ? REVIEW_TEMPLATE : ALGO_TEMPLATE);
  }

  function startEditPost(post: Post) {
    setEditingPostId(post.id);
    setPostSection(post.section);
    setPostTitle(post.title);
    setPostSlug(post.slug);
    setPostSummary(post.summary);
    setPostTags(post.tags.join(", "));
    setPostDifficulty(post.difficulty ?? "");
    setPostPublished(post.published);
    setPostContent(post.content);
    setTab(post.section);
  }

  async function savePost(e: React.FormEvent) {
    e.preventDefault();
    const supabase = createClient();
    if (!supabase) return;

    const finalSlug = (postSlug.trim() || slugify(postTitle) || `post-${Date.now()}`).toLowerCase();
    const payload = {
      section: postSection,
      title: postTitle.trim(),
      slug: finalSlug,
      summary: postSummary.trim(),
      content: postContent,
      tags: postTags
        .split(",")
        .map((t) => t.trim())
        .filter(Boolean),
      difficulty: postSection === "algorithms" && postDifficulty ? postDifficulty : null,
      published: postPublished,
    };

    setSaving(true);
    setNotice(null);

    if (editingPostId) {
      const { data, error } = await supabase
        .from("posts")
        .update(payload)
        .eq("id", editingPostId)
        .select()
        .single();
      setSaving(false);
      if (error || !data) {
        setNotice({ type: "err", text: `更新失败：${error?.message}` });
        return;
      }
      setPosts((prev) => prev.map((p) => (p.id === editingPostId ? (data as Post) : p)));
      void fetch("/api/revalidate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ tag: "posts" }),
      });
      setNotice({ type: "ok", text: "文章已更新并同步刷新线上缓存！" });
    } else {
      const { data, error } = await supabase
        .from("posts")
        .insert(payload)
        .select()
        .single();
      setSaving(false);
      if (error || !data) {
        setNotice({ type: "err", text: `发布失败：${error?.message}` });
        return;
      }
      setPosts((prev) => [data as Post, ...prev]);
      resetPostForm();
      void fetch("/api/revalidate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ tag: "posts" }),
      });
      setNotice({ type: "ok", text: "新文章已发布并同步线上缓存！" });
    }
  }

  async function deletePost(id: string) {
    const supabase = createClient();
    if (!supabase) return;
    const backup = posts;
    // 乐观删除：0ms 立即响应
    setPosts((prev) => prev.filter((p) => p.id !== id));
    if (editingPostId === id) resetPostForm();

    const { error } = await supabase.from("posts").delete().eq("id", id);
    if (error) {
      setPosts(backup);
      setNotice({ type: "err", text: `删除失败：${error.message}` });
      return;
    }
    setNotice({ type: "ok", text: "文章已删除。" });
  }

  async function togglePostVisibility(post: Post) {
    const supabase = createClient();
    if (!supabase) return;
    const nextPublished = !post.published;
    const backup = posts;

    // 乐观切换可见性：0ms 立即生效
    setPosts((prev) =>
      prev.map((p) => (p.id === post.id ? { ...p, published: nextPublished } : p))
    );
    if (editingPostId === post.id) setPostPublished(nextPublished);
    setNotice({
      type: "ok",
      text: nextPublished
        ? `已恢复公开：《${post.title}》现在对所有游客可见。`
        : `已隐藏：《${post.title}》现在仅你可见，游客无法访问。`,
    });

    const { error } = await supabase
      .from("posts")
      .update({ published: nextPublished })
      .eq("id", post.id);
    if (error) {
      setPosts(backup);
      if (editingPostId === post.id) setPostPublished(post.published);
      setNotice({ type: "err", text: `切换可见性失败：${error.message}` });
    } else {
      void fetch("/api/revalidate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ tag: "posts" }),
      });
    }
  }

  async function toggleProjectVisibility(proj: Project) {
    const supabase = createClient();
    if (!supabase) return;
    const nextPublished = !proj.published;
    const backup = projects;

    // 乐观切换可见性：0ms 立即生效
    setProjects((prev) =>
      prev.map((p) => (p.id === proj.id ? { ...p, published: nextPublished } : p))
    );
    if (editingProjectId === proj.id) setProjPublished(nextPublished);
    setNotice({
      type: "ok",
      text: nextPublished
        ? `项目《${proj.title}》已公开展示。`
        : `项目《${proj.title}》已对游客隐藏（仅你可见）。`,
    });

    const { error } = await supabase
      .from("projects")
      .update({ published: nextPublished })
      .eq("id", proj.id);
    if (error) {
      setProjects(backup);
      if (editingProjectId === proj.id) setProjPublished(proj.published);
      setNotice({ type: "err", text: `切换项目可见性失败：${error.message}` });
    } else {
      void fetch("/api/revalidate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ tag: "projects" }),
      });
    }
  }

  function resetProjectForm() {
    setEditingProjectId(null);
    setProjTitle("");
    setProjSlug("");
    setProjTagline("");
    setProjStack("");
    setProjDemo("");
    setProjRepo("");
    setProjStatus("Live");
    setProjFeatured(true);
    setProjPublished(true);
    setProjDesc("### 项目介绍\n\n");
  }

  function startEditProject(proj: Project) {
    setEditingProjectId(proj.id);
    setProjTitle(proj.title);
    setProjSlug(proj.slug);
    setProjTagline(proj.tagline);
    setProjStack(proj.tech_stack.join(", "));
    setProjDemo(proj.demo_url ?? "");
    setProjRepo(proj.repo_url ?? "");
    setProjStatus(proj.status);
    setProjFeatured(proj.featured);
    setProjPublished(proj.published);
    setProjDesc(proj.description);
    setTab("projects");
  }

  async function saveProject(e: React.FormEvent) {
    e.preventDefault();
    const supabase = createClient();
    if (!supabase) return;

    const finalSlug = (projSlug.trim() || slugify(projTitle) || `project-${Date.now()}`).toLowerCase();
    const payload = {
      title: projTitle.trim(),
      slug: finalSlug,
      tagline: projTagline.trim(),
      description: projDesc,
      tech_stack: projStack
        .split(",")
        .map((t) => t.trim())
        .filter(Boolean),
      demo_url: projDemo.trim() || null,
      repo_url: projRepo.trim() || null,
      status: projStatus,
      featured: projFeatured,
      published: projPublished,
    };

    setSaving(true);
    setNotice(null);

    if (editingProjectId) {
      const { data, error } = await supabase
        .from("projects")
        .update(payload)
        .eq("id", editingProjectId)
        .select()
        .single();
      setSaving(false);
      if (error || !data) {
        setNotice({ type: "err", text: `更新项目失败：${error?.message}` });
        return;
      }
      setProjects((prev) =>
        prev.map((p) => (p.id === editingProjectId ? (data as Project) : p))
      );
      setNotice({ type: "ok", text: "项目已更新！" });
    } else {
      const { data, error } = await supabase
        .from("projects")
        .insert(payload)
        .select()
        .single();
      setSaving(false);
      if (error || !data) {
        setNotice({ type: "err", text: `创建项目失败：${error?.message}` });
        return;
      }
      setProjects((prev) => [data as Project, ...prev]);
      resetProjectForm();
      setNotice({ type: "ok", text: "新项目已发布！" });
    }
  }

  async function deleteProject(id: string) {
    const supabase = createClient();
    if (!supabase) return;
    const { error } = await supabase.from("projects").delete().eq("id", id);
    if (error) {
      setNotice({ type: "err", text: `删除项目失败：${error.message}` });
      return;
    }
    setProjects((prev) => prev.filter((p) => p.id !== id));
    if (editingProjectId === id) resetProjectForm();
    setNotice({ type: "ok", text: "项目已删除。" });
  }

  async function deleteComment(id: string) {
    const supabase = createClient();
    if (!supabase) return;
    const backup = comments;
    setComments((prev) => prev.filter((c) => c.id !== id));
    const { error } = await supabase.from("comments").delete().eq("id", id);
    if (error) {
      setComments(backup);
      setNotice({ type: "err", text: `删除评论失败：${error.message}` });
      return;
    }
    setNotice({ type: "ok", text: "评论已删除。" });
  }

  return (
    <div className="space-y-6">
      <div className="glass-card flex flex-wrap items-center justify-between gap-4 rounded-2xl p-6">
        <div className="flex items-center gap-3">
          <span className="flex h-10 w-10 items-center justify-center rounded-xl border border-emerald-400/30 bg-emerald-500/15 text-emerald-300">
            <ShieldCheck className="h-5 w-5" />
          </span>
          <div>
            <h1 className="text-xl font-bold text-white">NianSpace 内容管理后台</h1>
            <p className="font-mono text-xs text-slate-400">
              已验证博主身份：{userEmail}
            </p>
          </div>
        </div>

        <button
          type="button"
          onClick={handleLogout}
          className="inline-flex items-center gap-1.5 rounded-xl border border-slate-700 bg-slate-900/70 px-3.5 py-2 text-xs text-slate-300 hover:border-rose-400/40 hover:text-rose-200"
        >
          <LogOut className="h-3.5 w-3.5" />
          退出登录
        </button>
      </div>

      {/* 导航标签（与前台板块 1:1 对应，新增独立的「廿泊 never give up」复盘编辑页） */}
      <div className="flex flex-wrap gap-2">
        {[
          {
            key: "algorithms" as const,
            label: `算法总结 (${posts.filter((p) => p.section === "algorithms").length})`,
            icon: Cpu,
            activeClass: "border-sky-400/50 bg-sky-500/15 text-sky-200",
          },
          {
            key: "never-give-up" as const,
            label: `廿泊 never give up (${
              posts.filter((p) => p.section === "never-give-up").length
            })`,
            icon: Flame,
            activeClass: "border-violet-400/50 bg-violet-500/20 text-violet-200",
          },
          {
            key: "projects" as const,
            label: `项目展示 (${projects.length})`,
            icon: FolderGit2,
            activeClass: "border-indigo-400/50 bg-indigo-500/15 text-indigo-200",
          },
          {
            key: "comments" as const,
            label: `评论管理 (${comments.length})`,
            icon: MessageSquare,
            activeClass: "border-teal-400/50 bg-teal-500/15 text-teal-200",
          },
        ].map(({ key, label, icon: Icon, activeClass }) => (
          <button
            key={key}
            type="button"
            onClick={() => {
              if (key === "algorithms" || key === "never-give-up") {
                switchToSectionTab(key);
              } else {
                setTab(key);
              }
            }}
            className={`inline-flex items-center gap-2 rounded-xl border px-4 py-2 text-sm font-medium transition ${
              tab === key
                ? activeClass
                : "border-slate-800 bg-slate-900/60 text-slate-400 hover:text-slate-200"
            }`}
          >
            <Icon className="h-4 w-4" />
            <span>{label}</span>
          </button>
        ))}
      </div>

      {notice && (
        <div
          className={`rounded-xl border px-4 py-3 text-sm ${
            notice.type === "ok"
              ? "border-emerald-400/30 bg-emerald-500/10 text-emerald-200"
              : "border-rose-400/30 bg-rose-500/10 text-rose-200"
          }`}
        >
          {notice.text}
        </div>
      )}

      {(tab === "algorithms" || tab === "never-give-up") && (
        <div className="grid gap-6 lg:grid-cols-3">
          <form onSubmit={savePost} className="glass-card space-y-4 rounded-2xl p-6 lg:col-span-2">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex items-center gap-2">
                {tab === "never-give-up" ? (
                  <Flame className="h-4 w-4 text-violet-300" />
                ) : (
                  <Cpu className="h-4 w-4 text-sky-300" />
                )}
                <h2 className="font-semibold text-white">
                  {editingPostId
                    ? tab === "never-give-up"
                      ? "编辑复盘日志"
                      : "编辑算法总结"
                    : tab === "never-give-up"
                    ? "撰写新的复盘 / 成长日志"
                    : "发布新的算法总结"}
                </h2>
              </div>
              <div className="flex flex-wrap items-center gap-2">
                {tab === "never-give-up" && (
                  <button
                    type="button"
                    onClick={() => setPostContent(REVIEW_TEMPLATE)}
                    className="inline-flex items-center gap-1 rounded-lg border border-violet-300/35 bg-violet-400/15 px-3 py-1 text-xs text-violet-100 hover:bg-violet-400/25"
                  >
                    <Sparkles className="h-3.5 w-3.5" />
                    套用复盘模板
                  </button>
                )}
                <button
                  type="button"
                  onClick={() => setPreviewMode((v) => !v)}
                  className="inline-flex items-center gap-1 rounded-lg border border-slate-700 px-3 py-1 text-xs text-slate-300 hover:border-sky-400/50"
                >
                  {previewMode ? <Edit3 className="h-3.5 w-3.5" /> : <Eye className="h-3.5 w-3.5" />}
                  {previewMode ? "返回编辑" : "预览 Markdown"}
                </button>
                {editingPostId && (
                  <button
                    type="button"
                    onClick={() => resetPostForm(tab)}
                    className="inline-flex items-center gap-1 rounded-lg border border-slate-700 px-3 py-1 text-xs text-slate-300"
                  >
                    <Plus className="h-3.5 w-3.5" />
                    新建
                  </button>
                )}
              </div>
            </div>

            <div className="grid gap-3 sm:grid-cols-2">
              <select
                value={postSection}
                onChange={(e) => setPostSection(e.target.value as PostSection)}
                className="rounded-xl border border-slate-700/80 bg-slate-950 px-3 py-2 text-sm text-white"
              >
                <option value="algorithms">算法总结</option>
                <option value="never-give-up">廿泊 never give up</option>
              </select>

              {postSection === "algorithms" && (
                <select
                  value={postDifficulty}
                  onChange={(e) => setPostDifficulty(e.target.value as Difficulty | "")}
                  className="rounded-xl border border-slate-700/80 bg-slate-950 px-3 py-2 text-sm text-white"
                >
                  <option value="Easy">Easy</option>
                  <option value="Medium">Medium</option>
                  <option value="Hard">Hard</option>
                </select>
              )}
            </div>

            <div className="grid gap-3 sm:grid-cols-2">
              <input
                required
                value={postTitle}
                onChange={(e) => setPostTitle(e.target.value)}
                placeholder="文章标题"
                className="rounded-xl border border-slate-700/80 bg-slate-950 px-3.5 py-2 text-sm text-white"
              />
              <input
                value={postSlug}
                onChange={(e) => setPostSlug(e.target.value)}
                placeholder="URL Slug（留空自动生成，如 dp-knapsack）"
                className="rounded-xl border border-slate-700/80 bg-slate-950 px-3.5 py-2 font-mono text-sm text-white"
              />
            </div>

            <input
              value={postSummary}
              onChange={(e) => setPostSummary(e.target.value)}
              placeholder="一句话摘要（展示在列表卡片）"
              className="w-full rounded-xl border border-slate-700/80 bg-slate-950 px-3.5 py-2 text-sm text-white"
            />

            <div className="flex flex-wrap items-center justify-between gap-3">
              <input
                value={postTags}
                onChange={(e) => setPostTags(e.target.value)}
                placeholder="标签（用英文逗号分隔，如 DP, 图论）"
                className="flex-1 rounded-xl border border-slate-700/80 bg-slate-950 px-3.5 py-2 text-sm text-white"
              />
              <label className="inline-flex items-center gap-2 text-xs text-slate-300">
                <input
                  type="checkbox"
                  checked={postPublished}
                  onChange={(e) => setPostPublished(e.target.checked)}
                />
                公开发布（取消勾选为私密草稿）
              </label>
            </div>

            {previewMode ? (
              <div className="min-h-[260px] rounded-xl border border-slate-800 bg-slate-950/80 p-5">
                <MarkdownRenderer content={postContent} />
              </div>
            ) : (
              <textarea
                required
                rows={12}
                value={postContent}
                onChange={(e) => setPostContent(e.target.value)}
                placeholder="使用 Markdown 撰写正文..."
                className="w-full rounded-xl border border-slate-700/80 bg-slate-950 p-4 font-mono text-sm text-slate-100"
              />
            )}

            <button
              type="submit"
              disabled={saving}
              className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-sky-500 to-indigo-500 px-5 py-2.5 text-sm font-semibold text-white"
            >
              <Save className="h-4 w-4" />
              {saving ? "保存中..." : editingPostId ? "保存修改" : "发布文章"}
            </button>
          </form>

          <div className="glass-card space-y-3 rounded-2xl p-5">
            <div className="flex items-center justify-between gap-2">
              <h3 className="text-sm font-semibold text-white">
                {tab === "never-give-up" ? "已有复盘日志" : "已有算法总结"}
              </h3>
              <div className="flex items-center gap-1">
                {(
                  [
                    { key: "all", label: "全部" },
                    { key: "public", label: "公开" },
                    { key: "hidden", label: "已隐藏" },
                  ] as const
                ).map((item) => (
                  <button
                    key={item.key}
                    type="button"
                    onClick={() => setPostVisibilityFilter(item.key)}
                    className={`rounded-md px-2 py-0.5 text-[11px] transition ${
                      postVisibilityFilter === item.key
                        ? "bg-sky-400/20 text-sky-200"
                        : "bg-white/[0.05] text-slate-400 hover:text-slate-200"
                    }`}
                  >
                    {item.label}
                  </button>
                ))}
              </div>
            </div>

            {posts
              .filter((p) => p.section === tab)
              .filter((p) =>
                postVisibilityFilter === "all"
                  ? true
                  : postVisibilityFilter === "public"
                  ? p.published
                  : !p.published
              ).length === 0 ? (
              <p className="text-xs text-slate-400">当前板块下暂无内容，可在左侧发布第一篇。</p>
            ) : (
              posts
                .filter((p) => p.section === tab)
                .filter((p) =>
                  postVisibilityFilter === "all"
                    ? true
                    : postVisibilityFilter === "public"
                    ? p.published
                    : !p.published
                )
                .map((post) => (
                  <div
                    key={post.id}
                    className={`rounded-xl border p-3.5 transition ${
                      post.published
                        ? "border-white/10 bg-slate-950/45"
                        : "border-amber-300/30 bg-amber-500/[0.06]"
                    }`}
                  >
                    <div className="flex items-start justify-between gap-2">
                      <div className="min-w-0">
                        <p className="truncate text-sm font-medium text-slate-100">
                          {post.title}
                        </p>
                        <div className="mt-1.5 flex flex-wrap items-center gap-1.5 font-mono text-[11px]">
                          <span className="text-slate-400">
                            {post.section === "algorithms" ? "算法总结" : "廿泊"}
                          </span>
                          {post.published ? (
                            <span className="rounded bg-teal-400/15 px-1.5 py-0.5 text-[10px] text-teal-200">
                              公开
                            </span>
                          ) : (
                            <span className="inline-flex items-center gap-1 rounded bg-amber-400/20 px-1.5 py-0.5 text-[10px] text-amber-200">
                              <Lock className="h-2.5 w-2.5" />
                              已隐藏（仅你可见）
                            </span>
                          )}
                        </div>
                      </div>
                      <div className="flex shrink-0 items-center gap-1">
                        <button
                          type="button"
                          onClick={() => togglePostVisibility(post)}
                          title={post.published ? "一键隐藏（不让游客看到）" : "恢复公开"}
                          className={`rounded-lg p-1.5 transition ${
                            post.published
                              ? "text-slate-400 hover:bg-amber-400/15 hover:text-amber-200"
                              : "bg-amber-400/15 text-amber-200 hover:bg-teal-400/20 hover:text-teal-200"
                          }`}
                        >
                          {post.published ? (
                            <EyeOff className="h-3.5 w-3.5" />
                          ) : (
                            <Eye className="h-3.5 w-3.5" />
                          )}
                        </button>
                        <button
                          type="button"
                          onClick={() => startEditPost(post)}
                          title="编辑"
                          className="rounded-lg p-1.5 text-slate-400 hover:bg-slate-800 hover:text-sky-300"
                        >
                          <Edit3 className="h-3.5 w-3.5" />
                        </button>
                        <button
                          type="button"
                          onClick={() => deletePost(post.id)}
                          title="删除"
                          className="rounded-lg p-1.5 text-slate-400 hover:bg-slate-800 hover:text-rose-400"
                        >
                          <Trash2 className="h-3.5 w-3.5" />
                        </button>
                      </div>
                    </div>
                  </div>
                ))
            )}
          </div>
        </div>
      )}

      {tab === "projects" && (
        <div className="grid gap-6 lg:grid-cols-3">
          <form onSubmit={saveProject} className="glass-card space-y-4 rounded-2xl p-6 lg:col-span-2">
            <div className="flex items-center justify-between">
              <h2 className="font-semibold text-white">
                {editingProjectId ? "编辑项目" : "新增展示项目"}
              </h2>
              {editingProjectId && (
                <button
                  type="button"
                  onClick={resetProjectForm}
                  className="inline-flex items-center gap-1 rounded-lg border border-slate-700 px-3 py-1 text-xs text-slate-300"
                >
                  <Plus className="h-3.5 w-3.5" />
                  新建
                </button>
              )}
            </div>

            <div className="grid gap-3 sm:grid-cols-2">
              <input
                required
                value={projTitle}
                onChange={(e) => setProjTitle(e.target.value)}
                placeholder="项目名称"
                className="rounded-xl border border-slate-700/80 bg-slate-950 px-3.5 py-2 text-sm text-white"
              />
              <input
                value={projSlug}
                onChange={(e) => setProjSlug(e.target.value)}
                placeholder="URL Slug（如 nian-space）"
                className="rounded-xl border border-slate-700/80 bg-slate-950 px-3.5 py-2 font-mono text-sm text-white"
              />
            </div>

            <input
              value={projTagline}
              onChange={(e) => setProjTagline(e.target.value)}
              placeholder="一句话项目亮点"
              className="w-full rounded-xl border border-slate-700/80 bg-slate-950 px-3.5 py-2 text-sm text-white"
            />

            <div className="grid gap-3 sm:grid-cols-2">
              <input
                value={projDemo}
                onChange={(e) => setProjDemo(e.target.value)}
                placeholder="在线预览链接（可选）"
                className="rounded-xl border border-slate-700/80 bg-slate-950 px-3.5 py-2 text-sm text-white"
              />
              <input
                value={projRepo}
                onChange={(e) => setProjRepo(e.target.value)}
                placeholder="GitHub 仓库链接（可选）"
                className="rounded-xl border border-slate-700/80 bg-slate-950 px-3.5 py-2 text-sm text-white"
              />
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <input
                value={projStack}
                onChange={(e) => setProjStack(e.target.value)}
                placeholder="技术栈（英文逗号分隔）"
                className="flex-1 rounded-xl border border-slate-700/80 bg-slate-950 px-3.5 py-2 text-sm text-white"
              />
              <select
                value={projStatus}
                onChange={(e) => setProjStatus(e.target.value as ProjectStatus)}
                className="rounded-xl border border-slate-700/80 bg-slate-950 px-3 py-2 text-sm text-white"
              >
                <option value="Live">Live</option>
                <option value="In Progress">In Progress</option>
                <option value="Archived">Archived</option>
              </select>
            </div>

            <div className="flex flex-wrap gap-5 text-xs text-slate-300">
              <label className="inline-flex items-center gap-2">
                <input
                  type="checkbox"
                  checked={projFeatured}
                  onChange={(e) => setProjFeatured(e.target.checked)}
                />
                首页精选推荐
              </label>
              <label className="inline-flex items-center gap-2">
                <input
                  type="checkbox"
                  checked={projPublished}
                  onChange={(e) => setProjPublished(e.target.checked)}
                />
                公开发布
              </label>
            </div>

            <textarea
              required
              rows={9}
              value={projDesc}
              onChange={(e) => setProjDesc(e.target.value)}
              placeholder="使用 Markdown 撰写项目复盘..."
              className="w-full rounded-xl border border-slate-700/80 bg-slate-950 p-4 font-mono text-sm text-slate-100"
            />

            <button
              type="submit"
              disabled={saving}
              className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-sky-500 to-indigo-500 px-5 py-2.5 text-sm font-semibold text-white"
            >
              <Save className="h-4 w-4" />
              {saving ? "保存中..." : editingProjectId ? "保存项目" : "发布项目"}
            </button>
          </form>

          <div className="glass-card space-y-3 rounded-2xl p-5">
            <h3 className="text-sm font-semibold text-white">已有项目</h3>
            {projects.length === 0 ? (
              <p className="text-xs text-slate-400">暂无项目，请在左侧新增。</p>
            ) : (
              projects.map((proj) => (
                <div
                  key={proj.id}
                  className="rounded-xl border border-slate-800 bg-slate-950/60 p-3.5"
                >
                  <div className="flex items-start justify-between gap-2">
                    <div>
                      <p className="text-sm font-medium text-slate-100">{proj.title}</p>
                      <p className="mt-1 font-mono text-[11px] text-slate-400">
                        {proj.status} · {proj.published ? "已发布" : "草稿"}
                      </p>
                    </div>
                    <div className="flex items-center gap-1">
                      <button
                        type="button"
                        onClick={() => toggleProjectVisibility(proj)}
                        title={proj.published ? "一键隐藏（不让游客看到）" : "恢复公开"}
                        className={`rounded-lg p-1.5 transition ${
                          proj.published
                            ? "text-slate-400 hover:bg-amber-400/15 hover:text-amber-200"
                            : "bg-amber-400/15 text-amber-200 hover:bg-teal-400/20 hover:text-teal-200"
                        }`}
                      >
                        {proj.published ? (
                          <EyeOff className="h-3.5 w-3.5" />
                        ) : (
                          <Eye className="h-3.5 w-3.5" />
                        )}
                      </button>
                      <button
                        type="button"
                        onClick={() => startEditProject(proj)}
                        title="编辑"
                        className="rounded-lg p-1.5 text-slate-400 hover:bg-slate-800 hover:text-sky-300"
                      >
                        <Edit3 className="h-3.5 w-3.5" />
                      </button>
                      <button
                        type="button"
                        onClick={() => deleteProject(proj.id)}
                        title="删除"
                        className="rounded-lg p-1.5 text-slate-400 hover:bg-slate-800 hover:text-rose-400"
                      >
                        <Trash2 className="h-3.5 w-3.5" />
                      </button>
                    </div>
                  </div>
                </div>
              ))
            )}
          </div>
        </div>
      )}

      {tab === "comments" && (
        <div className="glass-card space-y-3 rounded-2xl p-6">
          <h2 className="font-semibold text-white">全站最新评论（管理员可一键清理）</h2>
          {comments.length === 0 ? (
            <p className="text-sm text-slate-400">暂无游客评论。</p>
          ) : (
            comments.map((c) => (
              <div
                key={c.id}
                className="flex items-start justify-between gap-4 rounded-xl border border-slate-800 bg-slate-950/60 p-4"
              >
                <div className="space-y-1">
                  <div className="flex flex-wrap items-center gap-2 text-xs">
                    <span className="font-semibold text-slate-100">{c.author_name}</span>
                    <span className="rounded bg-slate-800 px-2 py-0.5 font-mono text-[10px] text-sky-300">
                      {c.target_type}:{c.target_slug}
                    </span>
                    <span className="font-mono text-slate-500">
                      {new Date(c.created_at).toLocaleString("zh-CN")}
                    </span>
                  </div>
                  <p className="text-sm text-slate-300">{c.content}</p>
                </div>
                <button
                  type="button"
                  onClick={() => deleteComment(c.id)}
                  className="shrink-0 rounded-lg border border-slate-800 p-2 text-slate-400 hover:border-rose-400/50 hover:text-rose-300"
                  title="删除评论"
                >
                  <Trash2 className="h-4 w-4" />
                </button>
              </div>
            ))
          )}
        </div>
      )}
    </div>
  );
}
