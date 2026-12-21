# NianSpace · 廿泊的科技风个人学习博客

包含四大板块：**首页**、**算法总结**、**项目展示**、**廿泊 never give up**，以及基于 **Supabase PostgreSQL RLS** 实现的权限隔离系统（仅博主可编辑正文内容，游客可自由阅读与互动评论）。

## 本地启动

```powershell
npm install
npm run dev
```

打开浏览器访问 `http://localhost:3000` 即可预览（未配置 `.env.local` 时会自动启用本地演示数据）。

## 连接 Supabase 并上线部署

1. 在 [Supabase](https://supabase.com/) 创建免费项目，打开 **SQL Editor**，执行 `supabase/schema.sql`。
2. 在 **Authentication → Users** 创建你的博主登录账号，并在 SQL Editor 执行 `schema.sql` 底部的管理员绑定 SQL：
   ```sql
   insert into public.admin_users (user_id)
   select id from auth.users where email = '你的博主邮箱@example.com'
   on conflict do nothing;
   ```
3. 复制 `.env.example` 为 `.env.local`，填入你的 `NEXT_PUBLIC_SUPABASE_URL` 与 `NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY`。
4. 将代码推送到 GitHub，在 [Vercel](https://vercel.com/) 导入仓库并配置同样的两个环境变量，一键发布上线。
