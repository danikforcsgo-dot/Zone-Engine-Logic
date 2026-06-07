import { SessionInfo, KillZoneInfo } from "@workspace/api-zod";
import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";

export function SessionWidget({ sessions, killZones }: { sessions: SessionInfo[], killZones: KillZoneInfo[] }) {
  const activeSession = sessions.find(s => s.isActive && s.name !== 'KillZone');
  const activeKillZone = killZones.find(kz => kz.active);

  return (
    <div className="flex gap-2">
      {activeSession ? (
        <Badge variant="outline" className="font-mono bg-primary/10 text-primary border-primary/30 rounded-sm px-2 py-1">
          <span className="w-1.5 h-1.5 rounded-full bg-primary animate-pulse mr-2" />
          {activeSession.name.toUpperCase()} SESSION
        </Badge>
      ) : (
        <Badge variant="outline" className="font-mono text-muted-foreground rounded-sm px-2 py-1">
          NO ACTIVE SESSION
        </Badge>
      )}

      {activeKillZone && (
        <Badge variant="outline" className="font-mono bg-destructive/10 text-destructive border-destructive/30 rounded-sm px-2 py-1">
          <span className="w-1.5 h-1.5 rounded-full bg-destructive animate-ping mr-2" />
          {activeKillZone.name.toUpperCase()}
        </Badge>
      )}
    </div>
  );
}
