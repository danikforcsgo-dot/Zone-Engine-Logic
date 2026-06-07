import { Router } from "express";

const router = Router();

let entries = [
  { id: "j1", symbol: "EURUSD", direction: "Sell" as const, session: "London", outcome: "WIN" as const, entry: 1.08950, exit: 1.08200, rrActual: 1.80, rrPlanned: 2.50, pips: 75, notes: "Clean break of structure. Zone held perfectly. London kill zone entry.", tags: ["zone-entry", "kill-zone", "H4"], createdAt: "2024-01-15T10:30:00Z" },
  { id: "j2", symbol: "GBPUSD", direction: "Buy" as const, session: "London", outcome: "WIN" as const, entry: 1.26400, exit: 1.27200, rrActual: 2.00, rrPlanned: 2.00, pips: 80, notes: "H4 demand zone with D1 confluence. Took TP1 at 1.2720.", tags: ["demand-zone", "HTF-confluence"], createdAt: "2024-01-14T09:15:00Z" },
  { id: "j3", symbol: "USDJPY", direction: "Buy" as const, session: "Tokyo", outcome: "LOSS" as const, entry: 149.500, exit: 149.300, rrActual: -1.00, rrPlanned: 2.30, pips: -20, notes: "Zone broke with strong momentum. Stopped out. Need better filter.", tags: ["stop-loss", "tokyo"], createdAt: "2024-01-13T02:20:00Z" },
  { id: "j4", symbol: "AUDUSD", direction: "Sell" as const, session: "Sydney", outcome: "WIN" as const, entry: 0.66500, exit: 0.65900, rrActual: 2.63, rrPlanned: 2.60, pips: 60, notes: "Supply zone rejection. Clean 60-pip move to TP.", tags: ["supply-zone", "sydney"], createdAt: "2024-01-12T22:45:00Z" },
  { id: "j5", symbol: "USDCAD", direction: "Sell" as const, session: "New York", outcome: "WIN" as const, entry: 1.37200, exit: 1.36500, rrActual: 2.00, rrPlanned: 2.20, pips: 70, notes: "Strong reaction from supply zone. NY session push.", tags: ["supply-zone", "new-york"], createdAt: "2024-01-11T14:00:00Z" },
  { id: "j6", symbol: "GBPUSD", direction: "Sell" as const, session: "London", outcome: "LOSS" as const, entry: 1.27900, exit: 1.28200, rrActual: -1.00, rrPlanned: 2.50, pips: -30, notes: "False breakout. Zone failed due to strong news event.", tags: ["stop-loss", "london", "news"], createdAt: "2024-01-10T08:30:00Z" },
  { id: "j7", symbol: "EURUSD", direction: "Buy" as const, session: "London", outcome: "WIN" as const, entry: 1.07600, exit: 1.08100, rrActual: 2.50, rrPlanned: 2.40, pips: 50, notes: "Demand zone held, strong momentum up.", tags: ["demand-zone", "london"], createdAt: "2024-01-09T10:15:00Z" },
  { id: "j8", symbol: "NZDUSD", direction: "Buy" as const, session: "Sydney", outcome: "WIN" as const, entry: 0.60250, exit: 0.60750, rrActual: 2.00, rrPlanned: 2.00, pips: 50, notes: "Clean demand zone. Sydney session continuation.", tags: ["demand-zone", "sydney"], createdAt: "2024-01-08T21:30:00Z" },
];

function computeStats() {
  const wins = entries.filter(e => e.outcome === "WIN").length;
  const losses = entries.filter(e => e.outcome === "LOSS").length;
  const trades = entries.length;
  const winRate = trades > 0 ? Math.round((wins / trades) * 100) : 0;
  const totalPips = entries.reduce((s, e) => s + e.pips, 0);
  const avgRR = trades > 0 ? Math.round((entries.reduce((s, e) => s + Math.abs(e.rrActual), 0) / trades) * 100) / 100 : 0;

  const sessionMap: Record<string, { wins: number; losses: number }> = {};
  for (const e of entries) {
    if (!sessionMap[e.session]) sessionMap[e.session] = { wins: 0, losses: 0 };
    if (e.outcome === "WIN") sessionMap[e.session].wins++;
    else sessionMap[e.session].losses++;
  }

  const sessionPerformance = ["London", "New York", "Tokyo", "Sydney"].map(session => {
    const data = sessionMap[session] ?? { wins: 0, losses: 0 };
    const total = data.wins + data.losses;
    return {
      session,
      winRate: total > 0 ? Math.round((data.wins / total) * 100) : 0,
      wins: data.wins,
      losses: data.losses,
    };
  });

  return { stats: { winRate, trades, wins, losses, totalPips, avgRR }, sessionPerformance };
}

router.get("/", (_req, res) => {
  const { stats, sessionPerformance } = computeStats();
  res.json({ stats, sessionPerformance, entries: [...entries].reverse() });
});

router.post("/", (req, res) => {
  const body = req.body;
  const entry = {
    id: `j${Date.now()}`,
    symbol: body.symbol,
    direction: body.direction,
    session: body.session,
    outcome: body.outcome,
    entry: body.entry,
    exit: body.exit,
    rrActual: body.rrActual,
    rrPlanned: body.rrPlanned,
    pips: body.pips,
    notes: body.notes ?? "",
    tags: body.tags ?? [],
    createdAt: new Date().toISOString(),
  };
  entries.push(entry);
  res.status(201).json(entry);
});

router.delete("/:id", (req, res) => {
  const idx = entries.findIndex(e => e.id === req.params.id);
  if (idx === -1) {
    res.status(404).json({ error: "Not found" });
    return;
  }
  entries.splice(idx, 1);
  res.status(204).send();
});

export default router;
