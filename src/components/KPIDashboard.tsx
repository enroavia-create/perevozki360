import { TrendingUp, Award, Truck, DollarSign, Target, Clock } from "lucide-react";
import { RadarChart, PolarGrid, PolarAngleAxis, Radar, ResponsiveContainer } from "recharts";

const carrierKPIs = [
  { label: "Доход за месяц", value: "₽ 1 284 000", sub: "+18.4% к пр. мес.", icon: DollarSign, color: "text-success" },
  { label: "Средний доход/рейс", value: "₽ 64 200", sub: "Рост: +6.3%", icon: TrendingUp, color: "text-primary" },
  { label: "Загрузка ТС", value: "87%", sub: "Выше среднего на 12%", icon: Truck, color: "text-info" },
  { label: "Рейсов за месяц", value: "20", sub: "Цель: 22 рейса", icon: Target, color: "text-warning" },
  { label: "Средняя маржа", value: "23%", sub: "Норма: 18-25%", icon: Award, color: "text-success" },
  { label: "Ср. простой", value: "1.4 дня", sub: "Снижение на 0.3 дня", icon: Clock, color: "text-muted-foreground" },
];

const shipperKPIs = [
  { label: "Закрыто грузов", value: "142", sub: "+23 к пр. мес.", icon: Target, color: "text-success" },
  { label: "Ср. время закрытия", value: "2.8 ч", sub: "Снижение на 34%", icon: Clock, color: "text-info" },
  { label: "Средняя экономия", value: "₽ 8 400", sub: "на каждом грузе", icon: DollarSign, color: "text-primary" },
  { label: "Ср. срок доставки", value: "2.3 дня", sub: "Улучшение на 0.5 дня", icon: Truck, color: "text-warning" },
  { label: "Надёж. партнёры", value: "18", sub: "из 23 компаний", icon: Award, color: "text-success" },
  { label: "Оборот логистики", value: "₽ 18.4 М", sub: "за текущий месяц", icon: TrendingUp, color: "text-primary" },
];

const radarData = [
  { subject: "Доход", A: 88, B: 70 },
  { subject: "Скорость", A: 72, B: 90 },
  { subject: "Надёжность", A: 94, B: 75 },
  { subject: "Загрузка", A: 87, B: 60 },
  { subject: "Маржа", A: 76, B: 80 },
  { subject: "Рейтинг", A: 92, B: 85 },
];

export default function KPIDashboard() {
  return (
    <div className="card-terminal rounded-lg overflow-hidden">
      {/* Header */}
      <div className="flex items-center justify-between px-4 py-3 border-b border-border bg-surface-2">
        <div className="flex items-center gap-2">
          <Award className="w-4 h-4 text-primary" />
          <span className="text-sm font-semibold text-foreground">KPI-кабинет</span>
          <span className="text-xs text-muted-foreground">Февраль 2025</span>
        </div>
        <div className="flex gap-1">
          {["Перевозчик", "Заказчик"].map((t, i) => (
            <button
              key={t}
              className={`px-3 py-1 text-[11px] rounded font-medium transition-colors ${
                i === 0
                  ? "bg-primary text-primary-foreground"
                  : "text-muted-foreground hover:text-foreground hover:bg-surface-3"
              }`}
            >
              {t}
            </button>
          ))}
        </div>
      </div>

      <div className="flex gap-0">
        {/* KPI grid */}
        <div className="flex-1 grid grid-cols-2 gap-0 divide-x divide-y divide-border/40 border-r border-border">
          {carrierKPIs.map((k) => (
            <div key={k.label} className="px-4 py-3 hover:bg-surface-2 transition-colors">
              <div className="flex items-center gap-1.5 mb-1">
                <k.icon className={`w-3.5 h-3.5 ${k.color}`} />
                <span className="text-[10px] text-muted-foreground uppercase tracking-wide">{k.label}</span>
              </div>
              <div className={`text-lg font-mono font-black ${k.color}`}>{k.value}</div>
              <div className="text-[10px] text-muted-foreground mt-0.5">{k.sub}</div>
            </div>
          ))}
        </div>

        {/* Radar chart */}
        <div className="w-[200px] shrink-0 flex flex-col items-center justify-center p-3">
          <div className="text-[10px] text-muted-foreground uppercase tracking-wide mb-2 text-center">
            Эффективность
          </div>
          <ResponsiveContainer width="100%" height={150}>
            <RadarChart data={radarData}>
              <PolarGrid stroke="hsl(222 15% 16%)" />
              <PolarAngleAxis
                dataKey="subject"
                tick={{ fontSize: 8, fill: "hsl(210 10% 45%)" }}
              />
              <Radar
                name="Вы"
                dataKey="A"
                stroke="hsl(28 91% 52%)"
                fill="hsl(28 91% 52%)"
                fillOpacity={0.2}
                strokeWidth={1.5}
              />
              <Radar
                name="Рынок"
                dataKey="B"
                stroke="hsl(210 90% 54%)"
                fill="hsl(210 90% 54%)"
                fillOpacity={0.1}
                strokeWidth={1}
              />
            </RadarChart>
          </ResponsiveContainer>
          <div className="flex gap-3 mt-1">
            <div className="flex items-center gap-1 text-[9px] text-muted-foreground">
              <div className="w-2 h-0.5 bg-primary rounded" />
              Вы
            </div>
            <div className="flex items-center gap-1 text-[9px] text-muted-foreground">
              <div className="w-2 h-0.5 bg-info rounded" />
              Рынок
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
