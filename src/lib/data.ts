import type { CommentItem, Post, PostSection, Project } from "@/types/blog";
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

在算法竞赛和面试高频题中，动态规划（DP）往往决定了解题上限。很多时候，状态转移方程本身并不复杂，难点在于**如何定义最小完备状态**以及**如何降低空间开销**。

### 1. 滚动数组优化（0-1 背包）

当我们发现 \`dp[i][j]\` 只依赖于上一层 \`dp[i - 1][...]\` 时，就可以倒序枚举容量，将空间复杂度从 \`O(N * V)\` 压缩到 \`O(V)\`：

\`\`\`typescript
function knapsack(weights: number[], values: number[], capacity: number): number {
  const dp = new Array<number>(capacity + 1).fill(0);
  for (let i = 0; i < weights.length; i++) {
    for (let w = capacity; w >= weights[i]; w--) {
      dp[w] = Math.max(dp[w], dp[w - weights[i]] + values[i]);
    }
  }
  return dp[capacity];
}
\`\`\`

### 2. 位运算状压心法

当集合大小 \`n <= 20\` 时，可以用一个整数的二进制位表示每个元素的选中状态：

- 判断第 \`i\` 位是否为 1：\`(mask >> i) & 1\`
- 将第 \`i\` 位置为 1：\`mask | (1 << i)\`
- 枚举子集：\`for (let sub = mask; sub > 0; sub = (sub - 1) & mask)\`

> 总结：写 DP 时先写出最直白的记忆化搜索，再改成递推，最后做空间压缩，出错率会大幅下降。`,
    tags: ["动态规划", "状态压缩", "背包问题"],
    difficulty: "Hard",
    published: true,
    created_at: "2026-12-18T10:00:00Z",
    updated_at: "2026-12-18T10:00:00Z",
  },
  {
    id: "demo-alg-2",
    slug: "binary-search-monotonicity-template",
    section: "algorithms",
    title: "二分答案的本质：构造单调性边界的万能模板",
    summary:
      "不再纠结 left < right 还是 left <= right，用红蓝区间划分彻底统一所有二分边界。",
    content: `## 红蓝染色法统一二分边界

二分查找最容易写错的就是死循环和边界加减一。只要把数组想象成左右两段：**左侧恒为蓝色（满足条件 A），右侧恒为红色（不满足条件 A）**，维护开区间 \`(l, r)\`：

\`\`\`cpp
int l = -1, r = n;
while (l + 1 < r) {
    int mid = l + (r - l) / 2;
    if (isBlue(a[mid])) {
        l = mid;
    } else {
        r = mid;
    }
}
// 循环结束时：l 是最后一个蓝色，r 是第一个红色
\`\`\`

### 常见应用题型

1. 最小化最大值（如：分割数组的最大值、爱吃香蕉的珂珂）
2. 最大化最小值（如：磁力两球距离、砍树问题）
3. 浮点数二分（固定迭代 100 次替代 eps 判断）`,
    tags: ["二分查找", "单调性", "模板"],
    difficulty: "Medium",
    published: true,
    created_at: "2026-12-14T08:30:00Z",
    updated_at: "2026-12-14T08:30:00Z",
  },
  {
    id: "demo-alg-3",
    slug: "graph-shortest-path-dijkstra-heap",
    section: "algorithms",
    title: "图论最短路：Dijkstra 堆优化与分层图建模",
    summary:
      "详解非负权图的最短路求法，以及如何通过拆点建图解决“允许免费走 k 条边”的变体。",
    content: `## 核心思想

Dijkstra 算法基于贪心策略：每次从未确定最短路的节点中，取出当前距离起点最近的点 \`u\`，用它去松弛所有邻接边。

### 关键细节
- 使用小根堆（优先队列）维护 \`(dist, node)\`，时间复杂度为 \`O((V + E) log V)\`。
- 遇到堆顶弹出的 \`dist > best[u]\` 时直接 \`continue\`，避免重复扩展过期状态。
- **分层图技巧**：如果题目允许最多跳过 \`k\` 条边的权值，把每个节点拆成 \`k + 1\` 层，层间连权值为 \`0\` 的有向边即可直接套用标准 Dijkstra。`,
    tags: ["图论", "Dijkstra", "优先队列"],
    difficulty: "Medium",
    published: true,
    created_at: "2026-12-09T14:20:00Z",
    updated_at: "2026-12-09T14:20:00Z",
  },
  {
    id: "demo-ngu-1",
    slug: "nian-space-day-one",
    section: "never-give-up",
    title: "为什么建立 NianSpace：把每一次死磕都刻在时间线上",
    summary:
      "写给自己的第一篇公开日志——学习从不是一条平滑的直线，但持续迭代本身就是最硬核的浪漫。",
    content: `## 廿泊 · Never Give Up

很多时候，我们在刷题卡壳、项目报错、或者看不到即时正反馈的时候，最容易怀疑自己。

搭建 **NianSpace** 的初衷很简单：

1. **输出倒逼输入**：能用清晰的结构把一道算法题讲明白，才算真正掌握。
2. **留存工程足迹**：把每一个从 0 到 1 跑起来的项目展示出来，见证代码能力的进化。
3. **和同频的人交流**：欢迎每一位来访的朋友在评论区留下想法、指正错误，或者互相打气。

> 道阻且长，行则将至。保持好奇，保持锋利，Never Give Up。`,
    tags: ["初心", "成长日志", "里程碑"],
    difficulty: null,
    published: true,
    created_at: "2026-12-20T12:00:00Z",
    updated_at: "2026-12-20T12:00:00Z",
  },
  {
    id: "demo-ngu-2",
    slug: "100-days-of-algorithms-reflection",
    section: "never-give-up",
    title: "连续刷题 100 天复盘：从“看题解都晕”到独立 AC",
    summary:
      "记录前 30 天的痛苦期、第 60 天的顿悟时刻，以及我现在每天坚持的复习节奏。",
    content: `## 回顾这 100 天

- **Day 1 - Day 30**：最难熬的阶段，一道 Medium 经常想 40 分钟没有思路。秘诀是**限制单题思考 20 分钟**，没思路立刻看优质题解并合上代码自己默写一遍。
- **Day 31 - Day 70**：按专题集中突破（滑动窗口 → 二分 → 二叉树 → 回溯 → 图论 → DP），开始能一眼识别题目背后的数据结构模型。
- **Day 71 - Day 100**：开始整理错题本和模板库，写代码时更加注重边界条件和复杂度证明。

如果你也在低谷期，别急着否定自己——量变到质变之间，往往只差最后几周的坚持。`,
    tags: ["复盘", "刷题习惯", "坚持"],
    difficulty: null,
    published: true,
    created_at: "2026-12-05T19:00:00Z",
    updated_at: "2026-12-05T19:00:00Z",
  },
];

export const DEMO_PROJECTS: Project[] = [
  {
    id: "demo-proj-1",
    slug: "nian-space-platform",
    title: "NianSpace 个人极客空间",
    tagline: "基于 Next.js + Supabase RLS 构建的全栈科技风个人博客与互动社区",
    description: `### 项目背景
为了统一沉淀算法笔记、展示个人工程项目并记录成长轨迹，设计并开发了 **NianSpace**。

### 核心技术亮点
- **数据库级权限隔离**：通过 PostgreSQL Row Level Security (RLS) 与独立管理员表，彻底保证仅博主可增删改正文，游客可自由浏览与评论。
- **科技感视觉体系**：暗黑深空配色 + 网格微光背景 + 毛玻璃拟态卡片，兼顾审美与阅读专注度。
- **在线管理后台**：内置 Markdown 实时编辑器，支持随时发布与更新算法总结、项目和随笔。`,
    tech_stack: ["Next.js", "TypeScript", "Tailwind CSS", "Supabase", "PostgreSQL RLS"],
    demo_url: "https://nianspace.vercel.app",
    repo_url: "https://github.com",
    status: "Live",
    featured: true,
    published: true,
    created_at: "2026-12-19T09:00:00Z",
    updated_at: "2026-12-19T09:00:00Z",
  },
  {
    id: "demo-proj-2",
    slug: "algo-visualizer-engine",
    title: "AlgoPulse 算法可视化引擎",
    tagline: "支持图论寻路、排序与动态规划状态转移单步回放的交互式教学工具",
    description: `### 项目简介
把抽象的指针移动和状态转移变成肉眼可见的动画帧，帮助自己和同学更直观地理解经典算法。

### 实现细节
- 使用生成器（Generator）抽象每一步算法快照，支持暂停、倍速和逐帧回退。
- 支持自定义网格障碍物，实时对比 BFS、Dijkstra 与 A* 算法的搜索范围。`,
    tech_stack: ["React", "TypeScript", "Canvas API", "Tailwind CSS"],
    demo_url: "https://example.com",
    repo_url: "https://github.com",
    status: "In Progress",
    featured: true,
    published: true,
    created_at: "2026-11-28T16:00:00Z",
    updated_at: "2026-11-28T16:00:00Z",
  },
  {
    id: "demo-proj-3",
    slug: "focus-terminal-cli",
    title: "FocusTerm 终端番茄钟与学习雷达",
    tagline: "面向开发者的命令行专注计时与每日学习热力图统计工具",
    description: `### 项目简介
在写代码时不想切出终端？FocusTerm 提供轻量级命令行番茄钟，并将每日专注记录汇总为 GitHub 风格的贡献热力图。`,
    tech_stack: ["Node.js", "TypeScript", "SQLite", "CLI"],
    demo_url: null,
    repo_url: "https://github.com",
    status: "Live",
    featured: false,
    published: true,
    created_at: "2026-10-15T11:30:00Z",
    updated_at: "2026-10-15T11:30:00Z",
  },
];

export const DEMO_COMMENTS: CommentItem[] = [
  {
    id: "demo-c-1",
    target_type: "wall",
    target_slug: "never-give-up",
    author_name: "廿泊 (Nian)",
    content: "欢迎来到 NianSpace！这里是「廿泊 never give up」互动墙，欢迎留下你的足迹、问题或鼓励 ✨",
    is_admin_reply: true,
    user_id: null,
    created_at: "2026-12-20T12:10:00Z",
  },
  {
    id: "demo-c-2",
    target_type: "post",
    target_slug: "dynamic-programming-state-compression",
    author_name: "路过的刷题人",
    content: "滚动数组倒序枚举那段讲得很清晰，终于明白为什么 0-1 背包必须从大到小遍历容量了！",
    is_admin_reply: false,
    user_id: null,
    created_at: "2026-12-19T15:40:00Z",
  },
];

export async function getPosts(section?: PostSection, includeDrafts = false): Promise<{
  posts: Post[];
  isDemo: boolean;
}> {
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
  if (!includeDrafts) {
    query = query.eq("published", true);
  }

  const { data, error } = await query;
  if (error || !data) {
    const filtered = section
      ? DEMO_POSTS.filter((p) => p.section === section)
      : DEMO_POSTS;
    return { posts: filtered, isDemo: true };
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
    return {
      post: DEMO_POSTS.find((p) => p.slug === slug) ?? null,
      isDemo: true,
    };
  }

  return { post: (data as Post) ?? null, isDemo: false };
}

export async function getProjects(includeDrafts = false): Promise<{
  projects: Project[];
  isDemo: boolean;
}> {
  const supabase = await createServerSupabaseClient();
  if (!supabase) {
    return { projects: DEMO_PROJECTS, isDemo: true };
  }

  let query = supabase
    .from("projects")
    .select("*")
    .order("featured", { ascending: false })
    .order("created_at", { ascending: false });

  if (!includeDrafts) {
    query = query.eq("published", true);
  }

  const { data, error } = await query;
  if (error || !data) {
    return { projects: DEMO_PROJECTS, isDemo: true };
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
    return {
      project: DEMO_PROJECTS.find((p) => p.slug === slug) ?? null,
      isDemo: true,
    };
  }

  return { project: (data as Project) ?? null, isDemo: false };
}

export async function getComments(
  targetType: CommentItem["target_type"],
  targetSlug: string
): Promise<{ comments: CommentItem[]; isDemo: boolean }> {
  const supabase = await createServerSupabaseClient();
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
    return {
      comments: DEMO_COMMENTS.filter(
        (c) => c.target_type === targetType && c.target_slug === targetSlug
      ),
      isDemo: true,
    };
  }

  return { comments: data as CommentItem[], isDemo: false };
}
