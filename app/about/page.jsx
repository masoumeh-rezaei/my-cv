"use client";
import { motion } from "framer-motion";
import { FiArrowUpRight } from "react-icons/fi";
export default function About({ theme, lang }) {
  const fa = lang === "fa",
    dark = theme === "dark";
  const jobs = fa
    ? [
        [
          "توسعه‌دهنده فرانت‌اند",
          "فریلنس",
          "۱۴۰۲ — اکنون",
          "طراحی و توسعه رابط‌های واکنش‌گرا از ایده تا محصول نهایی.",
        ],
        [
          "توسعه‌دهنده فرانت‌اند",
          "MiliTrans · آلمان",
          "۱۴۰۴",
          "توسعه قابلیت‌های واقعی محصول در یک تیم ریموت و بین‌المللی.",
        ],
        [
          "مدرس زبان انگلیسی",
          "زبان‌سرا",
          "۱۴۰۱ — ۱۴۰۳",
          "برگزاری کلاس‌های خصوصی و گروهی و تقویت مهارت ارتباط و رهبری.",
        ],
      ]
    : [
        [
          "Frontend Developer",
          "Freelance",
          "2023 — Present",
          "Building responsive product interfaces from concept to production.",
        ],
        [
          "Frontend Developer",
          "MiliTrans · Germany",
          "2025",
          "Contributed to production features in a collaborative remote team.",
        ],
        [
          "English Teacher",
          "Zaban Sara",
          "2022 — 2024",
          "Led private and group classes, strengthening communication and leadership.",
        ],
      ];
  return (
    <section id="about" className="py-28">
      <div className="mx-auto max-w-7xl px-5 lg:px-8">
        <div className="grid gap-16 lg:grid-cols-[.9fr_1.1fr]">
          <motion.div
            initial={{ opacity: 0, x: fa ? 40 : -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="lg:sticky lg:top-28 lg:self-start"
          >
            <p className="font-mono text-xs tracking-[.25em] text-cyan-500">
              03 / {fa ? "درباره من و تجربه" : "ABOUT & EXPERIENCE"}
            </p>
            <h2 className="mt-5 text-5xl font-black leading-[.95] tracking-[-.05em] sm:text-7xl">
              {fa ? "مهندسی با درک تجربه انسان." : "Engineering with empathy."}
            </h2>
            <p className="mt-8 max-w-lg text-lg leading-8 text-slate-500">
              {fa
                ? "من در نقطه تلاقی طراحی و مهندسی کار می‌کنم؛ جایی که دسترس‌پذیری، کد قابل نگهداری و جزئیات کوچک، یک رابط معمولی را به محصولی ماندگار تبدیل می‌کنند."
                : "I work where design and engineering meet, caring about accessible interactions, maintainable code and the details that make products memorable."}
            </p>
            <a
              href="mailto:masomehrezaei83.r@gmail.com"
              className="mt-8 inline-flex items-center gap-2 border-b border-cyan-400 pb-2 text-sm font-bold text-cyan-500"
            >
              {fa ? "همکاری با من" : "Work with me"} <FiArrowUpRight />
            </a>
            <div className="mt-14 grid grid-cols-3 gap-3">
              {[
                [fa ? "۳+" : "3+", fa ? "سال تجربه" : "Years"],
                [fa ? "۷+" : "7+", fa ? "پروژه" : "Projects"],
                ["5", fa ? "سال تدریس" : "Years teaching"],
              ].map(([n, l]) => (
                <div
                  key={l}
                  className={`rounded-2xl border p-4 ${dark ? "border-white/10 bg-white/[.03]" : "border-slate-200 bg-white"}`}
                >
                  <strong className="text-3xl text-cyan-500">{n}</strong>
                  <p className="mt-1 text-[10px] uppercase tracking-wider text-slate-500">
                    {l}
                  </p>
                </div>
              ))}
            </div>
          </motion.div>
          <div>
            {jobs.map((j, i) => (
              <motion.article
                key={j[1]}
                initial={{ opacity: 0, x: fa ? -40 : 40 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.12 }}
                className="border-t border-slate-500/20 py-9"
              >
                <div className="flex flex-col justify-between gap-3 sm:flex-row">
                  <div>
                    <span className="font-mono text-[10px] text-cyan-500">
                      0{i + 1}
                    </span>
                    <h3 className="mt-2 text-2xl font-bold">{j[0]}</h3>
                    <p className="mt-1 text-sm text-cyan-500">{j[1]}</p>
                  </div>
                  <time className="font-mono text-xs text-slate-500">
                    {j[2]}
                  </time>
                </div>
                <p className="mt-5 max-w-xl leading-7 text-slate-500">{j[3]}</p>
              </motion.article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
