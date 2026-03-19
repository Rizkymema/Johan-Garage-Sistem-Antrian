"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { motion } from "framer-motion";

interface HeaderBarProps {
  workshopName: string;
  runningText: string;
  onOpenAdminAction: () => void;
}

export function HeaderBar({ workshopName, runningText, onOpenAdminAction }: HeaderBarProps) {
  const [clock, setClock] = useState<string>("--.--.--");
  
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const formatClock = () =>
      new Date().toLocaleTimeString("id-ID", {
        hour: "2-digit",
        minute: "2-digit",
        second: "2-digit",
      });

    setClock(formatClock());

    const timer = window.setInterval(() => {
      setClock(formatClock());
    }, 1000);

    const handleScroll = () => {
      setIsScrolled(window.scrollY > 30);
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    
    return () => {
      window.clearInterval(timer);
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  return (
    <motion.header
      onDoubleClick={onOpenAdminAction}
      initial={false}
      animate={{
        paddingTop: isScrolled ? "0.75rem" : "1.25rem",
        paddingBottom: isScrolled ? "0.75rem" : "1.25rem",
        backgroundColor: isScrolled ? "rgba(26, 26, 26, 0.9)" : "rgba(17, 17, 17, 0.7)",
        borderColor: isScrolled ? "rgba(212, 175, 55, 0.25)" : "rgba(255, 255, 255, 0.08)",
      }}
      transition={{ duration: 0.3, ease: "easeInOut" }}
      className="sticky top-0 z-50 flex w-full items-center justify-between border-b px-5 backdrop-blur-md lg:px-8 shadow-sm"
    >
      {/* Left: Workshop Name & Logo */}
      <motion.div 
        animate={{ scale: isScrolled ? 0.9 : 1 }}
        transition={{ duration: 0.3 }}
        className="flex w-1/3 min-w-0 origin-left items-center justify-start gap-3 lg:gap-4"
      >
        <Image
          src="/logo.png"
          alt="Logo Bengkel"
          width={60}
          height={60}
          className="h-10 w-auto shrink-0 object-contain drop-shadow-[0_0_8px_rgba(212,175,55,0.45)] lg:h-12"
          priority
        />
        <h1 className="truncate bg-gradient-to-r from-[var(--gold)] to-[var(--gold-soft)] bg-clip-text font-title text-2xl font-bold tracking-[0.1em] text-transparent lg:text-3xl">
          {workshopName}
        </h1>
      </motion.div>

      {/* Center: Live clock & Running text */}
      <div className="flex w-1/3 flex-col items-center justify-center gap-1 px-2">
        <motion.p 
          animate={{ scale: isScrolled ? 0.85 : 1 }}
          transition={{ duration: 0.3 }}
          className="font-sans text-3xl leading-none font-semibold tabular-nums tracking-widest text-[#F5F5F5] lg:text-4xl"
        >
          {clock}
        </motion.p>
        <motion.p 
          animate={{ opacity: isScrolled ? 0.6 : 1 }}
          className="mt-1 text-center font-sans text-xs font-semibold uppercase tracking-widest text-[var(--gold)]/90 lg:text-[13px]"
        >
          {runningText}
        </motion.p>
      </div>

      {/* Right: Empty Space with Hidden Admin Button */}
      <div className="flex w-1/3 items-center justify-end">
        <button
          type="button"
          onClick={onOpenAdminAction}
          className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-[var(--gold)]/10 text-lg leading-none text-[#F2F2F2]/20 transition hover:border-[var(--gold)]/30 hover:text-[var(--gold)]"
          aria-label="Buka panel admin"
        >
          &#8942;
        </button>
      </div>
    </motion.header>
  );
}
