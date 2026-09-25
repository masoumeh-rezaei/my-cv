"use client";
import Image from "next/image";
import { motion } from "framer-motion";
import { FiArrowUpRight, FiGithub } from "react-icons/fi";
import ocr from "../../public/Images/Screenshot 2025-07-30 131108.png";
import shop from "../../public/Images/mashop.png";
import portfolio from "../../public/Images/project.portfilo.png";
import restaurant from "../../public/Images/projectResturant2.png";
import todo from "../../public/Images/project.todo.png";
import expense from "../../public/Images/project.expensse.png";
import car from "../../public/Images/project-.png";
import dashboard from "../../public/Images/project-admin-panel.png";
const data = [
  [
    "OCR Platform",
    "AI Product",
    ocr,
    ["Next.js", "TanStack Query", "Zod", "Tailwind"],
    "https://ocr-project-delta.vercel.app/",
    "https://github.com/masoumeh-rezaei/OCR",
  ],
  [
    "MASHOP",
    "E-commerce",
    shop,
    ["Next.js", "TypeScript", "Zustand", "Tailwind"],
    "https://e-commerce-store-mashop.vercel.app/",
    "https://github.com/masoumeh-rezaei/e-commerce-store",
  ],
    [
        "Dashboard-Shadcn",
        "Dashboard",
        dashboard,
        ["Next", "Tailwind", "Responsive UI","shadCN"],
        "https://dashboard-shadcn-ui-5mlx.vercel.app/",
        "https://github.com/masoumeh-rezaei/Dashboard-shadcn-ui",
    ],
  [
    "Portfolio",
    "Personal Brand",
    portfolio,
    ["React", "Tailwind", "Responsive UI"],
    "https://portfolioweb-efdq-masoumeh.vercel.app/",
    "https://github.com/masoumeh-rezaei/portfolioweb",
  ],
  [
    "Restaurant",
    "Product Website",
    restaurant,
    ["React", "Tailwind", "UX"],
    "https://resturant-project-masoumeh.vercel.app/",
    "https://github.com/masoumeh-rezaei/resturant-project",
  ],
  [
    "Todo List",
    "Productivity",
    todo,
    ["React", "State Management", "Tailwind"],
    "https://to-do-list-masoumeh--psi.vercel.app/",
    "https://github.com/masoumeh-rezaei/To-Do-List",
  ],
  [
    "Expense Calculator",
    "Finance Tool",
    expense,
    ["React", "JavaScript", "Tailwind"],
    "https://expense-calculator-masoumeh.vercel.app/",
    "https://github.com/masoumeh-rezaei/Expense-cal",
  ],
  [
    "Car Gallery",
    "Gallery Experience",
    car,
    ["React", "Responsive UI", "Tailwind"],
    "https://car-gallery-masoumehweb.vercel.app/",
    "https://github.com/masoumeh-rezaei/car-gallery",
  ],
];
export default function Projects({ theme, lang }) {
  const fa = lang === "fa",
    dark = theme === "dark";
  return (
    <section id="projects" className="relative py-28">
      <div className="mx-auto max-w-7xl px-5 lg:px-8">
        <div className="mb-16 flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div>
            <p className="font-mono text-xs tracking-[.25em] text-cyan-400">
              01 / {fa ? "پروژه‌های منتخب" : "SELECTED WORK"}
            </p>
            <h2 className="mt-4 text-5xl font-black tracking-[-.05em] sm:text-7xl">
              {fa ? "محصولاتی برای استفاده واقعی." : "Built to perform."}
              <br />
              <span className="text-slate-500">
                {fa ? "طراحی‌هایی برای ماندن در ذهن." : "Designed to connect."}
              </span>
            </h2>
          </div>
          <p className="max-w-sm leading-7 text-slate-500">
            {fa
              ? "مجموعه‌ای از پروژه‌ها که تفکر محصول، جزئیات بصری و مهندسی فرانت‌اند قابل اعتماد را کنار هم قرار می‌دهند."
              : "Projects where product thinking, visual detail and reliable frontend engineering work together."}
          </p>
        </div>
        <div className="grid gap-x-7 gap-y-14 lg:grid-cols-2">
          {data.map((p, i) => (
            <motion.article
              key={p[0]}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.12 }}
              transition={{ duration: 0.55, delay: (i % 2) * 0.1 }}
              className="group"
            >
              <a
                href={p[4]}
                target="_blank"
                className={`relative block overflow-hidden rounded-3xl border p-2 ${dark ? "border-white/10 bg-[#101520]" : "border-slate-200 bg-white shadow-xl shadow-slate-200/50"}`}
              >
                <div className="absolute inset-0 z-10 bg-gradient-to-t from-black/70 via-transparent to-transparent opacity-50 transition group-hover:opacity-20" />
                <Image
                  src={p[2]}
                  alt={p[0]}
                  className="aspect-[16/10] w-full rounded-[1.2rem] object-cover object-top transition duration-700 group-hover:scale-[1.04]"
                />
                <span className="absolute right-6 top-6 z-20 grid size-12 translate-y-3 place-items-center rounded-full bg-cyan-300 text-slate-950 opacity-0 transition duration-300 group-hover:translate-y-0 group-hover:opacity-100">
                  <FiArrowUpRight />
                </span>
              </a>
              <div className="py-5">
                <div className="flex justify-between font-mono text-xs text-slate-500">
                  <span>{p[1]}</span>
                  <span>{String(i + 1).padStart(2, "0")}</span>
                </div>
                <h3 className="mt-3 text-3xl font-black">{p[0]}</h3>
                <div className="mt-4 flex flex-wrap gap-2">
                  {p[3].map((x) => (
                    <span
                      key={x}
                      className={`rounded-full border px-3 py-1.5 text-[11px] ${dark ? "border-white/10 bg-white/[.03] text-slate-300" : "border-slate-200 bg-white text-slate-600"}`}
                    >
                      {x}
                    </span>
                  ))}
                </div>
                <div className="mt-5 flex gap-5 text-sm font-bold">
                  <a
                    className="flex items-center gap-2 text-cyan-500"
                    href={p[4]}
                    target="_blank"
                  >
                    {fa ? "نمایش پروژه" : "Live demo"} <FiArrowUpRight />
                  </a>
                  <a
                    className="flex items-center gap-2 text-slate-500 hover:text-cyan-400"
                    href={p[5]}
                    target="_blank"
                  >
                    <FiGithub /> {fa ? "کد پروژه" : "Code"}
                  </a>
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
