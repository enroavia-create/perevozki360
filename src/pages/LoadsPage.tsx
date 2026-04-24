import { useState, useMemo } from "react";
import { useNavigate } from "react-router-dom";
import { MapPin, Package, Clock, ChevronRight, Filter, X, Search, Star, AlertTriangle } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import Header from "@/components/Header";
import { LOADS, CargoType } from "@/data/index";
import { useApp } from "@/context/AppContext";
import LoadDrawer from "@/components/LoadDrawer";

const cargoTypes: CargoType[] = ["Тентованный", "Рефрижератор", "Контейнер", "Бортовой", "Изотерм", "Негабарит", "Цистерна"];

export default function LoadsPage() {
  const navigate = useNavigate();
  const { favorites, toggleFavorite, setSelectedLoadId } = useApp();
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [activeLoadId, setActiveLoadId] = useState<number | null>(null);

  const [searchFrom, setSearchFrom] = useState("");
  const [searchTo, setSearchTo] = useState("");
  const [filterType, setFilterType] = useState<CargoType | "">("");
  const [filterWeight, setFilterWeight] = useState("");
  const [filterUrgent, setFilterUrgent] = useState(false);
  const [filterVerified, setFilterVerified] = useState(false);
  const [filterMinRate, setFilterMinRate] = useState("");
  const [filterMaxRate, setFilterMaxRate] = useState("");
  const [page, setPage] = useState(1);
  const PER_PAGE = 25;

  const filtered = useMemo(() => {
    return LOADS.filter(l => {
      if (l.status !== "active" && l.status !== "in_progress") return false;
      if (searchFrom && !l.from.toLowerCase().includes(searchFrom.toLowerCase())) return false;
      if (searchTo && !l.to.toLowerCase().includes(searchTo.toLowerCase())) return false;
      if (filterType && l.type !== filterType) return false;
      if (filterWeight) {
        const maxW = parseInt(filterWeight);
        if (l.weight > maxW) return false;
      }
      if (filterUrgent && !l.isUrgent) return false;
      if (filterVerified && !l.isVerified) return false;
      if (filterMinRate && l.rate < parseInt(filterMinRate)) return false;
      if (filterMaxRate && l.rate > parseInt(filterMaxRate)) return false;
      return true;
    });
  }, [searchFrom, searchTo, filterType, filterWeight, filterUrgent, filterVerified, filterMinRate, filterMaxRate]);

  const totalPages = Math.ceil(filtered.length / PER_PAGE);
  const paged = filtered.slice((page - 1) * PER_PAGE, page * PER_PAGE);

  const resetFilters = () => {
    setSearchFrom(""); setSearchTo(""); setFilterType(""); setFilterWeight("");
    setFilterUrgent(false); setFilterVerified(false); setFilterMinRate(""); setFilterMaxRate("");
    setPage(1);
  };

  const openLoad = (id: number) => {
    setActiveLoadId(id);
    setSelectedLoadId(id);
    setDrawerOpen(true);
  };

  const riskColor = (match: number) => match >= 90 ? "text-success" : match >= 80 ? "text-warning" : "text-muted-foreground";

  return (
    <div className="min-h-screen flex flex-col bg-background">
      <Header />
      <main className="flex-1 overflow-auto">
        <div className="container max-w-[1600px] mx-auto py-4 space-y-4">

          {/* Page title */}
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-lg font-bold text-foreground">Все грузы</h1>
              <p className="text-sm text-muted-foreground">{filtered.length} грузов по фильтрам</p>
            </div>
            <button
              onClick={() => navigate("/load/new")}
              className="px-4 py-2 bg-primary text-primary-foreground rounded text-sm font-semibold hover:bg-primary/90 transition-colors"
            >
              + Разместить груз
            </button>
          </div>

          {/* Filters */}
          <div className="card-terminal rounded-lg px-4 py-3">
            <div className="flex flex-wrap gap-3 items-end">
              <div className="flex-1 min-w-[140px]">
                <label className="text-[9px] text-muted-foreground uppercase tracking-wide font-semibold block mb-1">Откуда</label>
                <div className="relative">
                  <Search className="absolute left-2 top-2 w-3.5 h-3.5 text-muted-foreground" />
                  <input value={searchFrom} onChange={e => { setSearchFrom(e.target.value); setPage(1); }}
                    placeholder="Город"
                    className="w-full bg-surface-2 border border-border rounded pl-7 pr-3 py-1.5 text-sm text-foreground placeholder:text-muted-foreground/50 focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary/30 transition-colors" />
                </div>
              </div>
              <div className="flex-1 min-w-[140px]">
                <label className="text-[9px] text-muted-foreground uppercase tracking-wide font-semibold block mb-1">Куда</label>
                <div className="relative">
                  <Search className="absolute left-2 top-2 w-3.5 h-3.5 text-muted-foreground" />
                  <input value={searchTo} onChange={e => { setSearchTo(e.target.value); setPage(1); }}
                    placeholder="Город"
                    className="w-full bg-surface-2 border border-border rounded pl-7 pr-3 py-1.5 text-sm text-foreground placeholder:text-muted-foreground/50 focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary/30 transition-colors" />
                </div>
              </div>
              <div className="min-w-[150px]">
                <label className="text-[9px] text-muted-foreground uppercase tracking-wide font-semibold block mb-1">Тип ТС</label>
                <select value={filterType} onChange={e => { setFilterType(e.target.value as CargoType | ""); setPage(1); }}
                  className="w-full bg-surface-2 border border-border rounded px-3 py-1.5 text-sm text-foreground focus:outline-none focus:border-primary appearance-none cursor-pointer">
                  <option value="">Любой</option>
                  {cargoTypes.map(t => <option key={t}>{t}</option>)}
                </select>
              </div>
              <div className="min-w-[110px]">
                <label className="text-[9px] text-muted-foreground uppercase tracking-wide font-semibold block mb-1">Макс. вес т</label>
                <input type="number" value={filterWeight} onChange={e => { setFilterWeight(e.target.value); setPage(1); }}
                  placeholder="20"
                  className="w-full bg-surface-2 border border-border rounded px-3 py-1.5 text-sm text-foreground focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary/30 transition-colors" />
              </div>
              <div className="min-w-[100px]">
                <label className="text-[9px] text-muted-foreground uppercase tracking-wide font-semibold block mb-1">Ставка от</label>
                <input type="number" value={filterMinRate} onChange={e => { setFilterMinRate(e.target.value); setPage(1); }}
                  placeholder="₽/км"
                  className="w-full bg-surface-2 border border-border rounded px-3 py-1.5 text-sm text-foreground focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary/30 transition-colors" />
              </div>
              <div className="min-w-[100px]">
                <label className="text-[9px] text-muted-foreground uppercase tracking-wide font-semibold block mb-1">Ставка до</label>
                <input type="number" value={filterMaxRate} onChange={e => { setFilterMaxRate(e.target.value); setPage(1); }}
                  placeholder="₽/км"
                  className="w-full bg-surface-2 border border-border rounded px-3 py-1.5 text-sm text-foreground focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary/30 transition-colors" />
              </div>
              <div className="flex items-center gap-3">
                <label className="flex items-center gap-1.5 cursor-pointer select-none">
                  <input type="checkbox" checked={filterUrgent} onChange={e => { setFilterUrgent(e.target.checked); setPage(1); }}
                    className="accent-primary" />
                  <span className="text-xs text-foreground">Срочные</span>
                </label>
                <label className="flex items-center gap-1.5 cursor-pointer select-none">
                  <input type="checkbox" checked={filterVerified} onChange={e => { setFilterVerified(e.target.checked); setPage(1); }}
                    className="accent-primary" />
                  <span className="text-xs text-foreground">Проверенные</span>
                </label>
              </div>
              <button onClick={resetFilters} className="flex items-center gap-1.5 px-3 py-1.5 border border-border rounded text-xs text-muted-foreground hover:text-foreground hover:border-primary/40 transition-colors">
                <X className="w-3 h-3" /> Сбросить
              </button>
            </div>
          </div>

          {/* Table */}
          <div className="card-terminal rounded-lg overflow-hidden">
            <div className="grid grid-cols-[1fr_1fr_70px_70px_90px_80px_80px_36px] gap-2 px-4 py-2 border-b border-border/40 bg-surface-1">
              {["Откуда → Куда", "Груз / Компания", "Вес т", "Объём м³", "Ставка ₽/км", "Дата", "Match", ""].map(h => (
                <span key={h} className="text-[10px] font-semibold text-muted-foreground uppercase tracking-wide">{h}</span>
              ))}
            </div>

            <div className="divide-y divide-border/30">
              {paged.length === 0 ? (
                <div className="flex flex-col items-center justify-center py-16 text-center">
                  <Filter className="w-8 h-8 text-muted-foreground mb-3" />
                  <div className="text-sm font-medium text-muted-foreground">Нет грузов по фильтрам</div>
                  <button onClick={resetFilters} className="mt-3 text-xs text-primary hover:text-primary/80">Сбросить фильтры</button>
                </div>
              ) : paged.map((item) => (
                <div
                  key={item.id}
                  onClick={() => openLoad(item.id)}
                  className="grid grid-cols-[1fr_1fr_70px_70px_90px_80px_80px_36px] gap-2 px-4 py-2.5 items-center hover:bg-surface-2 transition-colors cursor-pointer group"
                >
                  <div>
                    <div className="flex items-center gap-1 text-sm font-medium text-foreground">
                      <MapPin className="w-3 h-3 text-primary shrink-0" />
                      <span>{item.from}</span>
                      <span className="text-muted-foreground">→</span>
                      <span>{item.to}</span>
                    </div>
                    <div className="flex items-center gap-1 mt-0.5">
                      <span className="text-[11px] text-muted-foreground font-mono">{item.distance} км</span>
                      {item.isNew && <Badge className="text-[9px] px-1 py-0 h-4 bg-success/15 text-success border-success/20 font-mono">NEW</Badge>}
                      {item.isHot && <Badge className="text-[9px] px-1 py-0 h-4 bg-primary/15 text-primary border-primary/20">HOT</Badge>}
                      {item.isUrgent && <Badge className="text-[9px] px-1 py-0 h-4 bg-destructive/15 text-destructive border-destructive/20">СРОЧНО</Badge>}
                    </div>
                  </div>
                  <div>
                    <div className="text-sm text-foreground">{item.company}</div>
                    <div className="text-[11px] text-muted-foreground flex items-center gap-1">
                      <Package className="w-3 h-3" />{item.type}
                      {item.isVerified && <span className="text-success">✓</span>}
                    </div>
                  </div>
                  <div className="text-sm font-mono text-foreground">{item.weight} т</div>
                  <div className="text-sm font-mono text-foreground">{item.volume} м³</div>
                  <div>
                    <div className="text-sm font-mono font-semibold text-primary">{item.rate} ₽/км</div>
                    <div className="text-[11px] text-muted-foreground font-mono">{item.total.toLocaleString("ru-RU")} ₽</div>
                  </div>
                  <div className="flex items-center gap-1 text-[11px] text-muted-foreground font-mono">
                    <Clock className="w-3 h-3" />
                    {item.timeAgo < 60 ? `${item.timeAgo} мин` : item.date}
                  </div>
                  <div className={`text-sm font-mono font-bold ${riskColor(item.match)}`}>{item.match}%</div>
                  <button
                    onClick={e => { e.stopPropagation(); toggleFavorite(item.id); }}
                    className="p-1 rounded hover:bg-surface-3 transition-colors"
                  >
                    <Star className={`w-4 h-4 ${favorites.includes(item.id) ? "fill-primary text-primary" : "text-muted-foreground"}`} />
                  </button>
                </div>
              ))}
            </div>

            {/* Pagination */}
            {totalPages > 1 && (
              <div className="flex items-center justify-between px-4 py-3 border-t border-border bg-surface-1">
                <span className="text-xs text-muted-foreground">
                  {(page - 1) * PER_PAGE + 1}–{Math.min(page * PER_PAGE, filtered.length)} из {filtered.length}
                </span>
                <div className="flex items-center gap-1">
                  <button onClick={() => setPage(p => Math.max(1, p - 1))} disabled={page === 1}
                    className="px-3 py-1 rounded text-xs border border-border text-muted-foreground hover:text-foreground hover:border-primary/40 disabled:opacity-40 transition-colors">
                    ← Назад
                  </button>
                  {Array.from({ length: Math.min(5, totalPages) }, (_, i) => {
                    const p = page <= 3 ? i + 1 : page + i - 2;
                    if (p < 1 || p > totalPages) return null;
                    return (
                      <button key={p} onClick={() => setPage(p)}
                        className={`w-7 h-7 rounded text-xs transition-colors ${page === p ? "bg-primary text-primary-foreground" : "text-muted-foreground hover:text-foreground hover:bg-surface-2"}`}>
                        {p}
                      </button>
                    );
                  })}
                  <button onClick={() => setPage(p => Math.min(totalPages, p + 1))} disabled={page === totalPages}
                    className="px-3 py-1 rounded text-xs border border-border text-muted-foreground hover:text-foreground hover:border-primary/40 disabled:opacity-40 transition-colors">
                    Далее →
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      </main>

      <LoadDrawer
        loadId={activeLoadId}
        open={drawerOpen}
        onClose={() => setDrawerOpen(false)}
      />
    </div>
  );
}
