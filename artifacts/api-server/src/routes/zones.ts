import { Router, type IRouter } from "express";
import ZoneEngine from "../services/zone-engine";
import type { Candle, Timeframe } from "../services/zone-engine";

const router: IRouter = Router();

router.post("/zones/calculate", (req, res) => {
  try {
    const { symbol, timeframe, candles } = req.body as {
      symbol: string;
      timeframe: Timeframe;
      candles: Candle[];
    };

    if (!symbol || !timeframe || !Array.isArray(candles)) {
      res.status(400).json({ error: "Missing required fields: symbol, timeframe, candles" });
      return;
    }

    if (candles.length < 100) {
      res.status(400).json({ error: "Minimum 100 candles required for analysis" });
      return;
    }

    const startTime = Date.now();
    const result = ZoneEngine.calculateZones(symbol, candles, timeframe);
    const analysisTime = Date.now() - startTime;

    res.json({
      symbol,
      timeframe,
      zones: result.zones,
      marketStructure: result.marketStructure,
      volumeProfile: result.volumeProfile,
      currentSession: result.currentSession,
      killZones: result.killZones,
      analysisTime,
      candleCount: candles.length,
    });
  } catch (err: any) {
    res.status(400).json({ error: err.message ?? "Zone calculation failed" });
  }
});

router.get("/zones/sessions", (_req, res) => {
  const currentSession = ZoneEngine.getCurrentSession();
  const killZones = ZoneEngine.getKillZones();
  const currentUtcHour = new Date().getUTCHours();

  const sessions = [
    { name: "Asian" as const, start: 0, end: 8, description: "Tokyo / Sydney session (00:00–08:00 UTC)", isActive: currentUtcHour >= 0 && currentUtcHour < 8 },
    { name: "London" as const, start: 7, end: 16, description: "London / Frankfurt session (07:00–16:00 UTC)", isActive: currentUtcHour >= 7 && currentUtcHour < 16 },
    { name: "NewYork" as const, start: 12, end: 21, description: "New York session (12:00–21:00 UTC)", isActive: currentUtcHour >= 12 && currentUtcHour < 21 },
  ];

  res.json({ sessions, killZones, currentUtcHour });
});

router.get("/zones/demo", (_req, res) => {
  try {
    const symbol = "EURUSD";
    const timeframe: Timeframe = "H4";
    const candles = ZoneEngine.generateDemoCandles(symbol, 150);

    const startTime = Date.now();
    const result = ZoneEngine.calculateZones(symbol, candles, timeframe);
    const analysisTime = Date.now() - startTime;

    res.json({
      symbol,
      timeframe,
      zones: result.zones,
      marketStructure: result.marketStructure,
      volumeProfile: result.volumeProfile,
      currentSession: result.currentSession,
      killZones: result.killZones,
      analysisTime,
      candleCount: candles.length,
    });
  } catch (err: any) {
    res.status(400).json({ error: err.message ?? "Demo analysis failed" });
  }
});

export default router;
