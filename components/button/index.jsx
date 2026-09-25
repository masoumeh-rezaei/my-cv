import Link from "next/link";
import { FiArrowUpRight } from "react-icons/fi";
export default function Button({
  text,
  href,
  className = "",
  download = false,
  variant = "primary",
}) {
  const style =
    variant === "primary"
      ? "bg-cyan-300 text-slate-950 hover:bg-white shadow-[0_0_45px_-12px_#67e8f9]"
      : "border border-white/15 bg-white/[.04] text-white hover:border-cyan-300/50 hover:bg-cyan-300/10";
  return (
    <Link
      href={href}
      download={download}
      target={download ? undefined : "_blank"}
      className={`group inline-flex items-center justify-center gap-2.5 rounded-full px-6 py-3.5 text-sm font-bold transition-all duration-300 hover:-translate-y-1 ${style} ${className}`}
    >
      {text}
      <FiArrowUpRight className="transition-transform group-hover:translate-x-1 group-hover:-translate-y-1" />
    </Link>
  );
}
