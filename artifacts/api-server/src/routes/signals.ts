import { Router } from "express";

const router = Router();

let signals = [
  { id: "s1", symbol: "GBPUSD", direction: "BUY" as const, status: "Active" as const, session: "London", entry: 1.25200, stopLoss: 1.24880, takeProfit1: 1.26200, confidence: 94, rr: 3.0, description: "Demand zone on D1 | Strength: 93 | HTF confluence | POC at 1.25050 | Trend: downtrend | Probability: 94%" },
  { id: "s2", symbol: "GBPUSD", direction: "SELL" as const, status: "Active" as const, session: "London", entry: 1.27500, stopLoss: 1.27900, takeProfit1: 1.26700, confidence: 83, rr: 2.2, description: "Supply zone on H4 | Strength: 79 | HTF confluence | Probability: 83%" },
  { id: "s3", symbol: "USDCAD", direction: "SELL" as const, status: "Active" as const, session: "New York", entry: 1.36950, stopLoss: 1.37300, takeProfit1: 1.36100, confidence: 86, rr: 2.4, description: "Supply zone on H4 | Strength: 83 | HTF confluence | Probability: 86%" },
  { id: "s4", symbol: "EURUSD", direction: "SELL" as const, status: "Active" as const, session: "London", entry: 1.08950, stopLoss: 1.09350, takeProfit1: 1.08200, confidence: 87, rr: 2.5, description: "Supply zone on H4 | Strength: 82 | HTF confluence | POC at 1.09100 | Trend: downtrend | Probability: 87%" },
  { id: "s5", symbol: "USDJPY", direction: "SELL" as const, status: "Active" as const, session: "Tokyo", entry: 150.200, stopLoss: 150.550, takeProfit1: 149.400, confidence: 85, rr: 2.3, description: "Supply zone on H4 | Strength: 88 | Trend: uptrend | Probability: 85%" },
  { id: "s6", symbol: "AUDUSD", direction: "BUY" as const, status: "Active" as const, session: "Sydney", entry: 0.65450, stopLoss: 0.65180, takeProfit1: 0.66300, confidence: 82, rr: 2.6, description: "Demand zone on H4 | Strength: 80 | POC at 0.65580 | Probability: 82%" },
];

router.get("/", (_req, res) => {
  res.json(signals);
});

router.patch("/:id/cancel", (req, res) => {
  const signal = signals.find(s => s.id === req.params.id);
  if (!signal) {
    res.status(404).json({ error: "Signal not found" });
    return;
  }
  signal.status = "Cancelled";
  res.json(signal);
});

export default router;
