import type { Mechanic, Workstation } from "@/app/types/monitoring";

const mechanics: Mechanic[] = [
  { id: "m-1", name: "Andi Saputra", workstationLabel: "Bay 01" },
  { id: "m-2", name: "Rudi Hartono", workstationLabel: "Bay 02" },
  { id: "m-3", name: "Bima Pratama", workstationLabel: "Bay 03" },
  { id: "m-4", name: "Dimas Rahman", workstationLabel: "Bay 04" },
  { id: "m-5", name: "Yoga Permana", workstationLabel: "Bay 05" },
  { id: "m-6", name: "Fajar Nugroho", workstationLabel: "Bay 06" },
];

const createInitialWorkstation = (mechanic: Mechanic): Workstation => ({
  id: `ws-${mechanic.id}`,
  mechanic,
  status: "available",
  ticket: null,
});

export const workstationSeeds: Workstation[] = mechanics.map(createInitialWorkstation);
