export type ServiceStatus =
  | "available"
  | "waiting"
  | "in_progress"
  | "checking"
  | "done";

export interface CustomerTicket {
  id: string;
  customerName: string;
  vehicleInfo: string;
  complaint: string;
  createdAt: string;
}

export interface Mechanic {
  id: string;
  name: string;
  workstationLabel: string;
}

export interface Workstation {
  id: string;
  mechanic: Mechanic;
  status: ServiceStatus;
  ticket: CustomerTicket | null;
}

export interface CallNotification {
  id: string;
  workstationId: string;
  mechanicName: string;
  customerName: string;
  vehicleInfo: string;
  serviceInfo: string;
  message: string;
  createdAt: string;
}

export interface StatusMeta {
  label: string;
  dotClass: string;
  badgeClass: string;
}

export const STATUS_META: Record<ServiceStatus, StatusMeta> = {
  available: {
    label: "Tersedia",
    dotClass: "bg-zinc-600",
    badgeClass: "bg-zinc-800/50 text-zinc-400 border-zinc-700/50 backdrop-blur-sm",
  },
  waiting: {
    label: "Menunggu",
    dotClass: "bg-[var(--gold)] shadow-[0_0_8px_rgba(212,175,55,0.6)]",
    badgeClass: "bg-[var(--gold)]/10 text-[var(--gold)] border-[var(--gold)]/30 backdrop-blur-sm",
  },
  in_progress: {
    label: "Dikerjakan",
    dotClass: "bg-blue-400 shadow-[0_0_8px_rgba(96,165,250,0.6)]",
    badgeClass: "bg-blue-500/10 text-blue-300 border-blue-400/30 backdrop-blur-sm",
  },
  checking: {
    label: "Pengecekan",
    dotClass: "bg-purple-400 shadow-[0_0_8px_rgba(192,132,252,0.6)] animate-pulse",
    badgeClass: "bg-purple-500/10 text-purple-300 border-purple-400/30 backdrop-blur-sm",
  },
  done: {
    label: "Selesai",
    dotClass: "bg-emerald-400 shadow-[0_0_8px_rgba(52,211,153,0.6)]",
    badgeClass: "bg-emerald-500/10 text-emerald-300 border-emerald-400/30 backdrop-blur-sm",
  },
};

