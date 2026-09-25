"use client";
import { useEffect, useState } from "react";
import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import Skills from "./skills/page";
import Projects from "./projects/page";
import About from "./about/page";
import ContactPage from "./contact/page";
export default function Home() {
  const [theme, setTheme] = useState("dark");
  const [lang, setLang] = useState("en");
  useEffect(() => {
    setTheme(localStorage.getItem("theme") || "dark");
    setLang(localStorage.getItem("lang") || "en");
  }, []);
  const toggleTheme = () =>
    setTheme((v) => {
      const n = v === "dark" ? "light" : "dark";
      localStorage.setItem("theme", n);
      return n;
    });
  const toggleLang = () =>
    setLang((v) => {
      const n = v === "en" ? "fa" : "en";
      localStorage.setItem("lang", n);
      return n;
    });
  const p = { theme, lang };
  return (
    <main
      dir={lang === "fa" ? "rtl" : "ltr"}
      className={`min-h-screen overflow-hidden transition-colors duration-500 selection:bg-cyan-300 selection:text-slate-950 ${theme === "dark" ? "bg-[#07090f] text-white" : "bg-[#f4f7fb] text-slate-950"}`}
    >
      <Navbar {...p} toggleTheme={toggleTheme} toggleLang={toggleLang} />
      <Hero {...p} />
      <Projects {...p} />
      <Skills {...p} />
      <About {...p} />
      <ContactPage {...p} />
    </main>
  );
}
