import { MarketStructureInfo } from "@workspace/api-zod";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { ArrowUpRight, ArrowDownRight, ArrowRightLeft } from "lucide-react";
import { cn } from "@/lib/utils";

export function MarketStructurePanel({ structure }: { structure: MarketStructureInfo }) {
  const isBullish = structure.trend === 'bullish';
  const isBearish = structure.trend === 'bearish';

  return (
    <Card className="bg-card/50">
      <CardHeader className="py-3 px-4 border-b border-border/50">
        <CardTitle className="text-xs font-mono uppercase text-muted-foreground flex justify-between items-center">
          Market Structure
          <div className={cn(
            "flex items-center gap-1 px-2 py-0.5 rounded bg-background border",
            isBullish ? "text-emerald-500 border-emerald-500/20" : 
            isBearish ? "text-rose-500 border-rose-500/20" : 
            "text-yellow-500 border-yellow-500/20"
          )}>
            {isBullish ? <ArrowUpRight className="w-3 h-3" /> : 
             isBearish ? <ArrowDownRight className="w-3 h-3" /> : 
             <ArrowRightLeft className="w-3 h-3" />}
            {structure.trend}
          </div>
        </CardTitle>
      </CardHeader>
      <CardContent className="p-4 space-y-4">
        
        <div className="grid grid-cols-2 gap-4">
          <div className="space-y-2">
            <div className="text-[10px] font-mono text-muted-foreground uppercase">Recent BOS</div>
            <div className="space-y-1">
              {structure.bosLevels.slice(0, 3).map((level, i) => (
                <div key={i} className="text-sm font-mono bg-muted/50 px-2 py-1 rounded border border-border/50 text-yellow-500/90">
                  {level.toFixed(5)}
                </div>
              ))}
              {structure.bosLevels.length === 0 && <span className="text-xs font-mono text-muted-foreground">NONE</span>}
            </div>
          </div>
          
          <div className="space-y-2">
            <div className="text-[10px] font-mono text-muted-foreground uppercase">Recent CHOCH</div>
            <div className="space-y-1">
              {structure.chochLevels.slice(0, 3).map((level, i) => (
                <div key={i} className="text-sm font-mono bg-muted/50 px-2 py-1 rounded border border-border/50 text-yellow-500/90">
                  {level.toFixed(5)}
                </div>
              ))}
              {structure.chochLevels.length === 0 && <span className="text-xs font-mono text-muted-foreground">NONE</span>}
            </div>
          </div>
        </div>

        <div className="flex gap-4 pt-3 border-t border-border/50">
          <div className="flex-1">
            <span className="text-[10px] font-mono text-muted-foreground block mb-1">SWING HIGH</span>
            <span className="font-mono text-sm">{structure.swingHighs[0]?.toFixed(5) || '---'}</span>
          </div>
          <div className="flex-1">
            <span className="text-[10px] font-mono text-muted-foreground block mb-1">SWING LOW</span>
            <span className="font-mono text-sm">{structure.swingLows[0]?.toFixed(5) || '---'}</span>
          </div>
        </div>

      </CardContent>
    </Card>
  );
}
