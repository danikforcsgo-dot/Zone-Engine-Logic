import { Router } from "express";
import ZoneEngine, { type Timeframe } from "../services/zone-engine";

const router = Router();

const PAIRS = ["EURUSD", "GBPUSD", "USDJPY", "USDCAD", "USDCHF", "AUDUSD", "NZDUSD"];
const TIMEFRAMES: Timeframe[] = ["D1", "H4"];
const CACHE_TTL_MS = 120_000;

interface ComputedZone {
  id: string;
  symbol: string;
  type: "Supply" | "Demand";
  timeframe: string;
  probability: number;
  priceHigh: number;
  priceLow: number;
  strength: number;
  tests: number;
  ageDays: number;
  poc: number;
  htfConfluence: number;
  reasons: string[];
  zoneType: string;
}

let cachedZones: ComputedZone[] = [];
let cacheComputedAt = 0;

function analyzeOne(symbol: string, timeframe: Timeframe): ComputedZone[] {
  const count = timeframe === "D1" ? 200 : 150;
  const candles = ZoneEngine.generateDemoCandles(symbol, count);
  const { zones } = ZoneEngine.calculateZones(symbol, candles, timeframe);
  return zones
    .filter((z) => !z.mitigated)
    .map((z) => ({
      id: `${symbol}-${timeframe}-${z.id}`,
      symbol,
      type: (z.side === "bullish" ? "Demand" : "Supply") as "Supply" | "Demand",
      timeframe,
      probability: z.probability,
      priceHigh: z.priceHigh,
      priceLow: z.priceLow,
      strength: z.strength,
      tests: 0,
      ageDays: Math.round(((Date.now() - z.startTime) / (1000 * 60 * 60 * 24)) * 10) / 10,
      poc: Math.round(((z.priceHigh + z.priceLow) / 2) * 100000) / 100000,
      htfConfluence: Math.min(95, z.confluenceScore + 40),
      reasons: z.reasons,
      zoneType: z.type,
    }));
}

function refreshCache(): void {
  const results: ComputedZone[] = [];
  for (const symbol of PAIRS) {
    for (const tf of TIMEFRAMES) {
      try {
        results.push(...analyzeOne(symbol, tf));
      } catch {
        // skip failed pair/timeframe combos
      }
    }
  }
  cachedZones = results.sort((a, b) => b.probability - a.probability).slice(0, 30);
  cacheComputedAt = Date.now();
}

// Warm up cache asynchronously after server startup, then refresh every 2 minutes
setImmediate(() => {
  refreshCache();
  setInterval(refreshCache, CACHE_TTL_MS);
});

router.get("/", (_req, res) => {
  if (cachedZones.length === 0) {
    // Cache not ready yet — serve fast fallback of one pair
    try {
      const zones = analyzeOne("EURUSD", "H4");
      res.json(zones.slice(0, 8));
    } catch {
      res.json([]);
    }
    return;
  }
  res.json(cachedZones);
});

export default router;
