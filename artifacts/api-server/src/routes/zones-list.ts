import { Router } from "express";

const router = Router();

const zones = [
  { id: "z1", symbol: "GBPUSD", type: "Demand" as const, timeframe: "D1", probability: 94, priceHigh: 1.25200, priceLow: 1.24900, strength: 93, tests: 0, ageDays: 18.0, poc: 1.25050, htfConfluence: 90 },
  { id: "z2", symbol: "EURUSD", type: "Supply" as const, timeframe: "D1", probability: 92, priceHigh: 1.10500, priceLow: 1.10200, strength: 91, tests: 0, ageDays: 14.1, poc: 1.10350, htfConfluence: 85 },
  { id: "z3", symbol: "EURUSD", type: "Supply" as const, timeframe: "H4", probability: 87, priceHigh: 1.09200, priceLow: 1.08950, strength: 82, tests: 0, ageDays: 3.5, poc: 1.09100, htfConfluence: 75 },
  { id: "z4", symbol: "USDCAD", type: "Supply" as const, timeframe: "H4", probability: 86, priceHigh: 1.37200, priceLow: 1.36950, strength: 83, tests: 0, ageDays: 3.8, poc: 1.37080, htfConfluence: 75 },
  { id: "z5", symbol: "USDJPY", type: "Supply" as const, timeframe: "H4", probability: 85, priceHigh: 150.500, priceLow: 150.200, strength: 88, tests: 0, ageDays: 1.5, poc: 150.350, htfConfluence: 65 },
  { id: "z6", symbol: "GBPUSD", type: "Supply" as const, timeframe: "H4", probability: 83, priceHigh: 1.27880, priceLow: 1.27500, strength: 79, tests: 0, ageDays: 2.1, poc: 1.27650, htfConfluence: 70 },
  { id: "z7", symbol: "AUDUSD", type: "Demand" as const, timeframe: "H4", probability: 82, priceHigh: 0.65700, priceLow: 0.65450, strength: 80, tests: 0, ageDays: 4.3, poc: 0.65580, htfConfluence: 72 },
  { id: "z8", symbol: "GBPUSD", type: "Demand" as const, timeframe: "H4", probability: 79, priceHigh: 1.26400, priceLow: 1.26100, strength: 85, tests: 1, ageDays: 5.8, poc: 1.26250, htfConfluence: 80 },
  { id: "z9", symbol: "USDCHF", type: "Demand" as const, timeframe: "H4", probability: 78, priceHigh: 0.89700, priceLow: 0.89450, strength: 81, tests: 0, ageDays: 8.1, poc: 0.89580, htfConfluence: 70 },
  { id: "z10", symbol: "EURUSD", type: "Demand" as const, timeframe: "H4", probability: 71, priceHigh: 1.07900, priceLow: 1.07600, strength: 76, tests: 1, ageDays: 7.2, poc: 1.07750, htfConfluence: 60 },
  { id: "z11", symbol: "AUDUSD", type: "Supply" as const, timeframe: "H4", probability: 70, priceHigh: 0.66800, priceLow: 0.66500, strength: 77, tests: 1, ageDays: 11.2, poc: 0.66650, htfConfluence: 68 },
  { id: "z12", symbol: "NZDUSD", type: "Demand" as const, timeframe: "H4", probability: 68, priceHigh: 0.60500, priceLow: 0.60250, strength: 74, tests: 1, ageDays: 6.5, poc: 0.60380, htfConfluence: 60 },
  { id: "z13", symbol: "USDJPY", type: "Demand" as const, timeframe: "H4", probability: 64, priceHigh: 148.500, priceLow: 148.200, strength: 70, tests: 2, ageDays: 9.0, poc: 148.350, htfConfluence: 55 },
];

router.get("/", (_req, res) => {
  res.json(zones);
});

export default router;
