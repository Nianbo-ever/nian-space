import type { SVGProps } from "react";

type IconProps = SVGProps<SVGSVGElement>;

/** 猫耳小房子（首页） */
export function CatHomeIcon({ className = "h-4 w-4", ...props }: IconProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.9"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      {...props}
    >
      {/* 猫耳屋顶轮廓 */}
      <path d="M4 10.5 6.5 4.5 10 8h4l3.5-3.5L20 10.5" />
      <path d="M5 10.5V19a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2v-8.5" />
      {/* 小猫表情门 */}
      <circle cx="9.5" cy="13.5" r="0.7" fill="currentColor" stroke="none" />
      <circle cx="14.5" cy="13.5" r="0.7" fill="currentColor" stroke="none" />
      <path d="M10.2 16.5c.6.8 1.2.8 1.8 0 .6.8 1.2.8 1.8 0" />
    </svg>
  );
}

/** 猫耳芯片（算法总结） */
export function CatAlgoIcon({ className = "h-4 w-4", ...props }: IconProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.9"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      {...props}
    >
      {/* 猫耳 + 芯片主体 */}
      <path d="M6 8.5 7.5 4 10.5 7h3L16.5 4 18 8.5V17a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2V8.5Z" />
      {/* 两侧芯片针脚（兼做可爱小胡须） */}
      <path d="M3 11.5h3M3 15h3M18 11.5h3M18 15h3" />
      {/* 内部芯片核/猫脸 */}
      <circle cx="10" cy="12" r="0.8" fill="currentColor" stroke="none" />
      <circle cx="14" cy="12" r="0.8" fill="currentColor" stroke="none" />
      <path d="M10.5 15h3" />
    </svg>
  );
}

/** 猫耳文件夹（项目展示） */
export function CatProjectIcon({ className = "h-4 w-4", ...props }: IconProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.9"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      {...props}
    >
      {/* 带两只小猫耳的文件夹 */}
      <path d="M3.5 9 5.5 5l3.2 2.8h6.6L18.5 5l2 4v8.5a2.5 2.5 0 0 1-2.5 2.5H6a2.5 2.5 0 0 1-2.5-2.5V9Z" />
      {/* 极简猫爪点缀 */}
      <circle cx="9.5" cy="13" r="0.8" fill="currentColor" stroke="none" />
      <circle cx="14.5" cy="13" r="0.8" fill="currentColor" stroke="none" />
      <path d="M10.5 16c1 .8 2 .8 3 0" />
    </svg>
  );
}

/** 猫耳星火（廿泊 never give up） */
export function CatFlameIcon({ className = "h-4 w-4", ...props }: IconProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.9"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      {...props}
    >
      {/* 猫耳火焰轮廓 */}
      <path d="M6.5 9.5 7.5 4.5l3.5 3c.7-.8 1.3-1.8 1.5-3 1.4 1.2 2.2 2.2 2.5 3.2l2.5-2.7 1 5c.9 1.3 1.3 2.7 1 4.4A7.2 7.2 0 0 1 12 20.5a7.2 7.2 0 0 1-7-6.3c-.2-1.8.4-3.4 1.5-4.7Z" />
      <circle cx="9.8" cy="13.5" r="0.75" fill="currentColor" stroke="none" />
      <circle cx="14.2" cy="13.5" r="0.75" fill="currentColor" stroke="none" />
      <path d="M10.8 16.2c.8.7 1.6.7 2.4 0" />
    </svg>
  );
}

/** 猫耳盾牌（博主后台） */
export function CatShieldIcon({ className = "h-4 w-4", ...props }: IconProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.9"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      {...props}
    >
      <path d="M5 7.5 6.8 3.8 10 6.5h4l3.2-2.7L19 7.5v4.8c0 4.5-3 7.6-7 9.2-4-1.6-7-4.7-7-9.2V7.5Z" />
      <circle cx="9.8" cy="11.8" r="0.75" fill="currentColor" stroke="none" />
      <circle cx="14.2" cy="11.8" r="0.75" fill="currentColor" stroke="none" />
      <path d="M10.5 14.6c1 .8 2 .8 3 0" />
    </svg>
  );
}
