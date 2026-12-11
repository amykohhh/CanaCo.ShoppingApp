export const orderIdPrefix = "CANA";
export const firstOrderNumber = 1001;

export function getNextOrderStage(method: "Delivery" | "Collection"): string {
  return method === "Delivery" ? "Preparing for delivery" : "Preparing for collection";
}
