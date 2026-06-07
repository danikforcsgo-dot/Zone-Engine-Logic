import { useGetDemoAnalysis, getGetDemoAnalysisQueryKey, useGetSessions, getGetSessionsQueryKey } from "@workspace/api-client-react";
import { Loader2, AlertCircle, RefreshCw } from "lucide-react";
import { ZoneCard } from "@/components/zones/zone-card";
import { MarketStructurePanel } from "@/components/zones/market-structure-panel";
import { VolumeProfilePanel } from "@/components/zones/volume-profile-panel";
import { SessionWidget } from "@/components/zones/session-widget";
import { Button } from "@/components/ui/button";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";

export default function Dashboard() {
  const { data: analysis, isLoading: isLoadingAnalysis, isError: isErrorAnalysis, refetch: refetchAnalysis } = useGetDemoAnalysis({
    query: { queryKey: getGetDemoAnalysisQueryKey() }
  });

  const { data: sessionsData, isLoading: isLoadingSessions } = useGetSessions({
    query: { queryKey: getGetSessionsQueryKey() }
  });

  if (isLoadingAnalysis || isLoadingSessions) {
    return (
      <div className="h-full flex items-center justify-center flex-col gap-4 text-muted-foreground">
        <Loader2 className="h-8 w-8 animate-spin text-primary" />
        <p className="font-mono text-sm uppercase tracking-wider animate-pulse">Initializing Zone Engine...</p>
      </div>
    );
  }

  if (isErrorAnalysis || !analysis) {
    return (
      <div className="h-full flex items-center justify-center p-6">
        <Card className="max-w-md w-full border-destructive/50 bg-destructive/5">
          <CardHeader>
            <CardTitle className="text-destructive flex items-center gap-2">
              <AlertCircle className="h-5 w-5" />
              System Failure
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <p className="text-sm text-muted-foreground">
              Unable to retrieve demo analysis data from the engine.
            </p>
            <Button variant="outline" className="w-full font-mono" onClick={() => refetchAnalysis()}>
              <RefreshCw className="mr-2 h-4 w-4" /> REBOOT_SYSTEM
            </Button>
          </CardContent>
        </Card>
      </div>
    );
  }

  // Sort zones by confluence descending
  const sortedZones = [...analysis.zones].sort((a, b) => b.confluenceScore - a.confluenceScore);

  return (
    <div className="max-w-[1600px] mx-auto space-y-6">
      <div className="flex flex-col md:flex-row gap-4 items-start md:items-center justify-between">
        <div className="space-y-1">
          <h2 className="text-2xl font-bold tracking-tight">{analysis.symbol}</h2>
          <div className="flex items-center gap-3 text-sm font-mono">
            <span className="px-2 py-0.5 rounded bg-primary/10 text-primary border border-primary/20">
              {analysis.timeframe}
            </span>
            <span className="text-muted-foreground">
              {analysis.candleCount} CANDLES
            </span>
          </div>
        </div>
        
        {sessionsData && <SessionWidget sessions={sessionsData.sessions} killZones={sessionsData.killZones} />}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Left Column: Zones */}
        <div className="lg:col-span-8 space-y-4">
          <div className="flex items-center justify-between border-b border-border pb-2">
            <h3 className="text-lg font-medium">Identified Zones</h3>
            <span className="text-xs font-mono text-muted-foreground">{sortedZones.length} ACTIVE</span>
          </div>
          
          <div className="grid gap-3">
            {sortedZones.map((zone) => (
              <ZoneCard key={zone.id} zone={zone} />
            ))}
            {sortedZones.length === 0 && (
              <div className="p-8 border border-dashed rounded-lg text-center text-muted-foreground font-mono text-sm">
                NO ZONES DETECTED
              </div>
            )}
          </div>
        </div>

        {/* Right Column: Context Panels */}
        <div className="lg:col-span-4 space-y-6">
          <MarketStructurePanel structure={analysis.marketStructure} />
          <VolumeProfilePanel profile={analysis.volumeProfile} />
          
          <Card className="bg-card/50">
            <CardHeader className="py-3 px-4 border-b border-border/50">
              <CardTitle className="text-xs font-mono uppercase text-muted-foreground">Engine Stats</CardTitle>
            </CardHeader>
            <CardContent className="p-4">
              <div className="space-y-2 text-sm font-mono">
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Processing Time</span>
                  <span>{analysis.analysisTime}ms</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">High Volume Nodes</span>
                  <span>{analysis.volumeProfile.highVolumeNodes.length}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Liquidity Pools</span>
                  <span>{analysis.zones.filter(z => z.type === 'liquidity').length}</span>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
