"use client";

import { useEffect } from "react";
import { motion } from "framer-motion";

import type { ServiceStatus, Workstation } from "@/app/types/monitoring";
import { STATUS_META } from "@/app/types/monitoring";

interface MechanicCardProps {
  workstation: Workstation;
  highlighted: boolean;
  showQuickControls?: boolean;
  onCallCustomerAction?: (workstationId: string) => void;
  onFinishServiceAction: (workstationId: string) => void;
}

const CARD_VARIANTS: Record<ServiceStatus, string> = {
  available: "bg-[var(--panel)] border-[var(--border)]",
  waiting: "bg-[var(--panel-elevated)] border-[var(--border-accent)] shadow-sm",
  in_progress: "bg-[var(--panel-elevated)] border-blue-500/30 status-glow-blue",
  checking: "bg-[var(--panel-elevated)] border-purple-500/30 status-pulse-purple",
  done: "bg-[var(--panel-elevated)] border-emerald-500/30 shadow-sm",
};

export function MechanicCard({
  workstation,
  highlighted,
  showQuickControls = false,
  onCallCustomerAction,
  onFinishServiceAction,
}: MechanicCardProps) {
  const meta = STATUS_META[workstation.status];
  const variantClass = CARD_VARIANTS[workstation.status];
  const cameraLabel = workstation.mechanic.workstationLabel.replace("Bay", "Kamera");

  // Automatic reset logic for green "Done" state
  useEffect(() => {
    if (workstation.status === "done") {
      const timer = window.setTimeout(() => {
        onFinishServiceAction(workstation.id);
      }, 7000);
      return () => window.clearTimeout(timer);
    }
  }, [workstation.status, workstation.id, onFinishServiceAction]);

  return (
    <motion.article
      layout
      whileHover={{ scale: 1.01 }}
      initial={{ opacity: 0, scale: 0.96 }}
      animate={{
        opacity: 1,
        scale: 1,
        boxShadow: highlighted
          ? "0 0 0 2px rgba(212, 175, 55, 0.25), 0 0 35px rgba(212, 175, 55, 0.2)"
          : undefined,
      }}
      transition={{ duration: 0.35, ease: "easeOut" }}
      className={`relative flex min-h-[580px] flex-col overflow-hidden rounded-xl border p-5 transition-all duration-300 ${variantClass} ${
        highlighted ? "!border-[var(--gold)] shadow-[0_0_20px_rgba(212,175,55,0.15)] z-10" : "shadow-md"
      }`}
    >
      <div className="mb-4 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <span className="inline-flex items-center rounded-md border border-[var(--border-accent)] bg-black/40 px-3 py-1 font-sans text-xs font-semibold uppercase text-[var(--gold)]">
            {cameraLabel}
          </span>
          <span className="inline-flex items-center rounded-md border border-[var(--border)] bg-black/20 px-3 py-1 font-sans text-xs uppercase text-white/70">
            PIT 1
          </span>
        </div>
        <div className="inline-flex items-center gap-2 text-sm font-medium text-white/90">
          <span className={`h-2.5 w-2.5 rounded-full ${meta.dotClass}`} />
          <span>{workstation.mechanic.name}</span>
        </div>
      </div>

      <div className="relative mb-5 flex h-[260px] w-full items-center justify-center overflow-hidden rounded-lg border border-[var(--border)] bg-[#111] group">
        <div
          className="absolute inset-0 bg-cover bg-center opacity-60 transition-transform duration-500 group-hover:scale-105"
          style={{
            backgroundImage:
              'url("https://images.unsplash.com/photo-1517524008697-84bbe3c3fd98?ixlib=rb-4.0.3&auto=format&fit=crop&w=1600&q=80")',
          }}
          aria-hidden="true"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-black/50 via-transparent to-black/70" />

        <span className="absolute left-3 top-3 rounded bg-black/70 px-2.5 py-1 font-sans text-xs font-bold uppercase text-[var(--gold)]">
          SIARAN LANGSUNG
        </span>
        <span className="absolute right-3 top-3 rounded bg-black/70 px-2.5 py-1 font-sans text-xs text-white/80">
          {workstation.mechanic.workstationLabel}
        </span>
      </div>

      <div className="grid grid-cols-2 gap-4">
        <div className="rounded-lg border border-[var(--border)] bg-[var(--panel)] p-3.5">
          <p className="font-sans text-xs font-medium uppercase tracking-wider text-[var(--color-text-secondary)]">Pelanggan</p>
          <p className="mt-1.5 truncate font-sans text-base font-semibold text-white">
            {workstation.ticket?.customerName || "-"}
          </p>
        </div>
        <div className="rounded-lg border border-[var(--border)] bg-[var(--panel)] p-3.5">
          <p className="font-sans text-xs font-medium uppercase tracking-wider text-[var(--color-text-secondary)]">Motor</p>
          <p className="mt-1.5 truncate font-sans text-base font-semibold text-white">
            {workstation.ticket?.vehicleInfo || "-"}
          </p>
        </div>
        <div className="rounded-lg border border-[var(--border)] bg-[var(--panel)] p-3.5">
          <p className="font-sans text-xs font-medium uppercase tracking-wider text-[var(--color-text-secondary)]">Servis</p>
          <p className="mt-1.5 truncate font-sans text-base font-semibold text-white">
            {workstation.ticket?.complaint || "-"}
          </p>
        </div>
        <div className="rounded-lg border border-[var(--border)] bg-[var(--panel)] p-3.5">
          <p className="font-sans text-xs font-medium uppercase tracking-wider text-[var(--color-text-secondary)]">Mekanik</p>
          <p className="mt-1.5 truncate font-sans text-base font-semibold text-[var(--gold)]">
            {workstation.mechanic.name}
          </p>
        </div>
      </div>

      <div className="mt-auto flex items-center justify-center pt-6">
        {showQuickControls ? (
          <button
            type="button"
            onClick={() => onCallCustomerAction?.(workstation.id)}
            className="inline-flex min-h-11 min-w-[200px] items-center justify-center rounded-lg bg-[var(--gold)] px-6 py-2.5 font-sans text-sm font-bold text-black transition-all hover:bg-[var(--gold-soft)] active:scale-95 shadow-sm"
          >
            Panggil Pelanggan
          </button>
        ) : null}
      </div>
    </motion.article>
  );
}
