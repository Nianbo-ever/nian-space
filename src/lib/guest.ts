export interface GuestProfile {
  id: string;
  name: string;
  secret: string;
  createdAt: string;
}

const STORAGE_KEY = "nianspace_guest_profile";
const MY_COMMENTS_KEY = "nianspace_my_comments";
export const AUTH_CHANGE_EVENT = "nianspace-auth-change";

function randomToken(length: number, alphabet: string): string {
  const bytes = new Uint8Array(length);
  if (typeof window !== "undefined" && window.crypto?.getRandomValues) {
    window.crypto.getRandomValues(bytes);
  } else {
    for (let i = 0; i < length; i++) bytes[i] = Math.floor(Math.random() * 256);
  }
  let out = "";
  for (let i = 0; i < length; i++) {
    out += alphabet[bytes[i] % alphabet.length];
  }
  return out;
}

function generateGuestCode(): string {
  return `NS-${randomToken(4, "ABCDEFGHJKLMNPQRSTUVWXYZ23456789")}`;
}

function generateGuestSecret(): string {
  return randomToken(
    32,
    "abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789"
  );
}

export function getGuestProfile(): GuestProfile | null {
  if (typeof window === "undefined") return null;
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as Partial<GuestProfile>;
    if (!parsed?.id || !parsed?.name) return null;

    // 兼容旧版游客资料，自动补齐高熵删除密钥
    if (!parsed.secret || parsed.secret.length < 24) {
      const upgraded: GuestProfile = {
        id: parsed.id,
        name: parsed.name,
        secret: generateGuestSecret(),
        createdAt: parsed.createdAt ?? new Date().toISOString(),
      };
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(upgraded));
      return upgraded;
    }

    return parsed as GuestProfile;
  } catch {
    return null;
  }
}

export function createOrGetGuestProfile(): GuestProfile {
  const existing = getGuestProfile();
  if (existing) return existing;

  const id = generateGuestCode();
  const profile: GuestProfile = {
    id,
    name: `访客 #${id.replace("NS-", "")}`,
    secret: generateGuestSecret(),
    createdAt: new Date().toISOString(),
  };

  if (typeof window !== "undefined") {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(profile));
    window.dispatchEvent(new Event(AUTH_CHANGE_EVENT));
  }

  return profile;
}

export function clearGuestProfile() {
  if (typeof window === "undefined") return;
  window.localStorage.removeItem(STORAGE_KEY);
  window.dispatchEvent(new Event(AUTH_CHANGE_EVENT));
}

export function getMyCommentIds(): string[] {
  if (typeof window === "undefined") return [];
  try {
    const raw = window.localStorage.getItem(MY_COMMENTS_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

export function recordMyCommentId(commentId: string) {
  if (typeof window === "undefined") return;
  const current = getMyCommentIds();
  if (!current.includes(commentId)) {
    window.localStorage.setItem(
      MY_COMMENTS_KEY,
      JSON.stringify([commentId, ...current].slice(0, 200))
    );
  }
}

export function removeMyCommentId(commentId: string) {
  if (typeof window === "undefined") return;
  const next = getMyCommentIds().filter((id) => id !== commentId);
  window.localStorage.setItem(MY_COMMENTS_KEY, JSON.stringify(next));
}
