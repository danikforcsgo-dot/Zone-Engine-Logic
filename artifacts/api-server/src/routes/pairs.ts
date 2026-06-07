import { Router } from "express";

const router = Router();

const pairs = [
  { id: "usdchf", symbol: "USDCHF", name: "US Dollar / Swiss Franc", price: 0.89867, change: 0.35, trend: "Neutral" as const, zoneCount: 1, signalCount: 0, category: "Major" as const, favorite: false },
  { id: "audusd", symbol: "AUDUSD", name: "Australian Dollar / US Dollar", price: 0.64549, change: -0.45, trend: "Bearish" as const, zoneCount: 2, signalCount: 1, category: "Major" as const, favorite: false },
  { id: "nzdusd", symbol: "NZDUSD", name: "New Zealand Dollar / US Dollar", price: 0.60452, change: 0.61, trend: "Neutral" as const, zoneCount: 1, signalCount: 0, category: "Minor" as const, favorite: false },
  { id: "usdcad", symbol: "USDCAD", name: "US Dollar / Canadian Dollar", price: 1.36267, change: 0.23, trend: "Bullish" as const, zoneCount: 1, signalCount: 1, category: "Major" as const, favorite: false },
  { id: "gbpusd", symbol: "GBPUSD", name: "British Pound / US Dollar", price: 1.27327, change: -0.00, trend: "Bearish" as const, zoneCount: 3, signalCount: 2, category: "Major" as const, favorite: true },
  { id: "usdjpy", symbol: "USDJPY", name: "US Dollar / Japanese Yen", price: 149.267, change: 0.21, trend: "Bullish" as const, zoneCount: 2, signalCount: 1, category: "Major" as const, favorite: false },
  { id: "eurusd", symbol: "EURUSD", name: "Euro / US Dollar", price: 1.08670, change: 0.79, trend: "Bullish" as const, zoneCount: 3, signalCount: 1, category: "Major" as const, favorite: true },
];

router.get("/", (_req, res) => {
  res.json(pairs);
});

export default router;
