import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Search, Star, Shield, Truck, MapPin, ChevronRight } from "lucide-react";
import Header from "@/components/Header";
import { CARRIERS } from "@/data/index";

export default function CarriersPage() {
  const navigate = useNavigate();
  const [search, setSearch] = useState("");
  const [filterCity, setFilterCity] = useState("");
  const [filterVerified, setFilterVerified] = useState(false);
  const [sortBy, setSortBy] = useState<"trust" | "rating" | "trips">("trust");

  const cities = [...new Set(CARRIERS.map(c => c.city))].sort();

  const filtered = CARRIERS
    .filter(c => {
      if (search && !c.name.toLowerCase().includes(search.toLowerCase())) return false;
      if (filterCity && c.city !== filterCity) return false;
      if (filterVerified && !c.verified) return false;
      return true;
    })
    .sort((a, b) => {
      if (sortBy === "trust") return b.trustIndex - a.trustIndex;
      if (sortBy === "rating") return b.rating - a.rating;
      return b.completedTrips - a.completedTrips;
    });

  const trustColor = (t: number) => t >= 90 ? "text-success" : t >= 75 ? "text-warning" : "text-muted-foreground";

  return (
    <div className="min-h-screen flex flex-col bg-background">
      <Header />
      <main className="flex-1 overflow-auto">
        <div className="container max-w-[1400px] mx-auto py-4 space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-lg font-bold text-foreground">Перевозчики</h1>
              <p className="text-sm text-muted-foreground">{filtered.length} компаний</p>
            </div>
          </div>

          {/* Filters */}
          <div className="card-terminal rounded-lg px-4 py-3 flex flex-wrap gap-3 items-end">
            <div className="flex-1 min-w-[200px]">
              <label className="text-[9px] text-muted-foreground uppercase tracking-wide font-semibold block mb-1">Поиск</label>
              <div className="relative">
                <Search className="absolute left-2 top-2 w-3.5 h-3.5 text-muted-foreground" />
                <input value={search} onChange={e => setSearch(e.target.value)}
                  placeholder="Название компании"
                  className="w-full bg-surface-2 border border-border rounded pl-7 pr-3 py-1.5 text-sm text-foreground placeholder:text-muted-foreground/50 focus:outline-none focus:border-primary transition-colors" />
              </div>
            </div>
            <div className="min-w-[160px]">
              <label className="text-[9px] text-muted-foreground uppercase tracking-wide font-semibold block mb-1">Город</label>
              <select value={filterCity} onChange={e => setFilterCity(e.target.value)}
                className="w-full bg-surface-2 border border-border rounded px-3 py-1.5 text-sm text-foreground focus:outline-none focus:border-primary appearance-none">
                <option value="">Все города</option>
                {cities.map(c => <option key={c}>{c}</option>)}
              </select>
            </div>
            <div className="min-w-[140px]">
              <label className="text-[9px] text-muted-foreground uppercase tracking-wide font-semibold block mb-1">Сортировка</label>
              <select value={sortBy} onChange={e => setSortBy(e.target.value as typeof sortBy)}
                className="w-full bg-surface-2 border border-border rounded px-3 py-1.5 text-sm text-foreground focus:outline-none focus:border-primary appearance-none">
                <option value="trust">Индекс доверия</option>
                <option value="rating">Рейтинг</option>
                <option value="trips">Кол-во рейсов</option>
              </select>
            </div>
            <label className="flex items-center gap-1.5 cursor-pointer select-none">
              <input type="checkbox" checked={filterVerified} onChange={e => setFilterVerified(e.target.checked)} className="accent-primary" />
              <span className="text-xs text-foreground">Только верифицированные</span>
            </label>
          </div>

          {/* Grid */}
          <div className="grid grid-cols-3 gap-4">
            {filtered.map(carrier => (
              <div key={carrier.id}
                onClick={() => navigate(`/carrier/${carrier.id}`)}
                className="card-terminal rounded-lg p-4 cursor-pointer hover:border-primary/30 border border-transparent transition-all group">
                <div className="flex items-start justify-between mb-3">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 bg-primary/20 rounded-full flex items-center justify-center shrink-0">
                      <Truck className="w-5 h-5 text-primary" />
                    </div>
                    <div>
                      <div className="text-sm font-semibold text-foreground leading-tight">{carrier.name}</div>
                      <div className="flex items-center gap-1 mt-0.5">
                        <MapPin className="w-3 h-3 text-muted-foreground" />
                        <span className="text-[11px] text-muted-foreground">{carrier.city}</span>
                      </div>
                    </div>
                  </div>
                  {carrier.verified && (
                    <Shield className="w-4 h-4 text-success shrink-0" />
                  )}
                </div>

                <div className="grid grid-cols-3 gap-2 mb-3">
                  <div className="text-center bg-surface-2 rounded py-1.5">
                    <div className={`text-base font-mono font-black ${trustColor(carrier.trustIndex)}`}>{carrier.trustIndex}</div>
                    <div className="text-[9px] text-muted-foreground">Доверие</div>
                  </div>
                  <div className="text-center bg-surface-2 rounded py-1.5">
                    <div className="text-base font-mono font-black text-foreground">{carrier.rating}</div>
                    <div className="text-[9px] text-muted-foreground">Рейтинг</div>
                  </div>
                  <div className="text-center bg-surface-2 rounded py-1.5">
                    <div className="text-base font-mono font-black text-foreground">{carrier.completedTrips}</div>
                    <div className="text-[9px] text-muted-foreground">Рейсов</div>
                  </div>
                </div>

                <div className="flex flex-wrap gap-1 mb-3">
                  {carrier.truckTypes.slice(0, 3).map(t => (
                    <span key={t} className="text-[9px] px-1.5 py-0.5 bg-surface-3 text-muted-foreground rounded">{t}</span>
                  ))}
                  {carrier.truckTypes.length > 3 && (
                    <span className="text-[9px] px-1.5 py-0.5 bg-surface-3 text-muted-foreground rounded">+{carrier.truckTypes.length - 3}</span>
                  )}
                </div>

                <div className="flex items-center justify-between text-[11px] text-muted-foreground">
                  <div className="flex items-center gap-1">
                    <Star className="w-3 h-3 text-primary fill-primary" />
                    {carrier.successRate}% успешных
                  </div>
                  <ChevronRight className="w-4 h-4 group-hover:text-primary transition-colors" />
                </div>
              </div>
            ))}
          </div>

          {filtered.length === 0 && (
            <div className="card-terminal rounded-lg flex flex-col items-center justify-center py-16 text-center">
              <Truck className="w-8 h-8 text-muted-foreground mb-3" />
              <div className="text-sm text-muted-foreground">Перевозчики не найдены</div>
            </div>
          )}
        </div>
      </main>
    </div>
  );
}
