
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
    SiN8N,
    SiGithub,
    SiWordpress,
    SiMysql,
} from "react-icons/si";

import {
    FaWandMagicSparkles,
} from "react-icons/fa6";

import {
    SiOpenai,
} from "react-icons/si";

const skills = [
    {
        Icon: SiReact,
        name: "React",
        faDesc: "معماری کامپوننتی و ساخت رابط‌های کاربری پویا",
        enDesc: "Component architecture and dynamic user interfaces",
    },
    {
        Icon: SiNextdotjs,
        name: "Next.js",
        faDesc: "App Router، رندرینگ سمت سرور و بهینه‌سازی SEO",
        enDesc: "App Router, server-side rendering and SEO optimization",
    },
    {
        Icon: SiTypescript,
        name: "TypeScript",
        faDesc: "توسعه کدهای قابل اعتماد و مقیاس‌پذیر",
        enDesc: "Building reliable and scalable applications",
    },
    {
        Icon: SiTailwindcss,
        name: "Tailwind CSS",
        faDesc: "طراحی واکنش‌گرا و پیاده‌سازی Design System",
        enDesc: "Responsive design and design system implementation",
    },
    {
        Icon: SiJavascript,
        name: "JavaScript",
        faDesc: "برنامه‌نویسی مدرن با استانداردهای ES6+",
        enDesc: "Modern JavaScript and ES6+ standards",
    },
    {
        Icon: SiReactquery,
        name: "TanStack Query",
        faDesc: "مدیریت، دریافت و کش‌کردن داده‌های سمت سرور",
        enDesc: "Server-state management, fetching and caching",
    },
    {
        Icon: SiGit,
        name: "Git",
        faDesc: "مدیریت نسخه‌ها و کنترل تغییرات پروژه",
        enDesc: "Version control and project change management",
    },
    {
        Icon: SiGithub,
        name: "GitHub",
        faDesc: "میزبانی مخازن، مدیریت پروژه و همکاری تیمی",
        enDesc: "Repository hosting, project management and collaboration",
    },
    {
        Icon: SiFigma,
        name: "Figma",
        faDesc: "تبدیل دقیق طرح‌های UI/UX به کد",
        enDesc: "Accurate UI/UX design-to-code implementation",
    },
    {
        Icon: SiN8N,
        name: "n8n",
        faDesc: "اتوماسیون فرایندها و اتصال سرویس‌ها با Workflow",
        enDesc: "Workflow automation and service integrations",
    },
    {
        Icon: FaWandMagicSparkles,
        name: "Prompt Engineering",
        faDesc: "طراحی پرامپت‌های دقیق برای تعامل مؤثر با هوش مصنوعی",
        enDesc: "Designing effective prompts for AI interactions",
    },
    {
        Icon: SiOpenai,
        name: "Codex",
        faDesc: "استفاده از ابزارهای هوش مصنوعی برای توسعه و بهینه‌سازی کد",
        enDesc: "AI-assisted coding, development and code optimization",
    },
    {
        Icon: SiWordpress,
        name: "WordPress",
        faDesc: "طراحی و توسعه وب‌سایت‌های وردپرسی و فروشگاهی",
        enDesc: "WordPress website and e-commerce development",
    },
    {
        Icon: SiMysql,
        name: "MySQL",
        faDesc: "طراحی پایگاه داده و مدیریت اطلاعات با SQL",
        enDesc: "Database design and data management with SQL",
    },
];

export default function Skills({ theme, lang }) {
    const fa = lang === "fa";
    const dark = theme === "dark";
    const reduceMotion = useReducedMotion();

    return (
        <section
            id="skills"
            dir={fa ? "rtl" : "ltr"}
            className={`relative border-y py-24 transition-colors duration-500 sm:py-28 ${
                dark
                    ? "border-white/10 bg-[#0b0e16]"
                    : "border-slate-200 bg-white"
            }`}
        >
            <div className="noise pointer-events-none absolute inset-0 opacity-[.025]" />

            <div className="relative mx-auto max-w-7xl px-5 lg:px-8">

                {/* Section Label */}
                <p className="font-mono text-xs tracking-[.2em] text-cyan-500">
                    02 / {fa ? "مهارت‌ها و ابزارها" : "TOOLKIT"}
                </p>

                {/* Section Heading */}
                <div className="mt-4 grid gap-6 lg:grid-cols-2 lg:items-end">

                    <h2
                        className={`${
                            fa
                                ? "text-4xl leading-[1.25] sm:text-5xl"
                                : "text-5xl leading-[.95] sm:text-7xl"
                        } font-black tracking-[-.045em]`}
                    >
                        {fa ? "ابزارهای درست برای" : "The right tools."}

                        <br />

                        <span className={dark ? "text-slate-600" : "text-slate-400"}>
              {fa ? "ساخت یک محصول حرفه‌ای." : "No unnecessary noise."}
            </span>
                    </h2>

                    <p className="max-w-md leading-8 text-slate-500">
                        {fa
                            ? "مجموعه‌ای از تکنولوژی‌ها و ابزارهای مدرن برای توسعه وب، اتوماسیون، هوش مصنوعی و ساخت محصولاتی سریع، کاربردی و مقیاس‌پذیر."
                            : "A collection of modern technologies and tools for web development, automation, AI and building fast, scalable products."}
                    </p>
                </div>

                {/* Skills Grid */}
                <div
                    className={`mt-14 grid gap-px overflow-hidden rounded-3xl border sm:grid-cols-2 lg:grid-cols-4 ${
                        dark
                            ? "border-white/10 bg-white/10"
                            : "border-slate-200 bg-slate-200 shadow-xl shadow-slate-200/50"
                    }`}
                >
                    {skills.map(({ Icon, name, faDesc, enDesc }, i) => (
                        <motion.article
                            key={name}
                            initial={
                                reduceMotion ? false : { opacity: 0, y: 14 }
                            }
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true, amount: 0.2 }}
                            transition={{
                                duration: 0.35,
                                delay: Math.min(i * 0.035, 0.2),
                            }}
                            className={`group relative min-h-[190px] p-7 transition-colors duration-300 hover:bg-cyan-300 ${
                                dark ? "bg-[#0b0e16]" : "bg-white"
                            }`}
                        >
                            {/* Number */}
                            <span className="absolute end-5 top-4 font-mono text-[10px] text-slate-500">
                {String(i + 1).padStart(2, "0")}
              </span>

                            {/* Icon */}
                            <Icon
                                aria-hidden="true"
                                className="text-4xl text-cyan-500 transition-all duration-300 group-hover:scale-110 group-hover:text-slate-950"
                            />

                            {/* Skill Name */}
                            <h3 className="mt-9 text-xl font-bold transition-colors group-hover:text-slate-950">
                                {name}
                            </h3>

                            {/* Description */}
                            <p className="mt-2 text-xs leading-6 text-slate-500 transition-colors group-hover:text-slate-700">
                                {fa ? faDesc : enDesc}
                            </p>
                        </motion.article>
                    ))}
                </div>

            </div>
        </section>
    );
}
