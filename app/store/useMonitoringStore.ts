import { create } from "zustand";

import { workstationSeeds } from "@/app/data/workstationSeeds";
import type {
  CallNotification,
  CustomerTicket,
  Workstation,
} from "@/app/types/monitoring";
import { buildAnnouncementMessage } from "@/app/utils/monitoringMessage";
import {
  buildRandomTicketPayload,
  getRandomServiceStatus,
} from "@/app/utils/monitoringData";

interface AssignCustomerInput {
  workstationId: string;
  customerName: string;
  vehicleInfo: string;
  complaint: string;
}

interface MonitoringState {
  workstations: Workstation[];
  activeNotification: CallNotification | null;
  highlightedWorkstationId: string | null;
  runningText: string;
  soundEnabled: boolean;
  assignCustomer: (input: AssignCustomerInput) => boolean;
  callCustomer: (workstationId: string) => void;
  finishService: (workstationId: string) => void;
  clearNotification: () => void;
  setRunningText: (text: string) => void;
  setSoundEnabled: (enabled: boolean) => void;
  randomizeData: () => void;
}

const makeTicket = (input: AssignCustomerInput): CustomerTicket => ({
  id: `ticket-${Date.now()}`,
  customerName: input.customerName.trim(),
  vehicleInfo: input.vehicleInfo.trim(),
  complaint: input.complaint.trim(),
  createdAt: new Date().toISOString(),
});

export const useMonitoringStore = create<MonitoringState>((set) => ({
  workstations: workstationSeeds,
  activeNotification: null,
  highlightedWorkstationId: null,
  runningText: "SILAKAN TUNGGU HINGGA NAMA ANDA DIPANGGIL",
  soundEnabled: true,
  assignCustomer: (input) => {
    let assigned = false;

    set((state) => ({
      workstations: state.workstations.map((workstation) => {
        if (workstation.id !== input.workstationId || workstation.ticket) {
          return workstation;
        }

        assigned = true;
        return {
          ...workstation,
          status: "waiting",
          ticket: makeTicket(input),
        };
      }),
    }));

    return assigned;
  },
  callCustomer: (workstationId) => {
    set((state) => {
      const workstation = state.workstations.find((item) => item.id === workstationId);
      if (!workstation) {
        return state;
      }

      const customerName = workstation.ticket?.customerName?.trim() || "Pelanggan Umum";
      const mechanicName = workstation.mechanic.name;
      const vehicleInfo = workstation.ticket?.vehicleInfo?.trim() || "-";
      const serviceInfo = workstation.ticket?.complaint?.trim() || "-";
      const message = buildAnnouncementMessage(
        customerName,
        vehicleInfo,
        serviceInfo,
        mechanicName,
      );

      const notification: CallNotification = {
        id: `notif-${Date.now()}`,
        workstationId,
        mechanicName,
        customerName,
        vehicleInfo,
        serviceInfo,
        message,
        createdAt: new Date().toISOString(),
      };

      return {
        ...state,
        activeNotification: notification,
        highlightedWorkstationId: workstationId,
      };
    });
  },
  finishService: (workstationId) => {
    set((state) => ({
      workstations: state.workstations.map((workstation) => {
        if (workstation.id !== workstationId) {
          return workstation;
        }

        return {
          ...workstation,
          status: "available",
          ticket: null,
        };
      }),
      highlightedWorkstationId:
        state.highlightedWorkstationId === workstationId
          ? null
          : state.highlightedWorkstationId,
    }));
  },
  clearNotification: () => {
    set({
      activeNotification: null,
      highlightedWorkstationId: null,
    });
  },
  setRunningText: (text) => {
    set({ runningText: text });
  },
  setSoundEnabled: (enabled) => {
    set({ soundEnabled: enabled });
  },
  randomizeData: () => {
    set((state) => ({
      workstations: state.workstations.map((ws) => ({
        ...ws,
        status: getRandomServiceStatus(),
        ticket: buildRandomTicketPayload(),
      })),
    }));
  },
}));
