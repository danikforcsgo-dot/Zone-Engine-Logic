import { useState } from "react";
import { Star } from "lucide-react";
import { useGetPairs } from "@workspace/api-client-react";

type Filter = "All" | "Majors" | "Minors" | "Favorites";

export default function Pairs() {
  const { data: pairs = [], isLoading } = useGetPairs();
  const [filter, setFilter] = useState<Filter>("All");
  const [favorites, setFavorites] = useState<Set<string>>(new Set(["gbpusd", "eurusd"]));

  const filtered = pairs.filter(p => {
    if (filter === "Majors") return p.category === "Major";
    if (filter === "Minors") return p.category === "Minor";
    if (filter === "Favorites") return favorites.has(p.id);
    return true;
  });

  const toggleFav = (id: string) => {
    setFavorites(prev => {
      const next = new Set(prev);
      next.has(id) ? next.delete(id) : next.add(id);
      return next;
    });
  };

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-xl font-semibold text-white">Pairs</h1>
        <div className="flex gap-1">
          {(["All", "Majors", "Minors", "Favorites"] as Filter[]).map(f => (
            <button key={f} onClick={() => setFilter(f)}
              className={`px-3 py-1.5 text-xs rounded transition-colors ${
                filter === f ? "bg-white/15 text-white" : "text-gray-400 hover:text-white hover:bg-white/5"
              }`}>
              {f}
            </button>
          ))}
        </div>
      </div>

      <div className="bg-[#111827] border border-white/5 rounded-lg overflow-hidden">
        {isLoading ? (
          <div className="flex items-center justify-center h-40 text-gray-500 text-sm">Loading...</div>
        ) : (
          <div>
            {filtered.map((pair, i) => (
              <div key={pair.id}
                className={`flex items-center px-5 py-4 ${i < filtered.length - 1 ? "border-b border-white/5" : ""}`}>
                <button onClick={() => toggleFav(pair.id)} className="mr-4 text-gray-600 hover:text-yellow-400 transition-colors">
                  <Star size={14} fill={favorites.has(pair.id) ? "currentColor" : "none"}
                    className={favorites.has(pair.id) ? "text-yellow-400" : ""} />
                </button>
                <div className="flex-1">
                  <p className="text-sm font-semibold text-white">{pair.symbol}</p>
                  <p className="text-xs text-gray-500">{pair.name}</p>
                </div>
                <div className="text-right mr-8">
                  <p className="text-base font-mono font-semibold text-white">
                    {pair.price.toFixed(pair.symbol.includes("JPY") ? 3 : 5)}
                  </p>
                  <p className={`text-xs font-mono ${pair.change >= 0 ? "text-emerald-400" : "text-red-400"}`}>
                    {pair.change >= 0 ? "↗+" : "↘"}{Math.abs(pair.change).toFixed(2)}%
                  </p>
                </div>
                <div className={`text-xs mr-8 font-medium ${
                  pair.trend === "Bullish" ? "text-emerald-400" : pair.trend === "Bearish" ? "text-red-400" : "text-gray-400"
                }`}>
                  {pair.trend === "Bullish" ? "↗" : pair.trend === "Bearish" ? "↘" : "→"} {pair.trend}
                </div>
                <div className="text-xs text-gray-500 mr-6 text-right w-20">
                  <span className="text-white font-mono font-semibold">{pair.zoneCount}</span><br />
                  <span>Zones</span>
                </div>
                <div className="text-xs text-gray-500 mr-6 text-right w-20">
                  <span className="text-white font-mono font-semibold">{pair.signalCount}</span><br />
                  <span>Signals</span>
                </div>
                <span className={`text-xs px-2 py-0.5 rounded border ${
                  pair.category === "Major" ? "border-gray-600 text-gray-300" : "border-gray-700 text-gray-500"
                }`}>
                  {pair.category}
                </span>
              </div>
            ))}
            {filtered.length === 0 && (
              <div className="flex items-center justify-center h-40 text-gray-500 text-sm">No pairs found</div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
