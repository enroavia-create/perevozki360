import { useNavigate } from "react-router-dom";
import { Zap, Star, ChevronRight, Brain } from "lucide-react";
import { useApp } from "@/context/AppContext";
import { LOADS } from "@/data/index";

const matches = LOADS.filter(l => l.match >= 85 && l.status === "active").slice(0, 4).map(l => ({
  id: l.id,
  from: l.from,
  to: l.to,
  distance: l.distance,
  type: l.type,
  weight: l.weight,
  rate: l.rate,
  total: l.total,
  company: l.company,
  match: l.match,
  reason: l.match >= 95 ? "Маршрут совпадает на 100%" : l.match >= 90 ? "Подходящий тип ТС" : "Ставка выше рынка",
  tags: [l.isUrgent ? "Срочный" : "", l.isVerified ? "Проверен" : ""].filter(Boolean),
  risk: l.match >= 88 ? "Низкий" : l.match >= 75 ? "Средний" : "Высокий",
}));

const riskStyle: Record<string, string> = {
  "Низкий": "text-success bg-success/10 border-success/20",
  "Средний": "text-warning bg-warning/10 border-warning/20",
  "Высокий": "text-destructive bg-destructive/10 border-destructive/20",
};

export default function SmartMatch() {
  const navigate = useNavigate();
  const { favorites, toggleFavorite } = useApp();

  return (
    <div className="card-terminal rounded-lg overflow-hidden">
      <div className="flex items-center justify-between px-4 py-3 border-b border-border bg-surface-2">
        <div className="flex items-center gap-2">
          <div className="w-6 h-6 rounded bg-primary/20 flex items-center justify-center">
            <Brain className="w-3.5 h-3.5 text-primary" />
          </div>
          <div>
            <div className="text-sm font-semibold text-foreground flex items-center gap-1.5">
              Smart Match
              <span className="px-1.5 py-0.5 text-[9px] bg-primary text-primary-foreground rounded font-bold tracking-wider">AI</span>
            </div>
            <div className="text-[10px] text-muted-foreground">Подбор грузов под ваш профиль</div>
          </div>
        </div>
        <div className="flex items-center gap-1.5 text-[11px] text-muted-foreground">
          <Zap className="w-3 h-3 text-primary" />
          Профиль: Москва, тент 20т
        </div>
      </div>

      <div className="divide-y divide-border/40">
        {matches.map((m) => (
          <div
            key={m.id}
            onClick={() => navigate(`/load/${m.id}`)}
            className="px-4 py-3 hover:bg-surface-2 transition-colors cursor-pointer group"
          >
            <div className="flex items-start justify-between gap-3">
              <div className="shrink-0 text-center">
                <div className={`text-xl font-mono font-black ${m.match >= 90 ? "text-success" : m.match >= 80 ? "text-primary" : "text-muted-foreground"}`}>
                  {m.match}%
                </div>
                <div className="text-[9px] text-muted-foreground uppercase tracking-wide">совпадение</div>
                <div className="w-10 h-1 bg-surface-3 rounded-full mt-1 overflow-hidden">
                  <div className={`h-full rounded-full ${m.match >= 90 ? "bg-success" : m.match >= 80 ? "bg-primary" : "bg-muted-foreground"}`}
                    style={{ width: `${m.match}%` }} />
                </div>
              </div>

              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-1.5 text-sm font-semibold text-foreground">
                  {m.from} <span className="text-primary">→</span> {m.to}
                  <span className="text-muted-foreground font-normal text-xs">({m.distance} км)</span>
                </div>
                <div className="flex flex-wrap items-center gap-2 mt-1">
                  <span className="text-[11px] text-muted-foreground">{m.company}</span>
                  <span className="text-[11px] text-muted-foreground">·</span>
                  <span className="text-[11px] text-muted-foreground">{m.type} {m.weight}т</span>
                  <span className="text-[11px] text-muted-foreground">·</span>
                  <span className="text-[11px] font-mono font-semibold text-primary">{m.rate} ₽/км</span>
                </div>
                <div className="flex items-center gap-2 mt-1.5">
                  <div className="flex items-center gap-1 text-[10px] text-muted-foreground">
                    <Star className="w-3 h-3 text-primary fill-primary" />
                    {m.reason}
                  </div>
                  {m.tags.map(tag => (
                    <span key={tag} className="text-[9px] px-1.5 py-0.5 bg-info/10 text-info rounded border border-info/20">{tag}</span>
                  ))}
                </div>
              </div>

              <div className="shrink-0 text-right">
                <div className="text-sm font-mono font-bold text-foreground">{m.total.toLocaleString("ru-RU")} ₽</div>
                <div className={`text-[10px] px-1.5 py-0.5 rounded border mt-1 ${riskStyle[m.risk]}`}>Риск: {m.risk}</div>
                <button
                  onClick={e => { e.stopPropagation(); toggleFavorite(m.id); }}
                  className="mt-1.5 flex items-center gap-1 text-[10px] text-muted-foreground hover:text-primary transition-colors ml-auto"
                >
                  <Star className={`w-3 h-3 ${favorites.includes(m.id) ? "fill-primary text-primary" : ""}`} />
                  {favorites.includes(m.id) ? "В избранном" : "Сохранить"}
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className="px-4 py-2 border-t border-border bg-surface-1">
        <button onClick={() => navigate("/loads")} className="w-full text-center text-xs text-primary hover:text-primary/80 font-medium py-1">
          Показать все рекомендации →
        </button>
      </div>
    </div>
  );
}
