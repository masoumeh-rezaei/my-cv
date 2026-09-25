"use client";
import { motion, useReducedMotion } from "framer-motion";
import {
  SiReact,
  SiNextdotjs,
  SiTypescript,
  SiTailwindcss,
  SiJavascript,
  SiGit,
  SiReactquery,
  SiFigma,
} from "react-icons/si";
const skills = [
  [SiReact, "React", "معماری کامپوننتی", "Component architecture"],
  [SiNextdotjs, "Next.js", "App Router، SSR و SEO", "App Router, SSR and SEO"],
  [
    SiTypescript,
    "TypeScript",
    "کد قابل اعتماد و مقیاس‌پذیر",
    "Reliable, scalable code",
  ],
  [
    SiTailwindcss,
    "Tailwind CSS",
    "دیزاین سیستم و طراحی واکنش‌گرا",
    "Design systems and responsive UI",
  ],
  [SiJavascript, "JavaScript", "الگوهای مدرن ES6+", "Modern ES6+ patterns"],
  [
    SiReactquery,
    "TanStack Query",
    "مدیریت داده‌های سمت سرور",
    "Server-state management",
  ],
  [SiGit, "Git & GitHub", "گردش کار تیمی", "Collaborative workflow"],
  [
    SiFigma,
    "Figma",
    "تبدیل دقیق طراحی به کد",
    "Accurate design-to-code handoff",
  ],
];
export default function Skills({ theme, lang }) {
  const fa = lang === "fa",
    dark = theme === "dark",
    reduceMotion = useReducedMotion();
  return (
    <section
      id="skills"
      className={`relative border-y py-24 transition-colors duration-500 sm:py-28 ${dark ? "border-white/10 bg-[#0b0e16]" : "border-slate-200 bg-white"}`}
    >
      <div className="noise pointer-events-none absolute inset-0 opacity-[.025]" />
      <div className="relative mx-auto max-w-7xl px-5 lg:px-8">
        <p className="font-mono text-xs tracking-[.2em] text-cyan-500">
          02 / {fa ? "مهارت‌ها و ابزارها" : "TOOLKIT"}
        </p>
        <div className="mt-4 grid gap-6 lg:grid-cols-2 lg:items-end">
          <h2
            className={`${fa ? "text-4xl leading-[1.25] sm:text-5xl" : "text-5xl leading-[.95] sm:text-7xl"} font-black tracking-[-.045em]`}
          >
            {fa ? "ابزارهای درست برای" : "The right tools."}
            <br />
            <span className={dark ? "text-slate-600" : "text-slate-400"}>
              {fa ? "ساخت یک محصول حرفه‌ای." : "No unnecessary noise."}
            </span>
          </h2>
          <p className="max-w-md leading-8 text-slate-500">
            {fa
              ? "استک مدرن فرانت‌اند برای ساخت محصولاتی سریع، قابل نگهداری و مقیاس‌پذیر؛ بدون پیچیدگی اضافه."
              : "A modern frontend stack chosen for maintainability, performance and a smooth developer experience."}
          </p>
        </div>
        <div
          className={`mt-14 grid gap-px overflow-hidden rounded-3xl border sm:grid-cols-2 lg:grid-cols-4 ${dark ? "border-white/10 bg-white/10" : "border-slate-200 bg-slate-200 shadow-xl shadow-slate-200/50"}`}
        >
          {skills.map(([Icon, name, faDesc, enDesc], i) => (
            <motion.article
              key={name}
              initial={reduceMotion ? false : { opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.35, delay: Math.min(i * 0.035, 0.2) }}
              className={`group relative p-7 transition-colors duration-300 hover:bg-cyan-300 ${dark ? "bg-[#0b0e16]" : "bg-white"}`}
            >
              <span className="absolute end-5 top-4 font-mono text-[10px] text-slate-500">
                0{i + 1}
              </span>
              <Icon className="text-4xl text-cyan-500 transition-transform duration-300 group-hover:scale-110 group-hover:text-slate-950" />
              <h3 className="mt-9 text-xl font-bold group-hover:text-slate-950">
                {name}
              </h3>
              <p className="mt-2 text-xs leading-6 text-slate-500 group-hover:text-slate-700">
                {fa ? faDesc : enDesc}
              </p>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
