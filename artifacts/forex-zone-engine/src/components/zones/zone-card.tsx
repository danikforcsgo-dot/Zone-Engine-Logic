import { Zone, ZoneType, ZoneSide } from "@workspace/api-zod";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { cn } from "@/lib/utils";
import { Target, CheckCircle2, XCircle } from "lucide-react";

export function getZoneColors(type: ZoneType, side: ZoneSide) {
  if (type === 'orderblock') return side === 'bullish' ? 'text-emerald-500 bg-emerald-500/10 border-emerald-500/20' : 'text-rose-500 bg-rose-500/10 border-rose-500/20';
  if (type === 'fvg') return side === 'bullish' ? 'text-cyan-500 bg-cyan-500/10 border-cyan-500/20' : 'text-amber-500 bg-amber-500/10 border-amber-500/20';
  if (type === 'breaker') return side === 'bullish' ? 'text-lime-500 bg-lime-500/10 border-lime-500/20' : 'text-pink-500 bg-pink-500/10 border-pink-500/20';
  if (type === 'liquidity') return 'text-violet-500 bg-violet-500/10 border-violet-500/20';
  if (type === 'bos' || type === 'choch') return 'text-yellow-500 bg-yellow-500/10 border-yellow-500/20';
  
  // generic supply/demand
  return side === 'bullish' ? 'text-green-500 bg-green-500/10 border-green-500/20' : 'text-red-500 bg-red-500/10 border-red-500/20';
}

export function ZoneCard({ zone }: { zone: Zone }) {
  const colors = getZoneColors(zone.type, zone.side);
  const isMitigated = zone.mitigated;

  return (
    <div className={cn(
      "relative overflow-hidden rounded-lg border bg-card transition-all",
      isMitigated ? "opacity-60 grayscale-[0.5]" : "hover:border-primary/50",
      isMitigated ? "border-muted" : "border-border"
    )}>
      {isMitigated && (
        <div className="absolute inset-0 bg-background/20 z-10 pointer-events-none flex items-center justify-center">
          <div className="bg-background/80 px-3 py-1 rounded-full font-mono text-[10px] text-muted-foreground border border-border backdrop-blur-sm">
            MITIGATED @ {zone.mitigationPrice?.toFixed(5)}
          </div>
        </div>
      )}
      
      <div className="p-4 space-y-3">
        <div className="flex items-start justify-between">
          <div className="flex items-center gap-2">
            <Badge variant="outline" className={cn("font-mono uppercase text-xs rounded-sm", colors)}>
              {zone.type}
            </Badge>
            <span className="font-mono text-[10px] text-muted-foreground tracking-wider">
              {zone.side.toUpperCase()}
            </span>
          </div>
          <div className="text-right">
            <div className="font-mono font-bold text-sm tracking-tight">
              {zone.priceHigh.toFixed(5)}
            </div>
            <div className="font-mono font-bold text-sm tracking-tight text-muted-foreground">
              {zone.priceLow.toFixed(5)}
            </div>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-4 pt-2">
          <div className="space-y-1.5">
            <div className="flex justify-between text-[10px] font-mono text-muted-foreground">
              <span>PROBABILITY</span>
              <span>{zone.probability}%</span>
            </div>
            <Progress value={zone.probability} className="h-1" indicatorClassName={zone.probability > 70 ? 'bg-primary' : 'bg-muted-foreground'} />
          </div>
          <div className="space-y-1.5">
            <div className="flex justify-between text-[10px] font-mono text-muted-foreground">
              <span>CONFLUENCE</span>
              <span>{zone.confluenceScore}/100</span>
            </div>
            <Progress value={zone.confluenceScore} className="h-1" indicatorClassName="bg-amber-500" />
          </div>
        </div>

        {zone.reasons.length > 0 && (
          <div className="pt-3 border-t border-border/50 flex flex-wrap gap-1.5">
            {zone.reasons.map((r, i) => (
              <span key={i} className="text-[10px] font-mono bg-muted text-muted-foreground px-1.5 py-0.5 rounded flex items-center gap-1">
                <Target className="w-2.5 h-2.5" /> {r}
              </span>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
