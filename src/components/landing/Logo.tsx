interface HarsaLogoProps {
  variant?: "light" | "dark";
  size?: "md" | "sm";
}

export function HarsaLogo({ variant = "light", size = "md" }: HarsaLogoProps) {
  const isDark = variant === "dark";
  const iconSize = size === "sm" ? "w-9 h-9" : "w-10 h-10";
  const titleSize = size === "sm" ? "text-[17px]" : "text-[19px]";
  const subtitleSize = size === "sm" ? "text-[8px]" : "text-[8.5px]";

  return (
    <span className="inline-flex items-center gap-3">
      <svg
        className={`${iconSize} shrink-0`}
        viewBox="0 0 48 48"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
      >
        <path
          d="M5 7H12.5V19H22V26H12.5V37H5V7Z"
          fill={isDark ? "#5A7EC8" : "#3B5BA5"}
        />
        <path
          d="M27.5 11H35V41H27.5V29H18V22H27.5V11Z"
          fill={isDark ? "#FFFFFF" : "#181A1F"}
        />
      </svg>
      <span className="flex flex-col leading-none">
        <span
          className={`font-display font-extrabold ${titleSize} tracking-[0.16em] ${
            isDark ? "text-white" : "text-harsa-ink"
          }`}
        >
          HARSA
        </span>
        <span
          className={`font-display font-medium ${subtitleSize} tracking-[0.26em] mt-1 ${
            isDark ? "text-slate-400" : "text-harsa-slate"
          }`}
        >
          KALA SOLUSINDO
        </span>
      </span>
    </span>
  );
}
