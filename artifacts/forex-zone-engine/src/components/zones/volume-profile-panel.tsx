import { VolumeProfile } from "@workspace/api-zod";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { BarChart2 } from "lucide-react";

export function VolumeProfilePanel({ profile }: { profile: VolumeProfile }) {
  return (
    <Card className="bg-card/50">
      <CardHeader className="py-3 px-4 border-b border-border/50">
        <CardTitle className="text-xs font-mono uppercase text-muted-foreground flex items-center gap-2">
          <BarChart2 className="w-4 h-4" />
          Volume Profile
        </CardTitle>
      </CardHeader>
      <CardContent className="p-4 space-y-4">
        <div className="p-3 bg-primary/5 border border-primary/20 rounded relative overflow-hidden">
          <div className="absolute right-0 top-0 bottom-0 w-1/3 bg-gradient-to-l from-primary/10 to-transparent pointer-events-none" />
          <div className="text-[10px] font-mono text-primary/80 mb-1">POINT OF CONTROL (POC)</div>
          <div className="text-lg font-mono font-bold text-primary">{profile.poc.toFixed(5)}</div>
        </div>

        <div className="grid grid-cols-2 gap-3">
          <div className="p-2 border border-border/50 rounded bg-muted/20">
            <div className="text-[10px] font-mono text-muted-foreground mb-1">VALUE AREA HIGH</div>
            <div className="text-sm font-mono">{profile.vah.toFixed(5)}</div>
          </div>
          <div className="p-2 border border-border/50 rounded bg-muted/20">
            <div className="text-[10px] font-mono text-muted-foreground mb-1">VALUE AREA LOW</div>
            <div className="text-sm font-mono">{profile.val.toFixed(5)}</div>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
