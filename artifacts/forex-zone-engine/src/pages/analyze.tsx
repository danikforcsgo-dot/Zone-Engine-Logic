import { useState } from "react";
import { useCalculateZones } from "@workspace/api-client-react";
import { Button } from "@/components/ui/button";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { Textarea } from "@/components/ui/textarea";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Loader2, Code, FileJson, AlertCircle, Activity } from "lucide-react";
import { ZoneCard } from "@/components/zones/zone-card";
import { MarketStructurePanel } from "@/components/zones/market-structure-panel";

type Timeframe = "M1" | "M5" | "M15" | "H1" | "H4" | "D1";
const TIMEFRAMES: Timeframe[] = ["M1", "M5", "M15", "H1", "H4", "D1"];

export default function Analyze() {
  const [symbol, setSymbol] = useState("BTCUSD");
  const [timeframe, setTimeframe] = useState<Timeframe>("H1");
  const [rawData, setRawData] = useState("");
  const [error, setError] = useState<string | null>(null);

  const calculateMutation = useCalculateZones();

  const handleAnalyze = () => {
    setError(null);
    try {
      let parsedCandles;
      try {
        parsedCandles = JSON.parse(rawData);
      } catch {
        throw new Error("Invalid JSON format. Please provide an array of candle objects.");
      }

      if (!Array.isArray(parsedCandles) || parsedCandles.length < 100) {
        throw new Error("Engine requires at least 100 candles for accurate structure analysis.");
      }

      calculateMutation.mutate(
        { data: { symbol, timeframe, candles: parsedCandles } },
        {
          onError: (err: any) => {
            setError(err?.error ?? "Failed to calculate zones");
          },
        }
      );
    } catch (err: any) {
      setError(err.message);
    }
  };

  return (
    <div className="max-w-[1600px] mx-auto space-y-6">
      <div className="space-y-1">
        <h2 className="text-2xl font-bold tracking-tight">Custom Analysis</h2>
        <p className="text-muted-foreground text-sm">
          Inject raw market data into the engine for bespoke zone calculation.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        <div className="lg:col-span-4 space-y-6">
          <Card>
            <CardHeader>
              <CardTitle className="text-lg flex items-center gap-2">
                <FileJson className="w-5 h-5" /> Engine Parameters
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label>Symbol</Label>
                  <Input
                    value={symbol}
                    onChange={(e) => setSymbol(e.target.value)}
                    className="font-mono uppercase"
                    placeholder="EURUSD"
                    data-testid="input-symbol"
                  />
                </div>
                <div className="space-y-2">
                  <Label>Timeframe</Label>
                  <Select value={timeframe} onValueChange={(v) => setTimeframe(v as Timeframe)}>
                    <SelectTrigger className="font-mono" data-testid="select-timeframe">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      {TIMEFRAMES.map((tf) => (
                        <SelectItem key={tf} value={tf} className="font-mono">
                          {tf}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
              </div>

              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <Label>Candle Data (JSON)</Label>
                  <span className="text-xs text-muted-foreground font-mono">
                    [{`{timestamp, open, high, low, close}`}]
                  </span>
                </div>
                <Textarea
                  value={rawData}
                  onChange={(e) => setRawData(e.target.value)}
                  className="font-mono text-xs h-64 bg-background resize-none border-dashed"
                  placeholder={`[\n  {\n    "timestamp": 1672531200000,\n    "open": 1.0500,\n    "high": 1.0550,\n    "low": 1.0480,\n    "close": 1.0520,\n    "volume": 1000\n  }\n]`}
                  data-testid="textarea-candles"
                />
              </div>

              {error && (
                <div className="p-3 bg-destructive/10 border border-destructive/30 rounded text-destructive text-sm flex gap-2 items-start">
                  <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
                  <span className="font-mono">{error}</span>
                </div>
              )}

              <Button
                onClick={handleAnalyze}
                className="w-full font-mono font-bold tracking-wider"
                disabled={calculateMutation.isPending || !rawData.trim()}
                data-testid="button-run-analysis"
              >
                {calculateMutation.isPending ? (
                  <>
                    <Loader2 className="mr-2 h-4 w-4 animate-spin" /> EXECUTING...
                  </>
                ) : (
                  <>
                    <Code className="mr-2 h-4 w-4" /> RUN_ANALYSIS
                  </>
                )}
              </Button>
            </CardContent>
          </Card>
        </div>

        <div className="lg:col-span-8">
          {calculateMutation.data ? (
            <div className="space-y-6">
              <div className="flex items-center justify-between border-b border-border pb-2">
                <h3 className="text-lg font-medium">
                  Results: {calculateMutation.data.symbol}
                </h3>
                <span className="text-xs font-mono text-muted-foreground">
                  {calculateMutation.data.zones.length} ZONES
                </span>
              </div>

              <MarketStructurePanel structure={calculateMutation.data.marketStructure} />

              <div className="space-y-3">
                <h4 className="text-sm font-mono text-muted-foreground uppercase tracking-wider">
                  Calculated Zones
                </h4>
                {[...calculateMutation.data.zones]
                  .sort((a, b) => b.confluenceScore - a.confluenceScore)
                  .map((zone) => (
                    <ZoneCard key={zone.id} zone={zone} />
                  ))}
                {calculateMutation.data.zones.length === 0 && (
                  <div className="p-8 border border-dashed rounded-lg text-center text-muted-foreground font-mono text-sm">
                    NO ZONES DETECTED IN PROVIDED DATA
                  </div>
                )}
              </div>
            </div>
          ) : (
            <div className="h-full min-h-[400px] flex items-center justify-center border border-dashed border-border rounded-lg bg-card/20">
              <div className="text-center text-muted-foreground">
                <Activity className="w-12 h-12 mx-auto mb-4 opacity-20" />
                <p className="font-mono text-sm">AWAITING_DATA_INPUT</p>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
