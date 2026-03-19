"use client";

import { AnimatePresence, motion } from "framer-motion";

import type { CallNotification } from "@/app/types/monitoring";

interface NotificationPopupProps {
  notification: CallNotification | null;
  onCloseAction: () => void;
}

export function NotificationPopup({
  notification,
  onCloseAction,
}: NotificationPopupProps) {
  return (
    <AnimatePresence>
      {notification ? (
        <motion.div
          key={notification.id}
          initial={{ opacity: 0, backdropFilter: "blur(0px)" }}
          animate={{ opacity: 1, backdropFilter: "blur(12px)" }}
          exit={{ opacity: 0, backdropFilter: "blur(0px)" }}
          transition={{ duration: 0.4 }}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-6"
        >
          <motion.div
            initial={{ scale: 0.85, y: 25, opacity: 0 }}
            animate={{ scale: 1, y: 0, opacity: 1 }}
            exit={{ scale: 0.9, y: 15, opacity: 0 }}
            transition={{
              type: "spring",
              stiffness: 280,
              damping: 24,
              duration: 0.5,
            }}
            className="group relative w-full max-w-[980px] overflow-hidden rounded-2xl border-2 border-[var(--gold)] bg-[var(--panel-elevated)] p-8 text-center shadow-[0_0_60px_rgba(212,175,55,0.2)] before:absolute before:inset-0 before:bg-[radial-gradient(ellipse_at_bottom,rgba(212,175,55,0.1),transparent_65%)] lg:p-12"
          >
            <button
              type="button"
              onClick={onCloseAction}
              className="absolute right-5 top-5 z-20 inline-flex h-10 w-10 items-center justify-center rounded-full border border-[var(--border)] bg-black/40 text-2xl leading-none text-[var(--color-text-secondary)] transition hover:border-[var(--border-accent)] hover:text-white"
              aria-label="Tutup notifikasi"
            >
              &times;
            </button>

            <div className="relative z-10 flex flex-col items-center justify-center">
              <p className="font-sans text-sm font-bold uppercase tracking-[0.25em] text-[var(--gold)] lg:text-base">
                PANGGILAN PELANGGAN
              </p>

              <h2 className="mt-8 font-title text-5xl font-extrabold leading-tight text-white drop-shadow-sm lg:text-7xl">
                {notification.customerName}
              </h2>

              <div className="mt-6 flex items-center justify-center gap-5 font-sans text-xl font-medium text-[var(--color-text-secondary)] lg:text-2xl">
                <span>{notification.vehicleInfo}</span>
                <span className="text-[var(--border-accent)]">&bull;</span>
                <span>{notification.serviceInfo}</span>
              </div>

              <p className="mt-10 font-title text-4xl font-bold text-[var(--gold-soft)] lg:text-5xl">
                Silakan menuju Pit 1
              </p>

              <p className="mt-8 font-sans text-sm font-semibold uppercase tracking-[0.2em] text-[var(--color-text-secondary)] lg:text-base">
                Mekanik: <span className="text-white">{notification.mechanicName}</span>
              </p>
            </div>
          </motion.div>
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
}
