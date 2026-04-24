import { useState } from "react";
import { Map, Activity } from "lucide-react";

// Regions with logistics data
const regions = [
  { id: "msk", name: "Москва", x: 47, y: 38, activity: 98, growth: 5.2, volume: 1842 },
  { id: "spb", name: "СПб", x: 34, y: 18, activity: 84, growth: 3.1, volume: 987 },
  { id: "kzn", name: "Казань", x: 61, y: 36, activity: 72, growth: 4.8, volume: 634 },
  { id: "ekb", name: "Екатеринбург", x: 73, y: 32, activity: 68, growth: 2.9, volume: 521 },
  { id: "nsk", name: "Новосибирск", x: 85, y: 33, activity: 55, growth: 6.1, volume: 412 },
  { id: "krd", name: "Краснодар", x: 46, y: 58, activity: 61, growth: 3.4, volume: 389 },
  { id: "rnd", name: "Ростов", x: 49, y: 57, activity: 58, growth: -0.8, volume: 312 },
  { id: "smr", name: "Самара", x: 64, y: 44, activity: 53, growth: 1.9, volume: 289 },
  { id: "chb", name: "Челябинск", x: 74, y: 38, activity: 49, growth: 2.2, volume: 241 },
  { id: "nng", name: "Нижний Новгород", x: 57, y: 33, activity: 66, growth: 3.7, volume: 478 },
  { id: "krs", name: "Красноярск", x: 91, y: 31, activity: 38, growth: 7.3, volume: 198 },
  { id: "ufa", name: "Уфа", x: 68, y: 40, activity: 47, growth: 1.5, volume: 218 },
  { id: "vld", name: "Владивосток", x: 97, y: 44, activity: 32, growth: 8.9, volume: 156 },
  { id: "vgd", name: "Волгоград", x: 55, y: 53, activity: 44, growth: 0.4, volume: 187 },
  { id: "perm", name: "Пермь", x: 68, y: 28, activity: 42, growth: 2.1, volume: 198 },
];

// Hot routes
const routes = [
  { from: "msk", to: "spb", intensity: 95 },
  { from: "msk", to: "kzn", intensity: 78 },
  { from: "msk", to: "krd", intensity: 65 },
  { from: "ekb", to: "msk", intensity: 70 },
  { from: "nsk", to: "ekb", intensity: 55 },
  { from: "kzn", to: "ekb", intensity: 52 },
];

const getColor = (activity: number) => {
  if (activity >= 90) return "hsl(28 91% 52%)";
  if (activity >= 70) return "hsl(28 91% 62%)";
  if (activity >= 50) return "hsl(38 92% 50%)";
  if (activity >= 35) return "hsl(142 71% 45%)";
  return "hsl(210 90% 54%)";
};

const getRadius = (activity: number) => 4 + (activity / 100) * 14;

export default function LogisticsHeatmap() {
  const [period, setPeriod] = useState("today");
  const [hovered, setHovered] = useState<string | null>(null);

  const hoveredRegion = regions.find(r => r.id === hovered);

  const getRouteCoords = (fromId: string, toId: string) => {
    const from = regions.find(r => r.id === fromId);
    const to = regions.find(r => r.id === toId);
    if (!from || !to) return null;
    return { x1: from.x, y1: from.y, x2: to.x, y2: to.y };
  };

  return (
    <div className="card-terminal rounded-lg overflow-hidden">
      {/* Header */}
      <div className="flex items-center justify-between px-4 py-3 border-b border-border bg-surface-2">
        <div className="flex items-center gap-2">
          <Map className="w-4 h-4 text-primary" />
          <span className="text-sm font-semibold text-foreground">Тепловая карта</span>
          <span className="text-xs text-muted-foreground">логистическая активность</span>
        </div>
        <div className="flex gap-1">
          {[{ k: "today", l: "Сегодня" }, { k: "7d", l: "7 дней" }, { k: "30d", l: "30 дней" }].map(p => (
            <button
              key={p.k}
              onClick={() => setPeriod(p.k)}
              className={`px-2.5 py-1 text-[11px] rounded font-medium transition-colors ${
                period === p.k
                  ? "bg-primary text-primary-foreground"
                  : "text-muted-foreground hover:text-foreground hover:bg-surface-3"
              }`}
            >
              {p.l}
            </button>
          ))}
        </div>
      </div>

      <div className="flex">
        {/* Map SVG */}
        <div className="flex-1 relative bg-surface-1">
          <svg
            viewBox="0 0 100 75"
            className="w-full"
            style={{ aspectRatio: "100/75" }}
          >
            {/* Background gradient */}
            <defs>
              <radialGradient id="glow-orange" cx="50%" cy="50%" r="50%">
                <stop offset="0%" stopColor="hsl(28 91% 52%)" stopOpacity="0.3" />
                <stop offset="100%" stopColor="hsl(28 91% 52%)" stopOpacity="0" />
              </radialGradient>
              <filter id="blur-filter">
                <feGaussianBlur stdDeviation="1.5" />
              </filter>
            </defs>

            {/* Route lines */}
            {routes.map((r, i) => {
              const coords = getRouteCoords(r.from, r.to);
              if (!coords) return null;
              return (
                <line
                  key={i}
                  x1={coords.x1}
                  y1={coords.y1}
                  x2={coords.x2}
                  y2={coords.y2}
                  stroke="hsl(28 91% 52%)"
                  strokeOpacity={r.intensity / 100 * 0.6}
                  strokeWidth={r.intensity / 100 * 1.2}
                  strokeDasharray="1 1"
                />
              );
            })}

            {/* Glow halos */}
            {regions.map(r => (
              <circle
                key={`glow-${r.id}`}
                cx={r.x}
                cy={r.y}
                r={getRadius(r.activity) * 2}
                fill={getColor(r.activity)}
                opacity={0.06}
                filter="url(#blur-filter)"
              />
            ))}

            {/* Region dots */}
            {regions.map(r => (
              <g
                key={r.id}
                onMouseEnter={() => setHovered(r.id)}
                onMouseLeave={() => setHovered(null)}
                className="cursor-pointer"
              >
                {/* Pulse ring */}
                {r.activity >= 80 && (
                  <circle
                    cx={r.x}
                    cy={r.y}
                    r={getRadius(r.activity) + 3}
                    fill="none"
                    stroke={getColor(r.activity)}
                    strokeOpacity={0.3}
                    strokeWidth={0.5}
                  />
                )}
                {/* Main dot */}
                <circle
                  cx={r.x}
                  cy={r.y}
                  r={getRadius(r.activity)}
                  fill={getColor(r.activity)}
                  opacity={hovered === r.id ? 0.9 : 0.65}
                />
                {/* Label */}
                <text
                  x={r.x}
                  y={r.y + getRadius(r.activity) + 3.5}
                  textAnchor="middle"
                  fontSize={2.5}
                  fill="hsl(210 20% 80%)"
                  opacity={0.8}
                >
                  {r.name}
                </text>
              </g>
            ))}
          </svg>

          {/* Hover tooltip */}
          {hoveredRegion && (
            <div className="absolute top-3 left-3 bg-surface-2 border border-border rounded-lg px-3 py-2 shadow-lg z-10 min-w-[160px]">
              <div className="text-sm font-semibold text-foreground">{hoveredRegion.name}</div>
              <div className="mt-1 space-y-1">
                <div className="flex justify-between text-[11px]">
                  <span className="text-muted-foreground">Активность</span>
                  <span className="font-mono font-bold text-primary">{hoveredRegion.activity}%</span>
                </div>
                <div className="flex justify-between text-[11px]">
                  <span className="text-muted-foreground">Рост</span>
                  <span className={`font-mono font-bold ${hoveredRegion.growth > 0 ? "text-success" : "text-destructive"}`}>
                    {hoveredRegion.growth > 0 ? "+" : ""}{hoveredRegion.growth}%
                  </span>
                </div>
                <div className="flex justify-between text-[11px]">
                  <span className="text-muted-foreground">Рейсов/день</span>
                  <span className="font-mono text-foreground">{hoveredRegion.volume}</span>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Right: legend + top regions */}
        <div className="w-[180px] shrink-0 border-l border-border p-3">
          {/* Legend */}
          <div className="mb-3">
            <div className="text-[10px] text-muted-foreground uppercase tracking-wide mb-2">Активность</div>
            {[
              { label: "Высокая", color: "hsl(28 91% 52%)" },
              { label: "Средняя", color: "hsl(38 92% 50%)" },
              { label: "Нормальная", color: "hsl(142 71% 45%)" },
              { label: "Низкая", color: "hsl(210 90% 54%)" },
            ].map(l => (
              <div key={l.label} className="flex items-center gap-2 py-0.5">
                <div className="w-2.5 h-2.5 rounded-full shrink-0" style={{ backgroundColor: l.color }} />
                <span className="text-[10px] text-muted-foreground">{l.label}</span>
              </div>
            ))}
          </div>

          {/* Top regions */}
          <div>
            <div className="text-[10px] text-muted-foreground uppercase tracking-wide mb-2">Топ регионов</div>
            {regions.sort((a, b) => b.activity - a.activity).slice(0, 5).map((r, i) => (
              <div key={r.id} className="flex items-center gap-2 py-1 border-b border-border/30 last:border-0">
                <span className="text-[10px] text-muted-foreground font-mono w-4">{i + 1}</span>
                <div className="flex-1 min-w-0">
                  <div className="text-[11px] text-foreground truncate">{r.name}</div>
                  <div className="w-full bg-surface-3 rounded-full h-1 mt-0.5">
                    <div
                      className="h-1 rounded-full"
                      style={{ width: `${r.activity}%`, backgroundColor: getColor(r.activity) }}
                    />
                  </div>
                </div>
                <span className="text-[10px] font-mono text-primary shrink-0">{r.activity}%</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
