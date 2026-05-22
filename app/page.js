"use client";

import { useEffect, useState } from "react";
import Pill from "../components/Pill";
import { Receipt, FileText, ListChecks, Gavel, Sun, Moon } from "lucide-react";

export default function Home() {
  const [dark, setDark] = useState(false);

  useEffect(() => {
    const savedTheme = localStorage.getItem("theme") === "dark";
    setDark(savedTheme);
    document.documentElement.classList.toggle("dark", savedTheme);
  }, []);

  const toggleTheme = () => {
    const newTheme = !dark;
    setDark(newTheme);

    if (newTheme) {
      document.documentElement.classList.add("dark");
      localStorage.setItem("theme", "dark");
    } else {
      document.documentElement.classList.remove("dark");
      localStorage.setItem("theme", "light");
    }
  };

  return (
    <main className="relative min-h-screen bg-[#f3f5fa] dark:bg-[#0f0f1a] transition-colors duration-300 overflow-hidden flex items-center justify-center">
      
      {/* 🌙 TOGGLE */}
      <button
        onClick={toggleTheme}
        className="fixed top-6 right-6 z-50 bg-white dark:bg-[#1e1e2f] p-3 rounded-full shadow-md transition hover:scale-110"
      >
        {dark ? <Sun size={18} /> : <Moon size={18} />}
      </button>

      {/* BACKGROUND */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute w-[220px] h-[75px] bg-[#e3e7f2] dark:bg-[#1a1a2b] rounded-full top-[45%] -left-24 rotate-[8deg]"></div>
        <div className="absolute w-[240px] h-[75px] bg-[#e3e7f2] dark:bg-[#1a1a2b] rounded-full bottom-24 -left-16 rotate-[8deg]"></div>
        <div className="absolute w-[360px] h-[75px] bg-[#e3e7f2] dark:bg-[#1a1a2b] rounded-full bottom-[10%] left-[5%] rotate-[8deg]"></div>

        <div className="absolute w-[300px] h-[75px] bg-[#e3e7f2] dark:bg-[#1a1a2b] rounded-full top-[15%] -right-16 rotate-[8deg]"></div>
        <div className="absolute w-[360px] h-[75px] bg-[#e3e7f2] dark:bg-[#1a1a2b] rounded-full top-[30%] -right-12 rotate-[8deg]"></div>
        <div className="absolute w-[240px] h-[75px] bg-[#e3e7f2] dark:bg-[#1a1a2b] rounded-full top-[45%] -right-16 rotate-[8deg]"></div>
      </div>

      <div className="max-w-7xl mx-auto px-8 grid lg:grid-cols-[1.1fr_1fr] items-center relative z-10 gap-8">

        {/* LEFT (Fade In) */}
        <div className="max-w-[620px] animate-fadeIn">
          <h1 className="text-[64px] leading-[1.08] tracking-tight font-medium text-[#747896] dark:text-[#c9cbe3]">
            A single platform to
            <br />
            <span className="font-semibold text-[#484c70] dark:text-white">manage</span> every part of
            <br />
            your <span className="font-semibold text-[#484c70] dark:text-white">legal work</span>
          </h1>

          <p className="mt-8 text-[18px] text-[#344bfd] dark:text-[#9aa3ff] leading-[1.45] max-w-[460px]">
            Track matters, coordinate schedules, manage clients, centralize
            documents, and handle communication - all in one system.
          </p>
        </div>

        {/* RIGHT */}
        <div className="relative h-[500px] w-full min-w-[550px]">

          {/* BILLING */}
          <Pill
            text="Billing"
            icon={<Receipt size={20} strokeWidth={1.5} />}
            className="absolute top-[5%] right-[10%] w-[270px] py-[22px] rounded-[36px] bg-[#2244ff] dark:bg-[#3b5bfd] text-white rotate-[11deg] text-xl shadow-[0_10px_30px_rgba(0,0,0,0.08)] animate-float"
            style={{ animationDelay: "0s" }}
          />

          {/* MATTERS */}
          <Pill
            text="Matters"
            icon={<Gavel size={20} strokeWidth={1.5} />}
            className="absolute top-[32%] left-[0%] w-[230px] py-[22px] rounded-[36px] bg-[#de772d] dark:bg-[#ff8a3d] text-white -rotate-[13deg] text-xl shadow-[0_10px_30px_rgba(0,0,0,0.08)] animate-float"
            style={{ animationDelay: "0.5s" }}
          />

          {/* CHAT */}
          <div
            className="absolute top-[42%] right-[16%] w-[260px] bg-[#a2a9ec] dark:bg-[#2a2f5a] py-[14px] px-[18px] rounded-[30px] flex items-center gap-[10px] -rotate-[11deg] shadow-[0_8px_25px_rgba(0,0,0,0.08)] backdrop-blur-sm animate-float"
            style={{ animationDelay: "0.8s" }}
          >
            <div className="w-[36px] h-[36px] rounded-full bg-[#3c2a30] flex-shrink-0 border-l-[3px] border-[#de772d]"></div>
            <div className="flex flex-col text-[10px] leading-[1.25]">
              <span className="font-bold text-[#232049] dark:text-white text-[11px]">
                John Doe - Portal
              </span>
              <span className="text-[#595d90] dark:text-[#b0b4ff] mt-[1px]">
                Hey! Could you please review a document for me?
              </span>
              <span className="text-[#7d82be] font-medium mt-[2px] underline">
                MAT-2233
              </span>
              <span className="text-[#7d82be] text-[9px] mt-[1px]">
                - 2 h ago
              </span>
            </div>
          </div>

          {/* TASKS */}
          <Pill
            text="Tasks"
            icon={<ListChecks size={20} strokeWidth={1.5} />}
            className="absolute bottom-[13%] left-[23%] w-[260px] py-[22px] rounded-[36px] bg-[#262135] dark:bg-[#1a1a2b] text-[#de772d] rotate-[6deg] text-xl shadow-[0_10px_30px_rgba(0,0,0,0.08)] animate-float"
            style={{ animationDelay: "1s" }}
          />

          {/* DOCUMENTS */}
          <Pill
            text="Documents"
            icon={<FileText size={20} strokeWidth={1.5} />}
            className="absolute bottom-[4%] right-[-5%] w-[290px] py-[22px] rounded-[36px] bg-[#262135] dark:bg-[#1a1a2b] text-[#de772d] rotate-[10deg] text-xl shadow-[0_10px_30px_rgba(0,0,0,0.08)] animate-float"
            style={{ animationDelay: "1.5s" }}
          />

        </div>
      </div>
    </main>
  );
}