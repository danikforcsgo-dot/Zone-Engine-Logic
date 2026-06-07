import { Link, useLocation } from "wouter";
import { Activity, LayoutDashboard, Clock, Settings, Zap } from "lucide-react";
import { cn } from "@/lib/utils";

export function AppLayout({ children }: { children: React.ReactNode }) {
  const [location] = useLocation();

  const navItems = [
    { name: "Dashboard", href: "/", icon: LayoutDashboard },
    { name: "Analyze", href: "/analyze", icon: Zap },
    { name: "Sessions", href: "/sessions", icon: Clock },
  ];

  return (
    <div className="flex h-screen w-full bg-background overflow-hidden text-foreground selection:bg-primary/30">
      {/* Sidebar */}
      <aside className="w-16 lg:w-64 shrink-0 border-r border-border bg-card flex flex-col transition-all duration-300">
        <div className="h-16 flex items-center justify-center lg:justify-start lg:px-6 border-b border-border">
          <Activity className="h-6 w-6 text-primary" />
          <span className="hidden lg:block ml-3 font-mono font-bold tracking-tight text-primary">
            FZE<span className="text-muted-foreground">_TERM</span>
          </span>
        </div>
        
        <nav className="flex-1 py-6 flex flex-col gap-2 px-2 lg:px-4">
          {navItems.map((item) => {
            const isActive = location === item.href;
            return (
              <Link key={item.href} href={item.href}>
                <div
                  className={cn(
                    "flex items-center gap-3 px-3 py-2 rounded-md cursor-pointer transition-colors group relative",
                    isActive
                      ? "bg-primary/10 text-primary"
                      : "text-muted-foreground hover:bg-muted hover:text-foreground"
                  )}
                >
                  {isActive && (
                    <div className="absolute left-0 top-1/2 -translate-y-1/2 w-1 h-1/2 bg-primary rounded-r-full" />
                  )}
                  <item.icon className={cn("h-5 w-5 shrink-0", isActive ? "text-primary" : "")} />
                  <span className="hidden lg:block text-sm font-medium">{item.name}</span>
                </div>
              </Link>
            );
          })}
        </nav>
        
        <div className="p-4 border-t border-border flex items-center justify-center lg:justify-start">
          <div className="w-8 h-8 rounded bg-muted flex items-center justify-center">
            <Settings className="h-4 w-4 text-muted-foreground" />
          </div>
          <div className="hidden lg:block ml-3 flex-1">
            <div className="text-xs font-medium">System Core</div>
            <div className="text-[10px] font-mono text-emerald-500 flex items-center gap-1">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
              ONLINE
            </div>
          </div>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 flex flex-col min-w-0 overflow-hidden">
        {/* Top Header */}
        <header className="h-16 shrink-0 border-b border-border bg-background/50 backdrop-blur flex items-center px-6 justify-between z-10">
          <div className="flex items-center gap-2">
            <h1 className="font-mono text-sm uppercase tracking-wider text-muted-foreground">
              {location === '/' ? 'Terminal / Overview' : `Terminal ${location}`}
            </h1>
          </div>
          <div className="flex items-center gap-4 text-xs font-mono text-muted-foreground">
            <div className="flex items-center gap-2">
              <span className="px-1.5 py-0.5 rounded bg-muted">UTC</span>
              <span>{new Date().toISOString().substring(11, 16)}</span>
            </div>
            <div className="w-px h-4 bg-border" />
            <div className="flex items-center gap-1.5">
              <span className="w-1.5 h-1.5 rounded-full bg-primary" />
              WS: CONNECTED
            </div>
          </div>
        </header>

        {/* Scrollable Content */}
        <div className="flex-1 overflow-auto p-6 scroll-smooth">
          {children}
        </div>
      </main>
    </div>
  );
}
