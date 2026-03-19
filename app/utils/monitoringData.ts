import type { ServiceStatus } from "@/app/types/monitoring";

const DUMMY_NAMES = [
  "Budi Santoso",
  "Siti Aminah",
  "Rina Marlina",
  "Agus Setiawan",
  "Ayu Lestari",
  "Rizky Pratama",
  "Maya Sari",
  "Reza Rahadian",
  "Ahmad Fauzi",
  "Dewi Sartika",
  "Hendra Gunawan",
  "Putri Kusuma",
];

const DUMMY_BIKES = [
  "Honda Beat",
  "Yamaha NMAX",
  "Honda Vario 125",
  "Yamaha Aerox",
  "Honda Scoopy",
  "Yamaha Mio",
  "Honda PCX",
  "Yamaha Lexi",
  "Vespa Sprint",
  "Honda Supra X",
];

const DUMMY_SERVICES = [
  "Ganti Oli",
  "Servis Ringan",
  "Servis CVT",
  "Ganti Kampas Rem",
  "Tune Up",
  "Ganti Ban",
  "Pengecekan Injeksi",
  "Ganti V-Belt",
];

const DUMMY_STATUSES: ServiceStatus[] = ["waiting", "in_progress", "checking"];

export const getRandomItem = <T>(list: T[]): T => {
  return list[Math.floor(Math.random() * list.length)];
};

export const buildRandomTicketPayload = () => {
  return {
    id: `ticket-${Math.random().toString(36).slice(2, 8)}`,
    customerName: getRandomItem(DUMMY_NAMES),
    vehicleInfo: getRandomItem(DUMMY_BIKES),
    complaint: getRandomItem(DUMMY_SERVICES),
    createdAt: new Date().toISOString(),
  };
};

export const getRandomServiceStatus = (): ServiceStatus => {
  return getRandomItem(DUMMY_STATUSES);
};
