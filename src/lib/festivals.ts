export type FestivalId =
  | "daily"
  | "new-year"
  | "chinese-new-year-eve"
  | "spring-festival"
  | "valentines-day"
  | "lantern-festival"
  | "womens-day"
  | "qingming"
  | "labor-day"
  | "youth-day"
  | "mothers-day"
  | "childrens-day"
  | "dragon-boat"
  | "fathers-day"
  | "qixi"
  | "teachers-day"
  | "mid-autumn"
  | "national-day"
  | "programmers-day"
  | "halloween"
  | "thanksgiving"
  | "winter-solstice"
  | "christmas";

export interface FestivalInfo {
  id: FestivalId;
  name: string;
  greeting: string;
  accent: string;
  particleMood: "snow" | "lantern" | "warm" | "star";
}

export const FESTIVALS: Record<Exclude<FestivalId, "daily">, FestivalInfo> = {
  "new-year": {
    id: "new-year",
    name: "元旦新年",
    greeting: "元旦快乐 · 万象更新",
    accent: "from-sky-300/22 to-indigo-400/20 border-sky-300/35 text-sky-100",
    particleMood: "star",
  },
  "chinese-new-year-eve": {
    id: "chinese-new-year-eve",
    name: "除夕夜",
    greeting: "除夕团圆 · 岁岁常欢愉",
    accent: "from-rose-400/24 to-amber-400/20 border-rose-300/40 text-rose-100",
    particleMood: "lantern",
  },
  "spring-festival": {
    id: "spring-festival",
    name: "春节",
    greeting: "新春大吉 · 万事胜意",
    accent: "from-rose-400/24 to-amber-400/20 border-rose-300/35 text-rose-100",
    particleMood: "lantern",
  },
  "valentines-day": {
    id: "valentines-day",
    name: "情人节",
    greeting: "情人节快乐 · 愿温柔常伴",
    accent: "from-pink-400/24 to-rose-400/20 border-pink-300/40 text-pink-100",
    particleMood: "warm",
  },
  "lantern-festival": {
    id: "lantern-festival",
    name: "正月十五 · 元宵节",
    greeting: "花好月圆 · 小月兔送福",
    accent: "from-amber-300/22 to-violet-400/20 border-amber-300/35 text-amber-100",
    particleMood: "lantern",
  },
  "womens-day": {
    id: "womens-day",
    name: "三八妇女节",
    greeting: "闪闪发光 · 自在如风",
    accent: "from-fuchsia-400/22 to-pink-400/20 border-pink-300/35 text-pink-100",
    particleMood: "warm",
  },
  qingming: {
    id: "qingming",
    name: "清明节",
    greeting: "清明春和 · 踏青安康",
    accent: "from-emerald-400/20 to-teal-400/18 border-emerald-300/35 text-emerald-100",
    particleMood: "warm",
  },
  "labor-day": {
    id: "labor-day",
    name: "五一劳动节",
    greeting: "五一快乐 · 致敬每一份热爱",
    accent: "from-amber-400/22 to-orange-400/18 border-amber-300/35 text-amber-100",
    particleMood: "warm",
  },
  "youth-day": {
    id: "youth-day",
    name: "五四青年节",
    greeting: "青春炽热 · 永远向光奔跑",
    accent: "from-sky-400/22 to-cyan-400/20 border-sky-300/35 text-sky-100",
    particleMood: "star",
  },
  "mothers-day": {
    id: "mothers-day",
    name: "母亲节",
    greeting: "爸爸妈妈辛苦了 · 祝妈妈平安喜乐",
    accent: "from-pink-400/22 to-rose-300/20 border-pink-300/35 text-pink-100",
    particleMood: "warm",
  },
  "childrens-day": {
    id: "childrens-day",
    name: "六一儿童节",
    greeting: "六一快乐 · 永远保持童心",
    accent: "from-yellow-300/22 to-sky-400/20 border-yellow-200/35 text-yellow-100",
    particleMood: "star",
  },
  "dragon-boat": {
    id: "dragon-boat",
    name: "端午节",
    greeting: "端午安康 · 一举高“粽”",
    accent: "from-emerald-400/22 to-lime-400/18 border-emerald-300/35 text-emerald-100",
    particleMood: "warm",
  },
  "fathers-day": {
    id: "fathers-day",
    name: "父亲节",
    greeting: "爸爸妈妈辛苦了 · 感谢一路守护",
    accent: "from-sky-400/22 to-amber-300/20 border-sky-300/35 text-sky-100",
    particleMood: "warm",
  },
  qixi: {
    id: "qixi",
    name: "七夕节",
    greeting: "七夕今宵 · 星河长明",
    accent: "from-violet-400/24 to-pink-400/20 border-violet-300/35 text-violet-100",
    particleMood: "star",
  },
  "teachers-day": {
    id: "teachers-day",
    name: "教师节",
    greeting: "教师节快乐 · 感恩一路指引",
    accent: "from-amber-300/22 to-rose-300/18 border-amber-200/35 text-amber-100",
    particleMood: "warm",
  },
  "mid-autumn": {
    id: "mid-autumn",
    name: "中秋节",
    greeting: "但愿人长久 · 千里共婵娟",
    accent: "from-amber-300/22 to-indigo-400/20 border-amber-200/35 text-amber-100",
    particleMood: "lantern",
  },
  "national-day": {
    id: "national-day",
    name: "国庆节",
    greeting: "国庆快乐 · 山河无恙",
    accent: "from-red-400/24 to-amber-400/20 border-red-300/40 text-red-100",
    particleMood: "lantern",
  },
  "programmers-day": {
    id: "programmers-day",
    name: "1024 程序员节",
    greeting: "1024 快乐 · 永无 Bug，把把 AC！",
    accent: "from-cyan-400/22 to-indigo-400/22 border-cyan-300/40 text-cyan-100",
    particleMood: "star",
  },
  halloween: {
    id: "halloween",
    name: "万圣节",
    greeting: "Trick or Treat · 保持有趣",
    accent: "from-orange-400/22 to-purple-500/20 border-orange-300/35 text-orange-100",
    particleMood: "warm",
  },
  thanksgiving: {
    id: "thanksgiving",
    name: "感恩节",
    greeting: "感恩节快乐 · 感谢每一次相遇",
    accent: "from-orange-300/22 to-amber-400/18 border-orange-200/35 text-orange-100",
    particleMood: "warm",
  },
  "winter-solstice": {
    id: "winter-solstice",
    name: "冬至",
    greeting: "冬至安康 · 记得吃热乎的",
    accent: "from-sky-300/20 to-amber-300/18 border-sky-200/35 text-sky-100",
    particleMood: "snow",
  },
  christmas: {
    id: "christmas",
    name: "圣诞节",
    greeting: "Merry Christmas · 平安喜乐",
    accent: "from-emerald-400/22 to-rose-400/18 border-emerald-300/35 text-emerald-100",
    particleMood: "snow",
  },
};

export const ALL_FESTIVAL_IDS = Object.keys(FESTIVALS) as Exclude<FestivalId, "daily">[];

/** 格式化非节日当天的日期（如 "12月22日 · 周二"），0 外部依赖 */
export function buildDailyCatCard(now = new Date()): FestivalInfo {
  const m = now.getMonth() + 1;
  const d = now.getDate();
  const weekdays = ["周日", "周一", "周二", "周三", "周四", "周五", "周六"];
  const w = weekdays[now.getDay()];

  return {
    id: "daily",
    name: `${m}月${d}日 · ${w}`,
    greeting: "猫猫陪你元气满满的一天 🐾",
    accent: "from-sky-400/18 via-indigo-400/16 to-pink-400/16 border-sky-200/30 text-sky-100",
    particleMood: "star",
  };
}

/** 利用浏览器内置 Intl 农历 API（0 依赖）获取农历月日 */
function getLunarMonthDay(date: Date): { month: number; day: number } | null {
  try {
    const parts = new Intl.DateTimeFormat("zh-CN-u-ca-chinese", {
      month: "numeric",
      day: "numeric",
    }).formatToParts(date);
    const monthStr = parts.find((p) => p.type === "month")?.value ?? "";
    const dayStr = parts.find((p) => p.type === "day")?.value ?? "";
    const month = parseInt(monthStr.replace(/\D/g, ""), 10);
    const day = parseInt(dayStr.replace(/\D/g, ""), 10);
    if (!Number.isNaN(month) && !Number.isNaN(day)) {
      return { month, day };
    }
    return null;
  } catch {
    return null;
  }
}

/** 计算某月第 N 个星期几（母亲节：5月第2个周日，父亲节：6月第3个周日，感恩节：11月第4个周四） */
function isNthWeekdayOfMonth(
  date: Date,
  targetMonth: number,
  weekday: number,
  nth: number
): boolean {
  if (date.getMonth() + 1 !== targetMonth || date.getDay() !== weekday) {
    return false;
  }
  return Math.ceil(date.getDate() / 7) === nth;
}

export function detectTodayFestival(now = new Date()): FestivalInfo | null {
  const m = now.getMonth() + 1;
  const d = now.getDate();

  // 1. 农历传统大节优先判定（0 外部依赖）
  const lunar = getLunarMonthDay(now);
  if (lunar) {
    // 除夕：明天是正月初一
    const tomorrow = new Date(now.getTime() + 86400000);
    const tomorrowLunar = getLunarMonthDay(tomorrow);
    if (tomorrowLunar?.month === 1 && tomorrowLunar?.day === 1) {
      return FESTIVALS["chinese-new-year-eve"];
    }
    if (lunar.month === 1 && lunar.day >= 1 && lunar.day <= 7) {
      return FESTIVALS["spring-festival"];
    }
    if (lunar.month === 1 && lunar.day === 15) {
      return FESTIVALS["lantern-festival"];
    }
    if (lunar.month === 5 && lunar.day === 5) {
      return FESTIVALS["dragon-boat"];
    }
    if (lunar.month === 7 && lunar.day === 7) {
      return FESTIVALS["qixi"];
    }
    if (lunar.month === 8 && lunar.day === 15) {
      return FESTIVALS["mid-autumn"];
    }
  }

  // 2. 公历与国际主流节日
  if (m === 1 && d <= 3) return FESTIVALS["new-year"];
  if (m === 2 && d === 14) return FESTIVALS["valentines-day"];
  if (m === 3 && d === 8) return FESTIVALS["womens-day"];
  if (m === 4 && (d === 4 || d === 5)) return FESTIVALS["qingming"];
  if (m === 5 && d >= 1 && d <= 3) return FESTIVALS["labor-day"];
  if (m === 5 && d === 4) return FESTIVALS["youth-day"];
  if (isNthWeekdayOfMonth(now, 5, 0, 2)) return FESTIVALS["mothers-day"];
  if (m === 6 && d === 1) return FESTIVALS["childrens-day"];
  if (isNthWeekdayOfMonth(now, 6, 0, 3)) return FESTIVALS["fathers-day"];
  if (m === 9 && d === 10) return FESTIVALS["teachers-day"];
  if (m === 10 && d >= 1 && d <= 7) return FESTIVALS["national-day"];
  if (m === 10 && d === 24) return FESTIVALS["programmers-day"];
  if (m === 10 && d === 31) return FESTIVALS["halloween"];
  if (isNthWeekdayOfMonth(now, 11, 4, 4)) return FESTIVALS["thanksgiving"];
  if (m === 12 && (d === 21 || d === 22)) return FESTIVALS["winter-solstice"];
  if (m === 12 && d >= 24 && d <= 26) return FESTIVALS["christmas"];

  return null;
}
