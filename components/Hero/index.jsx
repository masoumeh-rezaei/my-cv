"use client";
import { useEffect, useState } from "react";
import Image from "next/image";
import {
  AnimatePresence,
  motion,
  useReducedMotion,
  useScroll,
  useTransform,
} from "framer-motion";
import { FiArrowDownRight, FiCode, FiCpu } from "react-icons/fi";
import profile from "../../public/Images/my-pic.jpg";
import Button from "../button";
import Socials from "../socials";
export default function Hero({ theme, lang }) {
  const fa = lang === "fa",
    dark = theme === "dark",
    reduce = useReducedMotion();
  const [index, setIndex] = useState(0);
  const words = fa
    ? ["سریع", "خلاقانه", "دسترس‌پذیر"]
    : ["fast", "beautiful", "accessible"];
  const c = fa
    ? {
        available: "آماده همکاری در پروژه‌های جدید",
        role: "توسعه‌دهنده فرانت‌اند · مهندس رابط کاربری",
        title: "ایده‌ها را به تجربه‌های دیجیتال تبدیل می‌کنم.",
        start: "من معصومه هستم؛ توسعه‌دهنده فرانت‌اند و سازنده محصولاتی",
        end: "با React و Next.js و توجه جدی به تجربه کاربر.",
        work: "مشاهده پروژه‌ها",
        cv: "دانلود رزومه",
        location: "ساکن تهران",
        name: "معصومه رضایی",
        years: "سال تجربه",
        clean: "کد تمیز، رابط دقیق",
        scroll: "برای دیدن ادامه اسکرول کنید",
      }
    : {
        available: "Available for new opportunities",
        role: "Frontend Developer · UI Engineer",
        title: "I turn ideas into digital experiences.",
        start: "I'm Masoumeh — a frontend developer crafting",
        end: "pixel-perfect products with React, Next.js and a sharp eye for interaction.",
        work: "Explore my work",
        cv: "Download CV",
        location: "Based in Tehran",
        name: "Masoumeh Rezaei",
        years: "Years experience",
        clean: "Clean code. Sharp UI.",
        scroll: "Scroll to explore",
      };
  useEffect(() => {
    if (reduce) return;
    const id = setInterval(() => setIndex((i) => (i + 1) % words.length), 2400);
    return () => clearInterval(id);
  }, [lang, reduce, words.length]);
  const { scrollY } = useScroll();
  const imageY = useTransform(scrollY, [0, 700], [0, reduce ? 0 : 110]);
  return (
    <section
      id="home"
      className="relative flex min-h-screen items-center overflow-hidden pt-28"
    >
      <div
        className={`grid-mask absolute inset-0 ${dark ? "opacity-100" : "opacity-35"}`}
      />
      <motion.div
        animate={
          reduce ? undefined : { x: [0, 70, -20, 0], y: [0, -30, 60, 0] }
        }
        transition={{ duration: 18, repeat: Infinity }}
        className="absolute left-[5%] top-[18%] size-72 rounded-full bg-cyan-400/20 blur-[100px]"
      />
      <motion.div
        animate={
          reduce ? undefined : { x: [0, -60, 20, 0], y: [0, 50, -30, 0] }
        }
        transition={{ duration: 22, repeat: Infinity }}
        className="absolute bottom-[8%] right-[5%] size-80 rounded-full bg-violet-500/20 blur-[110px]"
      />
      <div className="relative mx-auto grid w-full max-w-7xl items-center gap-16 px-5 pb-20 lg:grid-cols-[1.15fr_.85fr] lg:px-8">
        <motion.div
          initial={reduce ? false : { opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
        >
          <div
            className={`mb-7 inline-flex items-center gap-3 rounded-full border px-4 py-2 text-xs shadow-lg backdrop-blur ${dark ? "border-white/10 bg-white/[.04] text-slate-300" : "border-slate-200 bg-white/80 text-slate-600"}`}
          >
            <span className="relative flex size-2">
              <span className="absolute inline-flex size-full animate-ping rounded-full bg-emerald-400 opacity-75" />
              <span className="relative size-2 rounded-full bg-emerald-400" />
            </span>
            {c.available}
          </div>
          <div className="mb-5 flex items-center gap-3">
            <span className="h-px w-8 bg-cyan-400" />
            <p className="text-xs font-bold uppercase tracking-[.18em] text-cyan-500">
              {c.role}
            </p>
          </div>
          <h1
            className={`${fa ? "text-4xl leading-[1.2] sm:text-5xl lg:text-6xl" : "text-5xl leading-[.92] sm:text-7xl lg:text-[82px]"} max-w-4xl font-black tracking-[-.05em]`}
          >
            {c.title}
          </h1>
          <div
            className={`mt-8 max-w-2xl text-base leading-8 sm:text-lg ${dark ? "text-slate-400" : "text-slate-600"}`}
          >
            <span>{c.start} </span>
            <span className="relative inline-grid min-w-28 overflow-hidden align-bottom font-black text-cyan-500">
              <AnimatePresence mode="wait">
                <motion.span
                  key={`${lang}-${index}`}
                  initial={reduce ? false : { y: 24, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  exit={{ y: -24, opacity: 0 }}
                  transition={{ duration: 0.3 }}
                >
                  {words[index]}
                </motion.span>
              </AnimatePresence>
            </span>
            <span> {c.end}</span>
          </div>
          <div className="mt-9 flex flex-col gap-3 sm:flex-row">
            <Button text={c.work} href="#projects" />
            <Button
              text={c.cv}
              href="/downloads/My.cv.pdf"
              download
              variant="secondary"
            />
          </div>
          <div className="mt-8 flex items-center gap-5">
            <Socials />
            <span
              className={`hidden h-px w-20 sm:block ${dark ? "bg-white/10" : "bg-slate-300"}`}
            />
            <span className="hidden text-[10px] uppercase tracking-widest text-slate-500 sm:block">
              {c.scroll}
            </span>
          </div>
        </motion.div>
        <motion.div
          style={{ y: imageY }}
          initial={reduce ? false : { opacity: 0, scale: 0.9, rotate: 3 }}
          animate={{ opacity: 1, scale: 1, rotate: 0 }}
          className="relative mx-auto w-full max-w-md"
        >
          <motion.div
            animate={reduce ? undefined : { rotate: 360 }}
            transition={{ duration: 25, repeat: Infinity, ease: "linear" }}
            className="absolute -inset-8 rounded-[45%] border border-dashed border-cyan-400/25"
          />
          <div
            className={`relative overflow-hidden rounded-[2rem] border p-3 shadow-2xl ${dark ? "border-white/10 bg-white/5" : "border-white bg-white/80"}`}
          >
            <div className="absolute inset-0 z-10 bg-gradient-to-t from-slate-950 via-transparent to-transparent" />
            <Image
              src={profile}
              alt={c.name}
              priority
              className="aspect-[4/5] w-full rounded-[1.5rem] object-cover object-top"
            />
            <div
              className={`absolute bottom-8 z-20 text-white ${fa ? "right-8" : "left-8"}`}
            >
              <p className="text-xs text-cyan-300">{c.location}</p>
              <h2 className="mt-1 text-2xl font-bold">{c.name}</h2>
            </div>
          </div>
          <motion.div
            animate={reduce ? undefined : { y: [0, -8, 0] }}
            transition={{ duration: 4, repeat: Infinity }}
            className={`absolute -left-8 top-20 z-30 rounded-2xl border p-4 shadow-xl backdrop-blur ${dark ? "border-white/10 bg-[#111722]/90" : "border-slate-200 bg-white/90"}`}
          >
            <FiCpu className="mb-3 text-cyan-500" />
            <p className="text-3xl font-black text-cyan-500">3+</p>
            <p className="text-[10px] uppercase tracking-widest text-slate-500">
              {c.years}
            </p>
          </motion.div>
          <motion.div
            animate={reduce ? undefined : { y: [0, 8, 0] }}
            transition={{ duration: 5, repeat: Infinity }}
            className="absolute -right-7 bottom-24 z-30 flex items-center gap-2 rounded-full bg-cyan-300 px-4 py-3 text-xs font-bold text-slate-950 shadow-xl"
          >
            <FiCode />
            {c.clean}
            <FiArrowDownRight />
          </motion.div>
        </motion.div>
      </div>
      <div
        className={`absolute bottom-0 left-0 w-full overflow-hidden border-y py-4 ${dark ? "border-white/10 bg-white/[.02]" : "border-slate-300 bg-white/70"}`}
      >
        <motion.div
          animate={
            reduce ? undefined : { x: fa ? ["-50%", "0%"] : ["0%", "-50%"] }
          }
          transition={{ duration: 24, repeat: Infinity, ease: "linear" }}
          className={`flex w-max gap-10 whitespace-nowrap text-sm font-black tracking-[.2em] ${dark ? "text-white/20" : "text-slate-700"}`}
        >
          REACT ✦ NEXT.JS ✦ TYPESCRIPT ✦ TAILWIND ✦ MOTION ✦ ACCESSIBILITY ✦
          REACT ✦ NEXT.JS ✦ TYPESCRIPT ✦ TAILWIND ✦ MOTION ✦ ACCESSIBILITY ✦
        </motion.div>
      </div>
    </section>
  );
}
