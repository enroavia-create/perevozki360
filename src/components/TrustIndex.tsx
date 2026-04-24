import { Shield, Star, Clock, CheckCircle, XCircle, AlertTriangle } from "lucide-react";

const companies = [
  {
    name: "ТК Меркурий",
    trust: 94,
    completed: 98.2,
    avgConfirm: "12 мин",
    cancelRate: 0.8,
    disputes: 1,
    rating: 4.9,
    trips: 1842,
    tier: "gold",
  },
  {
    name: "Логистик Про",
    trust: 87,
    completed: 96.4,
    avgConfirm: "24 мин",
    cancelRate: 1.9,
    disputes: 3,
    rating: 4.7,
    trips: 987,
    tier: "silver",
  },
  {
    name: "РусТранс",
    trust: 78,
    completed: 94.1,
    avgConfirm: "38 мин",
    cancelRate: 3.2,
    disputes: 7,
    rating: 4.4,
    trips: 634,
    tier: "silver",
  },
  {
    name: "Авто-Карго",
    trust: 61,
    completed: 91.3,
    avgConfirm: "55 мин",
    cancelRate: 5.7,
    disputes: 12,
    rating: 4.0,
    trips: 312,
    tier: "bronze",
  },
  {
    name: "СпедМото",
    trust: 43,
    completed: 84.7,
    avgConfirm: "1.8 ч",
    cancelRate: 9.4,
    disputes: 21,
    rating: 3.5,
    trips: 156,
    tier: "none",
  },
];

const tierConfig = {
  gold: { label: "Золото", class: "text-yellow-400 bg-yellow-400/10 border-yellow-400/20" },
  silver: { label: "Серебро", class: "text-slate-300 bg-slate-300/10 border-slate-300/20" },
  bronze: { label: "Бронза", class: "text-orange-700 bg-orange-700/10 border-orange-700/20" },
  none: { label: "Базовый", class: "text-muted-foreground bg-surface-3 border-border" },
};

const trustColor = (trust: number) => {
  if (trust >= 85) return "text-success";
  if (trust >= 65) return "text-warning";
  return "text-destructive";
};

const trustBg = (trust: number) => {
  if (trust >= 85) return "bg-success";
  if (trust >= 65) return "bg-warning";
  return "bg-destructive";
};

export default function TrustIndex() {
  return (
    <div className="card-terminal rounded-lg overflow-hidden">
      {/* Header */}
      <div className="flex items-center justify-between px-4 py-3 border-b border-border bg-surface-2">
        <div className="flex items-center gap-2">
          <Shield className="w-4 h-4 text-primary" />
          <span className="text-sm font-semibold text-foreground">Индекс доверия</span>
          <span className="text-xs text-muted-foreground">рейтинг компаний</span>
        </div>
        <button className="text-xs text-primary hover:text-primary/80 font-medium">
          Все компании →
        </button>
      </div>

      {/* Table */}
      <div>
        {/* Header row */}
        <div className="grid grid-cols-[2fr_80px_80px_90px_80px_70px] gap-2 px-4 py-2 border-b border-border/40 bg-surface-1">
          {["Компания", "Доверие", "Выполнено", "Подтверждение", "Отмены", "Споры"].map(h => (
            <span key={h} className="text-[10px] font-semibold text-muted-foreground uppercase tracking-wide">{h}</span>
          ))}
        </div>

        {companies.map((c, i) => {
          const tier = tierConfig[c.tier as keyof typeof tierConfig];
          return (
            <div
              key={i}
              className="grid grid-cols-[2fr_80px_80px_90px_80px_70px] gap-2 px-4 py-3 border-b border-border/30 last:border-0 hover:bg-surface-2 transition-colors cursor-pointer items-center"
            >
              {/* Company */}
              <div>
                <div className="flex items-center gap-2">
                  <span className="text-sm font-medium text-foreground">{c.name}</span>
                  <span className={`text-[9px] px-1.5 py-0.5 rounded border font-medium ${tier.class}`}>
                    {tier.label}
                  </span>
                </div>
                <div className="flex items-center gap-2 mt-0.5">
                  <div className="flex items-center gap-0.5">
                    {Array.from({ length: 5 }).map((_, j) => (
                      <Star
                        key={j}
                        className={`w-2.5 h-2.5 ${j < Math.floor(c.rating) ? "text-warning fill-warning" : "text-muted-foreground"}`}
                      />
                    ))}
                  </div>
                  <span className="text-[10px] text-muted-foreground">{c.rating} · {c.trips.toLocaleString("ru-RU")} рейсов</span>
                </div>
              </div>

              {/* Trust score */}
              <div>
                <div className={`text-base font-mono font-black ${trustColor(c.trust)}`}>
                  {c.trust}
                </div>
                <div className="w-full bg-surface-3 rounded-full h-1 mt-1">
                  <div
                    className={`h-1 rounded-full ${trustBg(c.trust)}`}
                    style={{ width: `${c.trust}%` }}
                  />
                </div>
              </div>

              {/* Completed */}
              <div>
                <div className="flex items-center gap-1 text-sm font-mono">
                  <CheckCircle className="w-3 h-3 text-success" />
                  <span className="text-foreground">{c.completed}%</span>
                </div>
              </div>

              {/* Avg confirm */}
              <div className="flex items-center gap-1 text-sm font-mono text-foreground">
                <Clock className="w-3 h-3 text-muted-foreground" />
                {c.avgConfirm}
              </div>

              {/* Cancel rate */}
              <div className={`flex items-center gap-1 text-sm font-mono ${c.cancelRate > 5 ? "text-destructive" : c.cancelRate > 2 ? "text-warning" : "text-muted-foreground"}`}>
                <XCircle className="w-3 h-3" />
                {c.cancelRate}%
              </div>

              {/* Disputes */}
              <div className={`flex items-center gap-1 text-sm font-mono ${c.disputes > 10 ? "text-destructive" : c.disputes > 5 ? "text-warning" : "text-muted-foreground"}`}>
                {c.disputes > 5 && <AlertTriangle className="w-3 h-3" />}
                {c.disputes}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
