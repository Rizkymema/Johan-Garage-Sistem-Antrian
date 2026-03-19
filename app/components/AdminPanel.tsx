"use client";

import { useEffect, useMemo, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";

import type { Workstation } from "@/app/types/monitoring";

interface FormState {
  customerName: string;
  vehicleInfo: string;
  complaint: string;
  workstationId: string;
}

interface AdminPanelProps {
  open: boolean;
  onCloseAction: () => void;
  workstations: Workstation[];
  runningText: string;
  soundEnabled: boolean;
  onSetRunningTextAction: (text: string) => void;
  onSetSoundEnabledAction: (enabled: boolean) => void;
  onAssignCustomerAction: (input: FormState) => boolean;
  onCallCustomerAction: (workstationId: string) => void;
}

const INITIAL_FORM: FormState = {
  customerName: "",
  vehicleInfo: "",
  complaint: "",
  workstationId: "",
};

export function AdminPanel({
  open,
  onCloseAction,
  workstations,
  runningText,
  soundEnabled,
  onSetRunningTextAction,
  onSetSoundEnabledAction,
  onAssignCustomerAction,
  onCallCustomerAction,
}: AdminPanelProps) {
  const [form, setForm] = useState<FormState>(INITIAL_FORM);
  const [draftRunningText, setDraftRunningText] = useState<string>(runningText);
  const [feedback, setFeedback] = useState<string>("");

  useEffect(() => {
    if (open) {
      setDraftRunningText(runningText);
      setFeedback("");
    }
  }, [open, runningText]);

  const availableWorkstations = useMemo(
    () => workstations.filter((item) => item.ticket === null),
    [workstations],
  );
  const waitingWorkstations = useMemo(
    () => workstations.filter((item) => item.ticket !== null),
    [workstations],
  );

  const onChangeInput =
    (key: keyof FormState) =>
    (event: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
      setForm((previous) => ({
        ...previous,
        [key]: event.target.value,
      }));
    };

  const onSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    const workstationId = form.workstationId || availableWorkstations[0]?.id;
    if (!workstationId) {
      setFeedback("Semua mekanik sedang penuh. Tunggu hingga ada slot tersedia.");
      return;
    }

    if (!form.customerName.trim() || !form.vehicleInfo.trim() || !form.complaint.trim()) {
      setFeedback("Lengkapi data pelanggan sebelum submit.");
      return;
    }

    const success = onAssignCustomerAction({
      ...form,
      workstationId,
    });

    if (!success) {
      setFeedback("Pos kerja tidak tersedia. Pilih pos kerja lain.");
      return;
    }

    setForm(INITIAL_FORM);
    setFeedback("Pelanggan berhasil ditambahkan.");
  };

  const saveTicker = () => {
    onSetRunningTextAction(draftRunningText.trim() || runningText);
    setFeedback("Teks berjalan diperbarui.");
  };

  return (
    <AnimatePresence>
      {open ? (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-[70] flex items-center justify-center bg-black/80 p-4"
        >
          <motion.div
            initial={{ y: 18, opacity: 0, scale: 0.98 }}
            animate={{ y: 0, opacity: 1, scale: 1 }}
            exit={{ y: 12, opacity: 0, scale: 0.98 }}
            transition={{ duration: 0.22 }}
            className="max-h-[90vh] w-full max-w-6xl overflow-auto rounded-2xl border border-[var(--border)] bg-[var(--panel-elevated)] p-5 shadow-2xl lg:p-7"
          >
            <div className="mb-5 flex items-center justify-between border-b border-[var(--border)] pb-4">
              <h2 className="font-title text-2xl font-bold text-[var(--gold)]">Panel Kontrol Admin</h2>
              <button
                type="button"
                onClick={onCloseAction}
                className="rounded-lg border border-[var(--border)] bg-[var(--panel)] px-4 py-2 text-sm font-semibold uppercase tracking-wider text-white transition hover:border-[var(--border-accent)] hover:text-[var(--gold)]"
              >
                Tutup
              </button>
            </div>

            <div className="grid gap-6 lg:grid-cols-2">
              <section className="rounded-xl border border-[var(--border)] bg-[var(--panel)] p-5">
                <h3 className="mb-4 text-sm font-bold uppercase tracking-wider text-[var(--gold)]">Input Pelanggan</h3>
                <form onSubmit={onSubmit} className="grid gap-4">
                  <input value={form.customerName} onChange={onChangeInput("customerName")} placeholder="Nama pelanggan" className="lcd-input" />
                  <input value={form.vehicleInfo} onChange={onChangeInput("vehicleInfo")} placeholder="Tipe kendaraan / plat nomor" className="lcd-input" />
                  <textarea value={form.complaint} onChange={onChangeInput("complaint")} placeholder="Keluhan / jenis servis" rows={2} className="lcd-input resize-none" />
                  <select value={form.workstationId} onChange={onChangeInput("workstationId")} className="lcd-input">
                    <option value="">Pilih mekanik otomatis</option>
                    {availableWorkstations.map((item) => (
                      <option key={item.id} value={item.id}>
                        {item.mechanic.name} - {item.mechanic.workstationLabel}
                      </option>
                    ))}
                  </select>
                  <button
                    type="submit"
                    className="mt-2 rounded-xl bg-[var(--gold)] px-4 py-3 text-sm font-bold uppercase tracking-wider text-black transition hover:bg-[var(--gold-soft)]"
                  >
                    Tambah Pelanggan
                  </button>
                </form>
              </section>

              <section className="rounded-xl border border-[var(--border)] bg-[var(--panel)] p-5">
                <h3 className="mb-4 text-sm font-bold uppercase tracking-wider text-[var(--gold)]">Pengaturan</h3>
                <div className="grid gap-4">
                  <textarea
                    value={draftRunningText}
                    onChange={(event) => setDraftRunningText(event.target.value)}
                    rows={3}
                    className="lcd-input resize-none"
                    placeholder="Teks berjalan"
                  />
                  <button
                    type="button"
                    onClick={saveTicker}
                    className="rounded-xl border border-[var(--border)] px-4 py-3 text-sm font-bold uppercase tracking-wider text-white transition hover:bg-[var(--panel-elevated)]"
                  >
                    Perbarui Teks Berjalan
                  </button>
                  <label className="mt-2 inline-flex items-center gap-3 text-sm font-medium text-[var(--color-text-secondary)]">
                    <input
                      type="checkbox"
                      checked={soundEnabled}
                      onChange={(event) => onSetSoundEnabledAction(event.target.checked)}
                      className="h-4 w-4 accent-[var(--gold)]"
                    />
                    Aktifkan suara panggilan
                  </label>
                </div>
              </section>
            </div>

            <section className="mt-6 rounded-xl border border-[var(--border)] bg-[var(--panel)] p-5">
              <div className="mb-4 flex items-center justify-between">
                <h3 className="text-sm font-bold uppercase tracking-wider text-[var(--gold)]">Panggil Pelanggan</h3>
                <span className="text-xs font-medium uppercase tracking-wider text-[var(--color-text-secondary)]">
                  {waitingWorkstations.length} pelanggan menunggu
                </span>
              </div>

              {waitingWorkstations.length ? (
                <div className="grid gap-3 md:grid-cols-2">
                  {waitingWorkstations.map((workstation) => (
                    <button
                      key={workstation.id}
                      type="button"
                      onClick={() => onCallCustomerAction(workstation.id)}
                      className="flex items-center justify-between rounded-xl border border-[var(--border)] bg-[var(--panel-elevated)] px-4 py-3 text-left transition hover:border-[var(--border-accent)] hover:bg-black/20"
                    >
                      <span>
                        <span className="block text-sm font-semibold text-white">
                          {workstation.ticket?.customerName}
                        </span>
                        <span className="block text-xs text-[var(--color-text-secondary)]">
                          {workstation.mechanic.workstationLabel} • {workstation.mechanic.name}
                        </span>
                      </span>
                      <span className="rounded-lg bg-[var(--gold)] px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-black">
                        Panggil
                      </span>
                    </button>
                  ))}
                </div>
              ) : (
                <p className="rounded-xl border border-dashed border-[var(--border)] px-4 py-5 text-center text-sm text-[var(--color-text-secondary)]">
                  Belum ada pelanggan yang siap dipanggil.
                </p>
              )}
            </section>

            {feedback ? (
              <p className="mt-5 text-center text-sm font-medium text-[var(--gold)]">{feedback}</p>
            ) : null}
          </motion.div>
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
}
