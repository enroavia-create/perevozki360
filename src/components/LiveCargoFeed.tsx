import { useState, useEffect } from "react";
import { MapPin, Package, Clock, ChevronRight, Zap, Star } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { useApp } from "@/context/AppContext";
import LoadDrawer from "@/components/LoadDrawer";
import { LOADS } from "@/data/index";

const INITIAL_ITEMS = LOADS.filter(l => l.status === "active").slice(0, 15);

export default function LiveCargoFeed() {
  const { favorites, toggleFavorite } = useApp();
  const [items, setItems] = useState(INITIAL_ITEMS);
  const [filter, setFilter] = useState("all");
  const [newItemId, setNewItemId] = useState<number | null>(null);
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [selectedId, setSelectedId] = useState<number | null>(null);

  useEffect(() => {
    const interval = setInterval(() => {
      const pool = LOADS.filter(l => l.status === "active");
      const newItem = pool[Math.floor(Math.random() * pool.length)];
      setNewItemId(newItem.id);
      setItems(prev => [newItem, ...prev.slice(0, 14)]);
      setTimeout(() => setNewItemId(null), 1500);
    }, 4000);
    return () => clearInterval(interval);
  }, []);

  const filtered = filter === "all" ? items : filter === "hot" ? items.filter(i => i.isHot) : items.filter(i => i.match >= 85);

  const riskColor = (match: number) => {
    if (match >= 90) return "text-success";
    if (match >= 80) return "text-warning";
    return "text-muted-foreground";
  };

  const handleRowClick = (id: number) => {
    setSelectedId(id);
    setDrawerOpen(true);
  };

  return (
    <>
      <div className="card-terminal rounded-lg overflow-hidden">
        {/* Header */}
        <div className="flex items-center justify-between px-4 py-3 border-b border-border bg-surface-2">
          <div className="flex items-center gap-2">
            <span className="pulse-dot" />
            <span className="text-sm font-semibold text-foreground">Live-лента грузов</span>
            <span className="text-xs text-muted-foreground font-mono">{items.length} активных</span>
          </div>
          <div className="flex gap-1">
            {["all", "hot", "match"].map(f => (
              <button
                key={f}
                onClick={() => setFilter(f)}
                className={`px-3 py-1 text-xs rounded font-medium transition-colors ${
                  filter === f
                    ? "bg-primary text-primary-foreground"
                    : "text-muted-foreground hover:text-foreground hover:bg-surface-3"
                }`}
              >
                {f === "all" ? "Все" : f === "hot" ? "🔥 Горячие" : "AI Match"}
              </button>
            ))}
          </div>
        </div>

        {/* Table Header */}
        <div className="grid grid-cols-[1fr_1fr_70px_70px_90px_80px_80px_36px] gap-2 px-4 py-2 border-b border-border/40 bg-surface-1">
          {["Откуда → Куда", "Груз / Тип", "Вес т", "Объём м³", "Ставка ₽/км", "Дата", "Match", ""].map(h => (
            <span key={h} className="text-[10px] font-semibold text-muted-foreground uppercase tracking-wide">{h}</span>
          ))}
        </div>

        {/* Rows */}
        <div className="divide-y divide-border/30 max-h-[480px] overflow-y-auto">
          {filtered.map((item) => (
            <div
              key={item.id}
              onClick={() => handleRowClick(item.id)}
              className={`grid grid-cols-[1fr_1fr_70px_70px_90px_80px_80px_36px] gap-2 px-4 py-2.5 items-center hover:bg-surface-2 transition-colors cursor-pointer ${
                newItemId === item.id ? "bg-primary/8 animate-pulse" : ""
              }`}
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

              <div className="flex items-center gap-1">
                <div className={`text-sm font-mono font-bold ${riskColor(item.match)}`}>{item.match}%</div>
                <ChevronRight className="w-3 h-3 text-muted-foreground" />
              </div>

              <button
                onClick={e => { e.stopPropagation(); toggleFavorite(item.id); }}
                className="p-1 rounded hover:bg-surface-3 transition-colors"
              >
                <Star className={`w-4 h-4 ${favorites.includes(item.id) ? "fill-primary text-primary" : "text-muted-foreground"}`} />
              </button>
            </div>
          ))}
        </div>

        {/* Footer */}
        <div className="px-4 py-2 border-t border-border bg-surface-1 flex items-center justify-between">
          <span className="text-[11px] text-muted-foreground">Обновляется автоматически каждые 4 сек</span>
          <a href="/loads" className="flex items-center gap-1 text-xs text-primary hover:text-primary/80 font-medium">
            <Zap className="w-3 h-3" />
            Показать все {LOADS.filter(l => l.status === "active").length} грузов
          </a>
        </div>
      </div>

      <LoadDrawer
        loadId={selectedId}
        open={drawerOpen}
        onClose={() => setDrawerOpen(false)}
      />
    </>
  );
}
