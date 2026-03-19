export const buildAnnouncementMessage = (
  customerName: string,
  vehicleInfo: string,
  serviceInfo: string,
  mechanicName: string,
): string => {
  const safeCustomer =
    customerName === "Pelanggan Umum" ? "pelanggan umum" : customerName;
  const normalizedVehicle = vehicleInfo !== "-" ? vehicleInfo : "";
  const normalizedService = serviceInfo !== "-" ? serviceInfo : "";

  const messageParts = [`Panggilan pelanggan. Atas nama ${safeCustomer}.`];

  if (normalizedVehicle) {
    messageParts.push(normalizedVehicle);
  }

  if (normalizedService) {
    messageParts.push(normalizedService);
  }

  messageParts.push("Silakan menuju Pit 1.");
  messageParts.push(`Mekanik, ${mechanicName}.`);

  return messageParts.join(" ").replace(/\s+/g, " ").trim();
};
