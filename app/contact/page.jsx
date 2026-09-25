"use client";
import { motion } from "framer-motion";
import { FiArrowUpRight, FiGithub, FiLinkedin, FiMapPin } from "react-icons/fi";
export default function Contact({ lang }) {
  const fa = lang === "fa";
  return (
    <footer
      id="contact"
      className="relative overflow-hidden border-t border-cyan-200 bg-cyan-300 text-slate-950"
    >
      <motion.div
        animate={{ rotate: 360 }}
        transition={{ duration: 28, repeat: Infinity, ease: "linear" }}
        className="absolute -right-32 -top-32 size-96 rounded-[35%] border-[60px] border-slate-950/5"
      />
      <div className="relative mx-auto max-w-7xl px-5 py-24 lg:px-8">
        <p className="font-mono text-xs font-bold tracking-[.25em]">
          04 / {fa ? "شروع همکاری" : "LET'S COLLABORATE"}
        </p>
        <h2 className="mt-6 max-w-5xl text-5xl font-black leading-[.92] tracking-[-.06em] sm:text-7xl lg:text-8xl">
          {fa ? "ایده‌ای داری؟" : "Have an idea?"}
          <br />
          {fa ? "با هم واقعی‌ش کنیم." : "Let's make it real."}
        </h2>
        <a
          href="mailto:masomehrezaei83.r@gmail.com"
          className="group mt-12 inline-flex items-center gap-4 border-b-2 border-slate-950 pb-3 text-sm font-bold sm:text-2xl"
        >
          masomehrezaei83.r@gmail.com{" "}
          <FiArrowUpRight className="transition group-hover:translate-x-2 group-hover:-translate-y-2" />
        </a>
        <div className="mt-24 flex flex-col justify-between gap-6 border-t border-slate-950/25 pt-6 text-xs font-bold sm:flex-row">
          <span className="flex items-center gap-2">
            <FiMapPin /> {fa ? "تهران، ایران" : "Tehran, Iran"}
          </span>
          <span>© 2026 MASOUMEH REZAEI</span>
          <div className="flex gap-5">
            <a
              className="flex items-center gap-1"
              href="https://github.com/masoumeh-rezaei"
            >
              <FiGithub /> GitHub
            </a>
            <a
              className="flex items-center gap-1"
              href="https://www.linkedin.com/in/masomeh-rezaei-b597b5285"
            >
              <FiLinkedin /> LinkedIn
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
