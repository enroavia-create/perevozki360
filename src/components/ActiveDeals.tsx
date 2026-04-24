import { useState, useEffect } from "react";
import { Activity, DollarSign, Clock, TrendingUp, Handshake } from "lucide-react";

const generateDeal = (id: number) => {
  const routes = [
    "Москва → Казань",
    "Москва → СПб",
    "Нижний Новгород → Екатеринбург",
    "Краснодар → Москва",
    "Самара → Уфа",
    "Екатеринбург → Тюмень",
    "Москва → Ростов",
  ];
  const amounts = [48000, 62000, 115000, 87000, 34000, 51000, 93000, 72000];
  const statuses = ["Согласование", "Подтверждена", "В пути", "Завершена"];
  const statusColors = {
    "Согласование": "text-warning bg-warning/10 border-warning/20",
    "Подтверждена": "text-info bg-info/10 border-info/20",
    "В пути": "text-primary bg-primary/10 border-primary/20",
    "Завершена": "text-success bg-success/10 border-success/20",
  };
  const status = statuses[id % statuses.length];
  const timeAgo = [1, 3, 7, 12, 18, 24, 35][id % 7];
  return {
    id: 5000 + id,
    route: routes[id % routes.length],
    amount: amounts[id % amounts.length],
    status,
    statusColor: statusColors[status as keyof typeof statusColors],
    timeAgo,
  };
};

const INITIAL_DEALS = Array.from({ length: 8 }, (_, i) => generateDeal(i));

const stats = [
  { label: "Сделок сегодня", value: "1 248", change: "+12%", icon: Handshake, positive: true },
  { label: "Оборот сегодня", value: "₽84.2М", change: "+8.3%", icon: DollarSign, positive: true },
  { label: "Среднее время", value: "34 мин", change: "-5%", icon: Clock, positive: true },
  { label: "Активных рейсов", value: "3 412", change: "+2.1%", icon: Activity, positive: true },
];

export default function ActiveDeals() {
  const [deals, setDeals] = useState(INITIAL_DEALS);
  const [flashId, setFlashId] = useState<number | null>(null);

  useEffect(() => {
    const interval = setInterval(() => {
      const newId = Math.floor(Math.random() * 50) + 10;
      const newDeal = generateDeal(newId);
      setFlashId(newDeal.id);
      setDeals(prev => [newDeal, ...prev.slice(0, 7)]);
      setTimeout(() => setFlashId(null), 1200);
    }, 5500);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="space-y-4">
      {/* Stats row */}
      <div className="grid grid-cols-2 gap-3">
        {stats.map((s) => (
          <div key={s.label} className="card-terminal rounded-lg px-4 py-3">
            <div className="flex items-center justify-between">
              <div className="text-[10px] text-muted-foreground uppercase tracking-wide">{s.label}</div>
              <s.icon className="w-3.5 h-3.5 text-primary" />
            </div>
            <div className="mt-1.5 flex items-baseline gap-2">
              <span className="text-xl font-mono font-black text-foreground">{s.value}</span>
              <span className={`text-xs font-mono font-semibold flex items-center gap-0.5 ${s.positive ? "text-success" : "text-destructive"}`}>
                <TrendingUp className="w-3 h-3" />
                {s.change}
              </span>
            </div>
          </div>
        ))}
      </div>

      {/* Live deals */}
      <div className="card-terminal rounded-lg overflow-hidden">
        <div className="flex items-center justify-between px-4 py-3 border-b border-border bg-surface-2">
          <div className="flex items-center gap-2">
            <span className="pulse-dot-orange" />
            <span className="text-sm font-semibold text-foreground">Онлайн-сделки</span>
          </div>
          <span className="text-[10px] text-muted-foreground font-mono">обновляется в реальном времени</span>
        </div>

        <div className="divide-y divide-border/30">
          {deals.map((d) => (
            <div
              key={d.id}
              className={`flex items-center justify-between px-4 py-2.5 hover:bg-surface-2 transition-colors ${
                flashId === d.id ? "bg-primary/8" : ""
              }`}
            >
              <div>
                <div className="text-sm text-foreground font-medium">{d.route}</div>
                <div className="text-[10px] text-muted-foreground font-mono mt-0.5">
                  #{d.id} · {d.timeAgo < 60 ? `${d.timeAgo} мин назад` : ""}
                </div>
              </div>
              <div className="flex items-center gap-3">
                <div className="text-sm font-mono font-bold text-foreground">
                  {d.amount.toLocaleString("ru-RU")} ₽
                </div>
                <span className={`text-[10px] px-2 py-0.5 rounded border font-medium ${d.statusColor}`}>
                  {d.status}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
