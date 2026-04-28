import { mockVehicles } from "@/lib/mock";

const list = mockVehicles
  .filter((v) => v.sales)
  .map((v) => {
    const ratio = (v.sales!.priceKrw - v.purchase.price) / v.purchase.price;
    return {
      vin: v.vin.slice(0, 8) + "..",
      bucket: v.checklistResult,
      buyType: v.purchase.purchaseType,
      pIn: v.purchase.price,
      pOut: v.sales!.priceKrw,
      pct: Math.round(ratio * 100),
      flag: ratio > 0.4 ? "WARN(+)" : ratio < -0.1 ? "WARN(-)" : "OK",
    };
  })
  .sort((a, b) => b.pct - a.pct);
console.table(list);
