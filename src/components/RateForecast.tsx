import { Brain, TrendingUp, AlertTriangle, CheckCircle } from "lucide-react";

export default function RateForecast() {
  return (
    <div className="card-terminal rounded-lg overflow-hidden">
      {/* Header */}
      <div className="flex items-center gap-2 px-4 py-3 border-b border-border bg-surface-2">
        <Brain className="w-4 h-4 text-primary" />
        <span className="text-sm font-semibold text-foreground">Аналитика груза</span>
        <span className="px-1.5 py-0.5 text-[9px] bg-primary text-primary-foreground rounded font-bold tracking-wider">AI</span>
      </div>

      <div className="p-4 space-y-4">
        {/* Route */}
        <div className="flex items-center justify-between">
          <div>
            <div className="text-xs text-muted-foreground">Маршрут</div>
            <div className="text-sm font-semibold text-foreground">Москва → Казань · 820 км</div>
          </div>
          <div>
            <div className="text-xs text-muted-foreground">Тип</div>
            <div className="text-sm font-semibold text-foreground">Тентованный 18т</div>
          </div>
        </div>

        {/* Forecast rate */}
        <div className="bg-primary/8 border border-primary/20 rounded-lg p-3">
          <div className="text-xs text-muted-foreground mb-1">Прогнозируемая справедливая ставка</div>
          <div className="text-2xl font-mono font-black text-primary">172 000 ₽</div>
          <div className="text-xs text-muted-foreground mt-0.5">63 ₽/км · выставлена: 168 000 ₽</div>

          <div className="mt-3 flex items-center gap-2">
            <div className="flex-1 bg-surface-3 rounded-full h-2">
              <div className="h-2 rounded-full bg-primary" style={{ width: "78%" }} />
            </div>
            <span className="text-sm font-mono font-bold text-success">78%</span>
          </div>
          <div className="text-[10px] text-muted-foreground mt-1">Вероятность заключения сделки по этой цене</div>
        </div>

        {/* Risk */}
        <div className="space-y-2">
          <div className="text-xs text-muted-foreground uppercase tracking-wide font-semibold">Скоринг риска сделки</div>

          <div className="flex items-center justify-between py-2 border border-success/20 bg-success/5 rounded-lg px-3">
            <div className="flex items-center gap-2">
              <CheckCircle className="w-4 h-4 text-success" />
              <span className="text-sm font-semibold text-foreground">Риск: Низкий</span>
            </div>
            <div className="text-success font-mono font-bold text-sm">Безопасно</div>
          </div>

          <div className="space-y-1.5">
            {[
              { label: "История компании", value: "1842 рейса", ok: true },
              { label: "Рейтинг партнёра", value: "94/100", ok: true },
              { label: "Статистика споров", value: "1 случай", ok: true },
              { label: "Процент отмен", value: "0.8%", ok: true },
            ].map(item => (
              <div key={item.label} className="flex items-center justify-between text-xs">
                <div className="flex items-center gap-1.5 text-muted-foreground">
                  <CheckCircle className={`w-3 h-3 ${item.ok ? "text-success" : "text-destructive"}`} />
                  {item.label}
                </div>
                <span className="font-mono text-foreground">{item.value}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Market insight */}
        <div className="bg-info/8 border border-info/20 rounded-lg p-3">
          <div className="flex items-center gap-2 mb-1">
            <TrendingUp className="w-3.5 h-3.5 text-info" />
            <span className="text-xs font-semibold text-info">Рыночный инсайт</span>
          </div>
          <div className="text-xs text-muted-foreground">
            Ставки по направлению МСК→КЗН выросли на <span className="text-info font-mono font-bold">+4.2%</span> за 7 дней.
            Спрос превышает предложение. Рекомендуем принять сейчас.
          </div>
        </div>

        <button className="w-full py-2.5 bg-primary rounded text-primary-foreground text-sm font-bold hover:bg-primary/90 transition-colors">
          Принять груз
        </button>
      </div>
    </div>
  );
}
