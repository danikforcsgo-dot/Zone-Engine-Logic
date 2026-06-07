import { Router } from "express";

const router = Router();

let alerts = [
  { id: "a1", symbol: "EURUSD", type: "zone entry" as const, price: 1.0895, description: "EURUSD approaching supply zone 1.0895-1.0920. Watch for sell setup.", active: true },
  { id: "a2", symbol: "GBPUSD", type: "price reach" as const, price: 1.264, description: "GBPUSD at demand zone 1.2640. Potential buy opportunity.", active: true },
  { id: "a3", symbol: "USDJPY", type: "bias change" as const, price: 150.0, description: "USDJPY bias shifted to bearish. Avoid long entries.", active: true },
  { id: "a4", symbol: "AUDUSD", type: "signal trigger" as const, price: 0.6650, description: "AUDUSD sell signal triggered at 0.6650 supply zone.", active: true },
];

router.get("/", (_req, res) => {
  res.json(alerts);
});

router.post("/", (req, res) => {
  const body = req.body;
  const alert = {
    id: `a${Date.now()}`,
    symbol: body.symbol,
    type: body.type,
    price: body.price,
    description: body.description,
    active: true,
  };
  alerts.push(alert);
  res.status(201).json(alert);
});

router.patch("/:id", (req, res) => {
  const alert = alerts.find(a => a.id === req.params.id);
  if (!alert) {
    res.status(404).json({ error: "Not found" });
    return;
  }
  if (typeof req.body.active === "boolean") {
    alert.active = req.body.active;
  }
  res.json(alert);
});

router.delete("/:id", (req, res) => {
  const idx = alerts.findIndex(a => a.id === req.params.id);
  if (idx === -1) {
    res.status(404).json({ error: "Not found" });
    return;
  }
  alerts.splice(idx, 1);
  res.status(204).send();
});

export default router;
