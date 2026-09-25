import Link from "next/link";
import { FaGithub, FaInstagram, FaLinkedinIn } from "react-icons/fa";
const links = [
  ["GitHub", "https://github.com/masoumeh-rezaei", FaGithub],
  [
    "LinkedIn",
    "https://www.linkedin.com/in/masomeh-rezaei-b597b5285",
    FaLinkedinIn,
  ],
  ["Instagram", "https://www.instagram.com/msmh_rzaei", FaInstagram],
];
export default function Socials({ className = "" }) {
  return (
    <div className={`flex gap-3 ${className}`}>
      {links.map(([name, href, Icon]) => (
        <Link
          key={name}
          aria-label={name}
          href={href}
          target="_blank"
          className="grid size-11 place-items-center rounded-full border border-white/10 bg-white/[.04] text-slate-400 transition-all hover:-translate-y-1 hover:border-cyan-300/50 hover:text-cyan-300"
        >
          <Icon />
        </Link>
      ))}
    </div>
  );
}
