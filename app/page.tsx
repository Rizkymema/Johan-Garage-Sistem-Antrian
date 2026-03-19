"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { motion, useScroll, useTransform } from "framer-motion";

import { AdminPanel } from "@/app/components/AdminPanel";
import { HeaderBar } from "@/app/components/HeaderBar";
import { MechanicCard } from "@/app/components/MechanicCard";
import { NotificationPopup } from "@/app/components/NotificationPopup";
import { SplashScreen } from "@/app/components/SplashScreen";
import { useMonitoringStore } from "@/app/store/useMonitoringStore";
import {
  playChimeAndSpeak,
  stopActiveAnnouncement,
} from "@/app/utils/announcementAudio";

export default function Home() {
  const {
    workstations,
    activeNotification,
    highlightedWorkstationId,
    runningText,
    soundEnabled,
    assignCustomer,
    callCustomer,
    finishService,
    clearNotification,
    setSoundEnabled,
    setRunningText,
    randomizeData,
  } = useMonitoringStore();

  const [isAdminOpen, setIsAdminOpen] = useState<boolean>(false);
  const lastNotificationIdRef = useRef<string | null>(null);

  // Initialize random dummy data strictly on the client (prevents SSR hydration mismatch)
  useEffect(() => {
    randomizeData();
  }, [randomizeData]);

  const handleDismissNotification = useCallback(() => {
    stopActiveAnnouncement();
    clearNotification();
  }, [clearNotification]);

  const { scrollY } = useScroll();
  const parallaxY = useTransform(scrollY, [0, 1000], ["0%", "50%"]);

  useEffect(() => {
    if (!activeNotification) {
      return;
    }

    if (
      soundEnabled &&
      lastNotificationIdRef.current !== activeNotification.id
    ) {
      // Audio+TTS taking care of clearing internally
      playChimeAndSpeak(
        activeNotification.message,
        handleDismissNotification
      );
    } else if (!soundEnabled) {
      // Audio disabled fallback timer
      const timer = window.setTimeout(() => {
        handleDismissNotification();
      }, 6000);
      return () => window.clearTimeout(timer);
    }

    lastNotificationIdRef.current = activeNotification.id;

  }, [activeNotification, handleDismissNotification, soundEnabled]);

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.ctrlKey && event.shiftKey && event.key.toLowerCase() === "a") {
        event.preventDefault();
        setIsAdminOpen((previous) => !previous);
      }
    };

    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  return (
    <div className="relative min-h-screen pb-12 text-[#F5F5F5] selection:bg-[var(--gold)] selection:text-black">
      <SplashScreen />

      {/* Parallax Background */}
      <motion.div
        style={{ y: parallaxY }}
        className="pointer-events-none fixed -top-[25vh] -left-[10vw] h-[150vh] w-[120vw] bg-[radial-gradient(circle_at_16%_10%,rgba(212,175,55,0.08),transparent_40%),radial-gradient(circle_at_86%_80%,rgba(212,175,55,0.05),transparent_40%)]"
      />

      <HeaderBar
        workshopName="JOHAN GARAGE"
        runningText={runningText}
        onOpenAdminAction={() => setIsAdminOpen(true)}
      />

      <main className="relative mx-auto mt-8 flex w-full max-w-[1760px] flex-col gap-6 px-4 lg:px-8">
        <motion.section
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, delay: 0.05 }}
          className="grid grid-cols-1 gap-6 md:grid-cols-2 2xl:grid-cols-3 lg:gap-8 xl:gap-10"
        >
          {workstations.map((workstation) => (
            <MechanicCard
              key={workstation.id}
              workstation={workstation}
              highlighted={highlightedWorkstationId === workstation.id}
              showQuickControls
              onCallCustomerAction={callCustomer}
              onFinishServiceAction={finishService}
            />
          ))}
        </motion.section>
      </main>

      <AdminPanel
        open={isAdminOpen}
        onCloseAction={() => setIsAdminOpen(false)}
        workstations={workstations}
        runningText={runningText}
        soundEnabled={soundEnabled}
        onSetRunningTextAction={setRunningText}
        onSetSoundEnabledAction={setSoundEnabled}
        onAssignCustomerAction={assignCustomer}
        onCallCustomerAction={callCustomer}
      />

      <NotificationPopup
        notification={activeNotification}
        onCloseAction={handleDismissNotification}
      />
    </div>
  );
}
