import { useState } from "react";
import { TrendingUp, TrendingDown, Minus, BarChart2 } from "lucide-react";
import { LineChart, Line, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid } from "recharts";

const directions = [
  {
    from: "Москва",
    to: "Санкт-Петербург",
    rate: 58,
    change: +2.1,
    volume: 342,
    data: [52, 54, 53, 56, 55, 57, 58],
  },
  {
    from: "Москва",
    to: "Казань",
    rate: 63,
    change: +4.2,
    volume: 218,
    data: [58, 59, 60, 61, 60, 62, 63],
  },
  {
    from: "Екатеринбург",
    to: "Москва",
    rate: 71,
    change: -1.4,
    volume: 187,
    data: [75, 74, 73, 72, 72, 71, 71],
  },
  {
    from: "Новосибирск",
    to: "Екатеринбург",
    rate: 82,
    change: +3.8,
    volume: 134,
    data: [76, 77, 78, 79, 80, 81, 82],
  },
  {
    from: "Краснодар",
    to: "Москва",
    rate: 67,
    change: +0.6,
    volume: 205,
    data: [65, 65, 66, 66, 67, 67, 67],
  },
  {
    from: "Ростов-на-Дону",
    to: "Москва",
    rate: 69,
    change: -2.8,
    volume: 156,
    data: [73, 73, 72, 71, 70, 70, 69],
  },
];

const DAYS = ["Пн", "Вт", "Ср", "Чт", "Пт", "Сб", "Вс"];

const CustomTooltip = ({ active, payload, label }: any) => {
  if (active && payload && payload.length) {
    return (
      <div className="card-terminal rounded px-3 py-2 text-xs">
        <div className="text-muted-foreground">{label}</div>
        <div className="text-primary font-mono font-bold">{payload[0].value} ₽/км</div>
      </div>
    );
  }
  return null;
};

export default function MarketIndex() {
  const [selected, setSelected] = useState(0);
  const dir = directions[selected];
  const chartData = dir.data.map((v, i) => ({ day: DAYS[i], rate: v }));

  return (
    <div className="card-terminal rounded-lg overflow-hidden">
      {/* Header */}
      <div className="flex items-center justify-between px-4 py-3 border-b border-border bg-surface-2">
        <div className="flex items-center gap-2">
          <BarChart2 className="w-4 h-4 text-primary" />
          <span className="text-sm font-semibold text-foreground">Индекс рынка</span>
          <span className="text-xs text-muted-foreground">ставки по направлениям</span>
        </div>
        <div className="text-xs text-muted-foreground font-mono">7 дней</div>
      </div>

      <div className="flex">
        {/* Left: direction list */}
        <div className="w-[280px] shrink-0 border-r border-border divide-y divide-border/40">
          {directions.map((d, i) => (
            <button
              key={i}
              onClick={() => setSelected(i)}
              className={`w-full text-left px-3 py-2.5 transition-colors hover:bg-surface-2 ${
                selected === i ? "bg-primary/10 border-l-2 border-primary" : ""
              }`}
            >
              <div className="flex items-center justify-between">
                <div className="text-xs font-medium text-foreground truncate">
                  {d.from} → {d.to}
                </div>
                <div className={`flex items-center gap-0.5 text-xs font-mono font-bold ${
                  d.change > 0 ? "text-success" : d.change < 0 ? "text-destructive" : "text-muted-foreground"
                }`}>
                  {d.change > 0 ? <TrendingUp className="w-3 h-3" /> : d.change < 0 ? <TrendingDown className="w-3 h-3" /> : <Minus className="w-3 h-3" />}
                  {d.change > 0 ? "+" : ""}{d.change}%
                </div>
              </div>
              <div className="flex items-center justify-between mt-0.5">
                <div className="text-[11px] font-mono text-primary font-semibold">{d.rate} ₽/км</div>
                <div className="text-[10px] text-muted-foreground">{d.volume} рейсов/нед</div>
              </div>
            </button>
          ))}
        </div>

        {/* Right: chart + stats */}
        <div className="flex-1 p-4">
          {/* Direction header */}
          <div className="mb-4">
            <div className="text-base font-bold text-foreground">
              {dir.from} <span className="text-primary">→</span> {dir.to}
            </div>
            <div className="flex items-baseline gap-3 mt-1">
              <span className="text-2xl font-mono font-bold text-primary">{dir.rate} ₽/км</span>
              <span className={`flex items-center gap-1 text-sm font-mono font-semibold ${
                dir.change > 0 ? "text-success" : "text-destructive"
              }`}>
                {dir.change > 0 ? <TrendingUp className="w-4 h-4" /> : <TrendingDown className="w-4 h-4" />}
                {dir.change > 0 ? "+" : ""}{dir.change}% за 7 дней
              </span>
            </div>
          </div>

          {/* Chart */}
          <ResponsiveContainer width="100%" height={160}>
            <LineChart data={chartData}>
              <CartesianGrid strokeDasharray="3 3" stroke="hsl(222 15% 16%)" />
              <XAxis
                dataKey="day"
                tick={{ fontSize: 10, fill: "hsl(210 10% 45%)" }}
                axisLine={false}
                tickLine={false}
              />
              <YAxis
                tick={{ fontSize: 10, fill: "hsl(210 10% 45%)", fontFamily: "JetBrains Mono" }}
                axisLine={false}
                tickLine={false}
                domain={['dataMin - 3', 'dataMax + 3']}
                tickFormatter={(v) => `${v}`}
              />
              <Tooltip content={<CustomTooltip />} />
              <Line
                type="monotone"
                dataKey="rate"
                stroke="hsl(28 91% 52%)"
                strokeWidth={2}
                dot={{ fill: "hsl(28 91% 52%)", r: 3 }}
                activeDot={{ r: 5, fill: "hsl(28 91% 52%)" }}
              />
            </LineChart>
          </ResponsiveContainer>

          {/* Stats row */}
          <div className="grid grid-cols-3 gap-3 mt-3">
            {[
              { label: "Мин за 7 дней", value: `${Math.min(...dir.data)} ₽/км` },
              { label: "Макс за 7 дней", value: `${Math.max(...dir.data)} ₽/км` },
              { label: "Рейсов в неделю", value: dir.volume.toString() },
            ].map(s => (
              <div key={s.label} className="bg-surface-2 rounded px-3 py-2">
                <div className="text-[10px] text-muted-foreground">{s.label}</div>
                <div className="text-sm font-mono font-bold text-foreground mt-0.5">{s.value}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
