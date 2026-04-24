import { useState } from "react";
import { BarChart2, TrendingUp, TrendingDown, Activity, DollarSign, Truck, Package } from "lucide-react";
import { LineChart, Line, BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid, PieChart, Pie, Cell } from "recharts";
import Header from "@/components/Header";
import { LOADS, CARRIERS, DEALS } from "@/data/index";

const months = ["Янв", "Фев", "Мар", "Апр", "Май", "Июн", "Июл", "Авг", "Сен", "Окт", "Ноя", "Дек"];
const volumeData = months.map((m, i) => ({ month: m, volume: Math.round(800 + Math.sin(i / 2) * 200 + i * 50) }));
const rateData = months.map((m, i) => ({ month: m, rate: Math.round(58 + Math.sin(i / 3) * 8 + i * 0.5) }));

const directionData = [
  { route: "МСК→СПб", volume: 342, rate: 58, change: 2.1 },
  { route: "МСК→Казань", volume: 218, rate: 63, change: 4.2 },
  { route: "ЕКБ→МСК", volume: 187, rate: 71, change: -1.4 },
  { route: "НСК→ЕКБ", volume: 134, rate: 82, change: 3.8 },
  { route: "КРД→МСК", volume: 205, rate: 67, change: 0.6 },
];

const typeData = [
  { name: "Тентованный", value: 38, color: "hsl(28 91% 52%)" },
  { name: "Рефрижератор", value: 22, color: "hsl(210 90% 54%)" },
  { name: "Контейнер", value: 18, color: "hsl(142 71% 45%)" },
  { name: "Бортовой", value: 12, color: "hsl(38 92% 50%)" },
  { name: "Прочее", value: 10, color: "hsl(222 15% 40%)" },
];

const CustomTooltip = ({ active, payload, label }: any) => {
  if (active && payload && payload.length) {
    return (
      <div className="card-terminal rounded px-3 py-2 text-xs border border-border">
        <div className="text-muted-foreground">{label}</div>
        {payload.map((p: any) => (
          <div key={p.dataKey} className="font-mono font-bold" style={{ color: p.color }}>{p.value}</div>
        ))}
      </div>
    );
  }
  return null;
};

export default function AnalyticsPage() {
  const [period, setPeriod] = useState<"month" | "quarter" | "year">("month");

  const totalLoads = LOADS.length;
  const activeLoads = LOADS.filter(l => l.status === "active").length;
  const completedDeals = DEALS.filter(d => d.status === "Завершена").length;
  const avgRate = Math.round(LOADS.reduce((s, l) => s + l.rate, 0) / LOADS.length);

  return (
    <div className="min-h-screen flex flex-col bg-background">
      <Header />
      <main className="flex-1 overflow-auto">
        <div className="container max-w-[1400px] mx-auto py-4 space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-lg font-bold text-foreground">Аналитика рынка</h1>
              <p className="text-sm text-muted-foreground">Индексы, динамика, прогнозы</p>
            </div>
            <div className="flex gap-1">
              {(["month", "quarter", "year"] as const).map(p => (
                <button key={p} onClick={() => setPeriod(p)}
                  className={`px-3 py-1.5 rounded text-xs font-medium transition-colors ${period === p ? "bg-primary text-primary-foreground" : "text-muted-foreground hover:text-foreground hover:bg-surface-2"}`}>
                  {p === "month" ? "Месяц" : p === "quarter" ? "Квартал" : "Год"}
                </button>
              ))}
            </div>
          </div>

          {/* KPI Row */}
          <div className="grid grid-cols-4 gap-4">
            {[
              { label: "Всего грузов", value: totalLoads.toLocaleString("ru-RU"), change: "+12%", icon: Package, positive: true },
              { label: "Активных", value: activeLoads.toString(), change: "+8%", icon: Activity, positive: true },
              { label: "Завершённых сделок", value: completedDeals.toString(), change: "+15%", icon: Truck, positive: true },
              { label: "Средняя ставка", value: `${avgRate} ₽/км`, change: "+3.2%", icon: DollarSign, positive: true },
            ].map(({ label, value, change, icon: Icon, positive }) => (
              <div key={label} className="card-terminal rounded-lg p-4">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-[10px] text-muted-foreground uppercase tracking-wide">{label}</span>
                  <Icon className="w-3.5 h-3.5 text-primary" />
                </div>
                <div className="text-2xl font-mono font-black text-foreground">{value}</div>
                <div className={`text-xs font-mono font-semibold flex items-center gap-0.5 mt-1 ${positive ? "text-success" : "text-destructive"}`}>
                  <TrendingUp className="w-3 h-3" /> {change}
                </div>
              </div>
            ))}
          </div>

          {/* Charts row 1 */}
          <div className="grid grid-cols-2 gap-4">
            <div className="card-terminal rounded-lg overflow-hidden">
              <div className="flex items-center gap-2 px-4 py-3 border-b border-border bg-surface-2">
                <BarChart2 className="w-4 h-4 text-primary" />
                <span className="text-sm font-semibold text-foreground">Объём грузов</span>
                <span className="text-xs text-muted-foreground">рейсов/нед</span>
              </div>
              <div className="p-4">
                <ResponsiveContainer width="100%" height={200}>
                  <BarChart data={volumeData}>
                    <CartesianGrid strokeDasharray="3 3" stroke="hsl(222 15% 16%)" />
                    <XAxis dataKey="month" tick={{ fontSize: 10, fill: "hsl(210 10% 45%)" }} axisLine={false} tickLine={false} />
                    <YAxis tick={{ fontSize: 10, fill: "hsl(210 10% 45%)", fontFamily: "JetBrains Mono" }} axisLine={false} tickLine={false} />
                    <Tooltip content={<CustomTooltip />} />
                    <Bar dataKey="volume" fill="hsl(28 91% 52%)" radius={[2, 2, 0, 0]} />
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </div>

            <div className="card-terminal rounded-lg overflow-hidden">
              <div className="flex items-center gap-2 px-4 py-3 border-b border-border bg-surface-2">
                <TrendingUp className="w-4 h-4 text-primary" />
                <span className="text-sm font-semibold text-foreground">Средняя ставка</span>
                <span className="text-xs text-muted-foreground">₽/км</span>
              </div>
              <div className="p-4">
                <ResponsiveContainer width="100%" height={200}>
                  <LineChart data={rateData}>
                    <CartesianGrid strokeDasharray="3 3" stroke="hsl(222 15% 16%)" />
                    <XAxis dataKey="month" tick={{ fontSize: 10, fill: "hsl(210 10% 45%)" }} axisLine={false} tickLine={false} />
                    <YAxis tick={{ fontSize: 10, fill: "hsl(210 10% 45%)", fontFamily: "JetBrains Mono" }} axisLine={false} tickLine={false} domain={["dataMin - 5", "dataMax + 5"]} />
                    <Tooltip content={<CustomTooltip />} />
                    <Line type="monotone" dataKey="rate" stroke="hsl(28 91% 52%)" strokeWidth={2} dot={false} />
                  </LineChart>
                </ResponsiveContainer>
              </div>
            </div>
          </div>

          {/* Directions + Types */}
          <div className="grid grid-cols-[1fr_340px] gap-4">
            <div className="card-terminal rounded-lg overflow-hidden">
              <div className="flex items-center gap-2 px-4 py-3 border-b border-border bg-surface-2">
                <Activity className="w-4 h-4 text-primary" />
                <span className="text-sm font-semibold text-foreground">Топ направлений</span>
              </div>
              <div className="divide-y divide-border/30">
                {directionData.map(d => (
                  <div key={d.route} className="flex items-center justify-between px-4 py-3 hover:bg-surface-2 transition-colors">
                    <div>
                      <div className="text-sm font-medium text-foreground">{d.route}</div>
                      <div className="text-[11px] text-muted-foreground">{d.volume} рейсов/нед</div>
                    </div>
                    <div className="flex items-center gap-4">
                      <div className="text-sm font-mono font-semibold text-primary">{d.rate} ₽/км</div>
                      <div className={`flex items-center gap-0.5 text-sm font-mono font-semibold ${d.change >= 0 ? "text-success" : "text-destructive"}`}>
                        {d.change >= 0 ? <TrendingUp className="w-3 h-3" /> : <TrendingDown className="w-3 h-3" />}
                        {d.change >= 0 ? "+" : ""}{d.change}%
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="card-terminal rounded-lg overflow-hidden">
              <div className="flex items-center gap-2 px-4 py-3 border-b border-border bg-surface-2">
                <Truck className="w-4 h-4 text-primary" />
                <span className="text-sm font-semibold text-foreground">По типу ТС</span>
              </div>
              <div className="p-4">
                <ResponsiveContainer width="100%" height={180}>
                  <PieChart>
                    <Pie data={typeData} dataKey="value" cx="50%" cy="50%" outerRadius={80} innerRadius={40}>
                      {typeData.map((entry, idx) => (
                        <Cell key={idx} fill={entry.color} />
                      ))}
                    </Pie>
                    <Tooltip formatter={(value: number) => [`${value}%`, ""]} />
                  </PieChart>
                </ResponsiveContainer>
                <div className="space-y-1.5 mt-2">
                  {typeData.map(t => (
                    <div key={t.name} className="flex items-center justify-between text-xs">
                      <div className="flex items-center gap-2">
                        <div className="w-2.5 h-2.5 rounded-full" style={{ background: t.color }} />
                        <span className="text-muted-foreground">{t.name}</span>
                      </div>
                      <span className="font-mono text-foreground">{t.value}%</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
