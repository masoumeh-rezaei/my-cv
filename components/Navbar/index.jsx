"use client";
import { useEffect, useState } from "react";
import {
  FiMenu,
  FiX,
  FiArrowUpRight,
  FiMoon,
  FiSun,
  FiGlobe,
} from "react-icons/fi";
export default function Navbar({ theme, lang, toggleTheme, toggleLang }) {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const fn = () => setScrolled(scrollY > 30);
    addEventListener("scroll", fn);
    return () => removeEventListener("scroll", fn);
  }, []);
  const fa = lang === "fa";
  const links = fa
    ? [
        ["پروژه‌ها", "projects"],
        ["مهارت‌ها", "skills"],
        ["درباره من", "about"],
        ["تماس", "contact"],
      ]
    : [
        ["Work", "projects"],
        ["Skills", "skills"],
        ["About", "about"],
        ["Contact", "contact"],
      ];
  const dark = theme === "dark";
  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ${scrolled ? `border-b backdrop-blur-xl ${dark ? "border-white/10 bg-[#07090f]/80" : "border-slate-200 bg-white/80"}` : "py-2"}`}
    >
      <nav className="mx-auto flex h-16 max-w-7xl items-center justify-between px-5 lg:px-8">
        <a href="#home" className="group flex items-center gap-3">
          <span className="grid size-10 place-items-center rounded-xl bg-cyan-300 font-black text-slate-950 transition-transform group-hover:rotate-6">
            MR
          </span>
          <span className="hidden text-sm font-bold tracking-wide sm:block">
            MASOUMEH
            <br />
            <span className="text-slate-500">REZAEI</span>
          </span>
        </a>
        <div className="hidden items-center gap-8 md:flex">
          {links.map(([name, id]) => (
            <a
              key={id}
              href={`#${id}`}
              className="relative text-sm text-slate-500 transition-colors after:absolute after:-bottom-2 after:left-0 after:h-px after:w-0 after:bg-cyan-400 after:transition-all hover:text-cyan-400 hover:after:w-full"
            >
              {name}
            </a>
          ))}
        </div>
        <div className="flex items-center gap-2">
          <button
            onClick={toggleLang}
            aria-label="Change language"
            className={`flex h-10 items-center gap-2 rounded-full border px-3 text-xs font-bold transition hover:border-cyan-400 ${dark ? "border-white/10 bg-white/5" : "border-slate-200 bg-white"}`}
          >
            <FiGlobe />
            {fa ? "EN" : "فا"}
          </button>
          <button
            onClick={toggleTheme}
            aria-label="Change theme"
            className={`grid size-10 place-items-center rounded-full border transition hover:rotate-12 hover:border-cyan-400 ${dark ? "border-white/10 bg-white/5" : "border-slate-200 bg-white"}`}
          >
            {dark ? <FiSun /> : <FiMoon />}
          </button>
          <a
            href="mailto:masomehrezaei83.r@gmail.com"
            className="hidden items-center gap-2 rounded-full bg-cyan-300 px-5 py-2.5 text-sm font-bold text-slate-950 transition hover:bg-cyan-200 lg:flex"
          >
            {fa ? "همکاری با من" : "Let's talk"}
            <FiArrowUpRight />
          </a>
          <button
            onClick={() => setOpen(!open)}
            className="grid size-10 place-items-center rounded-full border border-slate-500/20 md:hidden"
            aria-label="Toggle menu"
          >
            {open ? <FiX /> : <FiMenu />}
          </button>
        </div>
      </nav>
      {open && (
        <div
          className={`mx-4 mt-2 rounded-3xl border p-6 shadow-2xl backdrop-blur-xl md:hidden ${dark ? "border-white/10 bg-[#0d111b]/95" : "border-slate-200 bg-white/95"}`}
        >
          {links.map(([name, id]) => (
            <a
              onClick={() => setOpen(false)}
              key={id}
              href={`#${id}`}
              className="block border-b border-slate-500/20 py-4 text-xl font-bold"
            >
              {name}
            </a>
          ))}
        </div>
      )}
    </header>
  );
}
