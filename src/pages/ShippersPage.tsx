import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Search, Shield, Building2, ChevronRight, MapPin } from "lucide-react";
import Header from "@/components/Header";
import { SHIPPERS } from "@/data/index";

export default function ShippersPage() {
  const navigate = useNavigate();
  const [search, setSearch] = useState("");
  const [filterVerified, setFilterVerified] = useState(false);
  const [sortBy, setSortBy] = useState<"trust" | "rating" | "loads">("trust");

  const filtered = SHIPPERS
    .filter(s => {
      if (search && !s.name.toLowerCase().includes(search.toLowerCase())) return false;
      if (filterVerified && !s.verified) return false;
      return true;
    })
    .sort((a, b) => {
      if (sortBy === "trust") return b.trustIndex - a.trustIndex;
      if (sortBy === "rating") return b.rating - a.rating;
      return b.loadsPosted - a.loadsPosted;
    });

  const trustColor = (t: number) => t >= 90 ? "text-success" : t >= 75 ? "text-warning" : "text-muted-foreground";

  return (
    <div className="min-h-screen flex flex-col bg-background">
      <Header />
      <main className="flex-1 overflow-auto">
        <div className="container max-w-[1400px] mx-auto py-4 space-y-4">
          <div>
            <h1 className="text-lg font-bold text-foreground">Заказчики</h1>
            <p className="text-sm text-muted-foreground">{filtered.length} компаний</p>
          </div>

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
              <label className="text-[9px] text-muted-foreground uppercase tracking-wide font-semibold block mb-1">Сортировка</label>
              <select value={sortBy} onChange={e => setSortBy(e.target.value as typeof sortBy)}
                className="w-full bg-surface-2 border border-border rounded px-3 py-1.5 text-sm text-foreground focus:outline-none focus:border-primary appearance-none">
                <option value="trust">Индекс доверия</option>
                <option value="rating">Рейтинг</option>
                <option value="loads">Кол-во грузов</option>
              </select>
            </div>
            <label className="flex items-center gap-1.5 cursor-pointer select-none">
              <input type="checkbox" checked={filterVerified} onChange={e => setFilterVerified(e.target.checked)} className="accent-primary" />
              <span className="text-xs text-foreground">Только верифицированные</span>
            </label>
          </div>

          <div className="grid grid-cols-3 gap-4">
            {filtered.map(shipper => (
              <div key={shipper.id}
                onClick={() => navigate(`/shipper/${shipper.id}`)}
                className="card-terminal rounded-lg p-4 cursor-pointer hover:border-primary/30 border border-transparent transition-all group">
                <div className="flex items-start justify-between mb-3">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 bg-info/20 rounded-full flex items-center justify-center shrink-0">
                      <Building2 className="w-5 h-5 text-info" />
                    </div>
                    <div>
                      <div className="text-sm font-semibold text-foreground leading-tight">{shipper.name}</div>
                      <div className="flex items-center gap-1 mt-0.5">
                        <MapPin className="w-3 h-3 text-muted-foreground" />
                        <span className="text-[11px] text-muted-foreground">{shipper.city}</span>
                      </div>
                    </div>
                  </div>
                  {shipper.verified && <Shield className="w-4 h-4 text-success shrink-0" />}
                </div>

                <div className="grid grid-cols-3 gap-2 mb-3">
                  <div className="text-center bg-surface-2 rounded py-1.5">
                    <div className={`text-base font-mono font-black ${trustColor(shipper.trustIndex)}`}>{shipper.trustIndex}</div>
                    <div className="text-[9px] text-muted-foreground">Доверие</div>
                  </div>
                  <div className="text-center bg-surface-2 rounded py-1.5">
                    <div className="text-base font-mono font-black text-foreground">{shipper.rating}</div>
                    <div className="text-[9px] text-muted-foreground">Рейтинг</div>
                  </div>
                  <div className="text-center bg-surface-2 rounded py-1.5">
                    <div className="text-base font-mono font-black text-foreground">{shipper.loadsPosted}</div>
                    <div className="text-[9px] text-muted-foreground">Грузов</div>
                  </div>
                </div>

                <div className="flex items-center justify-between text-[11px] text-muted-foreground">
                  <span className="px-1.5 py-0.5 bg-surface-3 rounded text-[10px]">{shipper.industry}</span>
                  <ChevronRight className="w-4 h-4 group-hover:text-primary transition-colors" />
                </div>
              </div>
            ))}
          </div>
        </div>
      </main>
    </div>
  );
}
