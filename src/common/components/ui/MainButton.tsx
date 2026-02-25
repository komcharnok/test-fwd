import Link from "next/link";
import { ReactNode } from "react";

export interface MainButtonProps {
  label: string | ReactNode;
  mode?: "primary" | "secondary" | "dark" | "dot" | "ghost";
  type?: "button" | "reset" | "submit";
  icon?: string;
  href?: string;
  disabled?: boolean;
  onClick?: () => void;
  width?: string;
  height?: string;
  classNames?: string;
}

export default function MainButton({
  label,
  mode = "primary",
  type = "button",
  icon,
  href,
  disabled = false,
  onClick,
  width,
  height = "40px",
  classNames = "",
}: Readonly<MainButtonProps>) {
  const modeStyles = {
    primary:
      "bg-gradient-to-r from-[#fb6101] to-[#e87722] text-white border border-transparent hover:from-[#e87722] hover:to-[#fb6101]",
    secondary: "bg-white border border-[#e87722] text-[#e87722]",
    ghost: "bg-white/40 text-white",
    dark: "bg-gray-700 text-white",
    dot: "border-2 border-dotted border-gray-500 text-gray-500 hover:bg-gray-500/20",
  };

  const baseClass =
    "inline-flex items-center justify-center gap-1 px-4 py-2 rounded-md custom-font-size-16 shadow transition-all duration-150 active:scale-95 disabled:opacity-50 disabled:cursor-not-allowed";

  // ✅ ใช้ array join จะ clean กว่า
  const buttonClass = [
    baseClass,
    modeStyles[mode],
    disabled ? "pointer-events-none opacity-50" : "",
    classNames,
  ].join(" ");

  const content = (
    <>
      {icon && <span className="material-symbols-outlined">{icon}</span>}
      {label}
    </>
  );

  // 👉 LINK CASE
  if (href) {
    return (
      <Link
        href={disabled ? "#" : href}
        className={buttonClass}
        style={{ width, height }}
        onClick={(e) => {
          if (disabled) e.preventDefault();
        }}
      >
        {content}
      </Link>
    );
  }

  // 👉 BUTTON CASE
  return (
    <button
      type={type}
      className={buttonClass}
      onClick={onClick}
      style={{ width, height }}
      disabled={disabled}
    >
      {content}
    </button>
  );
}
