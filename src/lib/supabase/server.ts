import { cache } from "react";
import { createServerClient } from "@supabase/ssr";
import { cookies } from "next/headers";
import { getSupabaseConfig } from "./client";

export async function createServerSupabaseClient() {
  const config = getSupabaseConfig();
  if (!config) return null;

  const cookieStore = await cookies();

  return createServerClient(config.url, config.key, {
    cookies: {
      getAll() {
        return cookieStore.getAll();
      },
      setAll(cookiesToSet) {
        try {
          cookiesToSet.forEach(({ name, value, options }) =>
            cookieStore.set(name, value, options)
          );
        } catch {
          // Server Component 中调用 setAll 时忽略
        }
      },
    },
  });
}

/**
 * 使用 React cache() 在单次请求内去重（避免 layout + page 重复查两次），
 * 且对未持有 Supabase 登录 Cookie 的普通游客 0ms 直接返回，零额外网络往返！
 */
export const getAdminStatus = cache(async () => {
  const config = getSupabaseConfig();
  if (!config) {
    return { configured: false, user: null, isAdmin: false };
  }

  const cookieStore = await cookies();
  const hasAuthCookie = cookieStore
    .getAll()
    .some((c) => c.name.startsWith("sb-") && c.name.includes("auth-token"));

  // 普通游客没有登录 Cookie，直接 0ms 短路返回，省掉跨国 Auth 请求！
  if (!hasAuthCookie) {
    return { configured: true, user: null, isAdmin: false };
  }

  const supabase = await createServerSupabaseClient();
  if (!supabase) {
    return { configured: false, user: null, isAdmin: false };
  }

  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    return { configured: true, user: null, isAdmin: false };
  }

  const { data: adminRow } = await supabase
    .from("admin_users")
    .select("user_id")
    .eq("user_id", user.id)
    .maybeSingle();

  return {
    configured: true,
    user,
    isAdmin: Boolean(adminRow),
  };
});
