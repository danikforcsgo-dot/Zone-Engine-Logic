import { useGetSessions, getGetSessionsQueryKey } from "@workspace/api-client-react";
import { Loader2, Globe, Clock, ArrowRight } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";

export default function Sessions() {
  const { data, isLoading } = useGetSessions({
    query: { queryKey: getGetSessionsQueryKey(), refetchInterval: 60000 } // Refetch every minute
  });

  if (isLoading || !data) {
    return (
      <div className="h-full flex items-center justify-center text-muted-foreground">
        <Loader2 className="h-8 w-8 animate-spin" />
      </div>
    );
  }

  const formatHour = (hour: number) => {
    return `${hour.toString().padStart(2, '0')}:00 UTC`;
  };

  const activeSessions = data.sessions.filter(s => s.isActive);
  const isOverlap = activeSessions.length > 1;

  return (
    <div className="max-w-5xl mx-auto space-y-6">
      <div className="space-y-1">
        <h2 className="text-2xl font-bold tracking-tight flex items-center gap-2">
          <Globe className="h-6 w-6 text-primary" />
          Global Sessions
        </h2>
        <p className="text-muted-foreground text-sm font-mono">
          CURRENT_TIME: {formatHour(data.currentUtcHour)}
        </p>
      </div>

      {isOverlap && (
        <div className="p-4 bg-primary/10 border border-primary/30 rounded-lg text-primary text-sm font-mono flex items-center gap-3">
          <span className="w-2 h-2 rounded-full bg-primary animate-ping" />
          SESSION OVERLAP DETECTED: HIGH VOLATILITY EXPECTED
        </div>
      )}

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {data.sessions.filter(s => s.name !== 'KillZone').map((session) => (
          <Card key={session.name} className={cn(
            "transition-colors",
            session.isActive ? "border-primary shadow-[0_0_15px_rgba(0,100,255,0.1)] bg-primary/5" : "opacity-60"
          )}>
            <CardHeader className="pb-2">
              <CardTitle className="text-lg flex items-center justify-between">
                {session.name}
                {session.isActive ? (
                  <Badge variant="default" className="font-mono text-[10px] animate-pulse">ACTIVE</Badge>
                ) : (
                  <Badge variant="outline" className="font-mono text-[10px]">CLOSED</Badge>
                )}
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="font-mono text-sm flex items-center justify-between mb-4">
                <span className="text-muted-foreground">{formatHour(session.start)}</span>
                <ArrowRight className="w-3 h-3 text-muted-foreground mx-2" />
                <span className="text-muted-foreground">{formatHour(session.end)}</span>
              </div>
              <p className="text-xs text-muted-foreground">{session.description}</p>
            </CardContent>
          </Card>
        ))}
      </div>

      <div className="mt-8 space-y-4">
        <h3 className="text-lg font-medium flex items-center gap-2">
          <Clock className="w-5 h-5 text-destructive" />
          ICT Kill Zones
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          {data.killZones.map((kz) => (
            <Card key={kz.name} className={cn(
              "border-l-4",
              kz.active ? "border-l-destructive bg-destructive/5" : "border-l-muted opacity-50"
            )}>
              <CardContent className="p-4 space-y-2">
                <div className="flex justify-between items-center">
                  <span className="font-bold text-sm">{kz.name}</span>
                  {kz.active && <span className="w-2 h-2 rounded-full bg-destructive animate-ping" />}
                </div>
                <div className="font-mono text-xs text-muted-foreground bg-muted/50 p-1.5 rounded inline-block">
                  {kz.utcRange}
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </div>
  );
}
