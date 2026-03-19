"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";

export function SplashScreen() {
  const [isVisible, setIsVisible] = useState(true);

  useEffect(() => {
    // Hide splash screen after 2.8 seconds
    const timer = setTimeout(() => {
      setIsVisible(false);
    }, 2800);
    return () => clearTimeout(timer);
  }, []);

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.div
          key="splash-screen"
          initial={{ opacity: 1 }}
          exit={{ 
            opacity: 0, 
            scale: 1.05,
            filter: "blur(5px)" 
          }}
          transition={{ duration: 0.8, ease: "easeInOut" }}
          className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-[var(--background)] backdrop-blur-md"
        >
          <div className="relative flex flex-col items-center">
            {/* Glowing background behind logo */}
            <motion.div 
              initial={{ opacity: 0, scale: 0.5 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 1.5, ease: "easeOut" }}
              className="absolute top-1/2 left-1/2 h-[300px] w-[300px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[var(--gold)] opacity-10 blur-[80px]"
            />

            {/* Logo Animation */}
            <motion.div
              initial={{ opacity: 0, y: 30, scale: 0.8 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
              className="relative z-10"
            >
              <Image
                src="/logo.png"
                alt="Logo Johan Garage"
                width={160}
                height={160}
                className="object-contain drop-shadow-[0_0_25px_rgba(212,175,55,0.4)]"
                priority
              />
            </motion.div>
            
            {/* Text Animation */}
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.3, ease: "easeOut" }}
              className="relative z-10 mt-8 flex flex-col items-center gap-3"
            >
              <h1 className="bg-gradient-to-br from-[#FFD700] via-[#D4AF37] to-[#B5952F] bg-clip-text font-title text-4xl font-extrabold tracking-[0.2em] text-transparent drop-shadow-sm md:text-5xl">
                JOHAN GARAGE
              </h1>
              
              {/* Expanding line animation */}
              <motion.div 
                initial={{ scaleX: 0, opacity: 0 }}
                animate={{ scaleX: 1, opacity: 1 }}
                transition={{ duration: 0.9, delay: 0.6, ease: "easeInOut" }}
                className="h-[2px] w-[180px] origin-center bg-gradient-to-r from-transparent via-[var(--gold)] to-transparent"
              />

              {/* Tagline / Subtitle */}
              <motion.p
                initial={{ opacity: 0 }}
                animate={{ opacity: 0.8 }}
                transition={{ duration: 0.8, delay: 1 }}
                className="mt-2 font-sans text-xs font-semibold uppercase tracking-[0.3em] text-[#F5F5F5]"
              >
                Sistem Antrian Cerdas
              </motion.p>
            </motion.div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}