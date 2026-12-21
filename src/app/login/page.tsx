import { LoginPortal } from "@/components/LoginPortal";
import { getAdminStatus } from "@/lib/supabase/server";

export default async function LoginPage() {
  const { configured, user, isAdmin } = await getAdminStatus();

  return (
    <LoginPortal
      configured={configured}
      userEmail={user?.email ?? null}
      isAdmin={isAdmin}
    />
  );
}
