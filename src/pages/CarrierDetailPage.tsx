import { useParams, useNavigate } from "react-router-dom";
import { ArrowLeft, Shield, Star, Truck, CheckCircle, XCircle, Clock, TrendingUp, MapPin } from "lucide-react";
import Header from "@/components/Header";
import { getCarrierById, LOADS } from "@/data/index";

export default function CarrierDetailPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const carrier = getCarrierById(Number(id));

  if (!carrier) {
    return (
      <div className="min-h-screen bg-background flex flex-col">
        <Header />
        <div className="flex-1 flex items-center justify-center">
          <div className="text-center">
            <div className="text-4xl font-mono font-black text-muted-foreground mb-3">404</div>
            <div className="text-sm text-muted-foreground mb-4">Перевозчик не найден</div>
            <button onClick={() => navigate("/carriers")} className="px-4 py-2 bg-primary text-primary-foreground rounded text-sm font-semibold">← К списку</button>
          </div>
        </div>
      </div>
    );
  }

  const trustColor = carrier.trustIndex >= 90 ? "text-success" : carrier.trustIndex >= 75 ? "text-warning" : "text-muted-foreground";
  const recentLoads = LOADS.filter(l => l.type === carrier.truckTypes[0]).slice(0, 4);

  const reviews = Array.from({ length: 5 }, (_, i) => ({
    id: i,
    author: ["ООО СтройТрейд", "ИП Агафонов", "АО МегаМаркет", "ООО ПромСнаб", "АО БизнесГрупп"][i],
    rating: [5, 4, 5, 4, 5][i],
    text: [
      "Отличный перевозчик! Всё в срок, без претензий.",
      "Хорошая работа, небольшая задержка на загрузке.",
      "Рекомендую! Аккуратно, профессионально.",
      "Работаем давно, всегда надёжно.",
      "Лучший перевозчик из тех, с кем работали.",
    ][i],
    date: ["15.01.25", "28.12.24", "03.02.25", "19.01.25", "07.02.25"][i],
  }));

  return (
    <div className="min-h-screen flex flex-col bg-background">
      <Header />
      <main className="flex-1 overflow-auto">
        <div className="container max-w-[1200px] mx-auto py-4 space-y-4">
          <div className="flex items-center gap-2">
            <button onClick={() => navigate("/carriers")} className="flex items-center gap-1 text-sm text-muted-foreground hover:text-foreground transition-colors">
              <ArrowLeft className="w-4 h-4" /> Перевозчики
            </button>
          </div>

          <div className="grid grid-cols-[1fr_360px] gap-4">
            <div className="space-y-4">
              {/* Profile card */}
              <div className="card-terminal rounded-lg p-5">
                <div className="flex items-start gap-4 mb-4">
                  <div className="w-16 h-16 bg-primary/20 rounded-full flex items-center justify-center shrink-0">
                    <Truck className="w-8 h-8 text-primary" />
                  </div>
                  <div className="flex-1">
                    <div className="flex items-center gap-2 flex-wrap">
                      <h1 className="text-lg font-bold text-foreground">{carrier.name}</h1>
                      {carrier.verified && (
                        <span className="flex items-center gap-1 text-[10px] px-2 py-0.5 bg-success/15 text-success border border-success/20 rounded">
                          <Shield className="w-3 h-3" /> Верифицирован
                        </span>
                      )}
                    </div>
                    <div className="flex items-center gap-3 mt-1 text-sm text-muted-foreground">
                      <span className="flex items-center gap-1"><MapPin className="w-3 h-3" />{carrier.city}</span>
                      <span>ИНН: {carrier.inn}</span>
                      <span>На платформе с {carrier.joinedYear}</span>
                    </div>
                    <div className="flex gap-1.5 mt-2 flex-wrap">
                      {carrier.truckTypes.map(t => (
                        <span key={t} className="text-[10px] px-2 py-0.5 bg-surface-3 text-muted-foreground rounded border border-border">{t}</span>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Key stats */}
                <div className="grid grid-cols-4 gap-3">
                  {[
                    { label: "Индекс доверия", value: `${carrier.trustIndex}/100`, color: trustColor },
                    { label: "Рейтинг", value: `${carrier.rating} ★`, color: "text-primary" },
                    { label: "Рейсов выполнено", value: carrier.completedTrips.toString(), color: "text-foreground" },
                    { label: "Успешность", value: `${carrier.successRate}%`, color: "text-success" },
                  ].map(({ label, value, color }) => (
                    <div key={label} className="bg-surface-2 rounded p-3 text-center">
                      <div className={`text-xl font-mono font-black ${color}`}>{value}</div>
                      <div className="text-[10px] text-muted-foreground mt-1">{label}</div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Stats details */}
              <div className="card-terminal rounded-lg p-4">
                <div className="text-sm font-semibold text-foreground mb-3">Статистика перевозчика</div>
                <div className="space-y-3">
                  {[
                    { label: "Время подтверждения", value: `${carrier.avgConfirmTime} мин`, icon: Clock, good: carrier.avgConfirmTime < 60 },
                    { label: "Процент отмен", value: `${carrier.cancelRate}%`, icon: XCircle, good: carrier.cancelRate < 3 },
                    { label: "Выполненных рейсов", value: carrier.completedTrips.toString(), icon: CheckCircle, good: true },
                    { label: "Средняя ставка", value: `${carrier.avgRatePerKm} ₽/км`, icon: TrendingUp, good: true },
                    { label: "Доход в месяц", value: `${(carrier.monthlyRevenue / 1000).toFixed(0)} тыс. ₽`, icon: TrendingUp, good: true },
                    { label: "Отзывов", value: carrier.reviewCount.toString(), icon: Star, good: true },
                  ].map(({ label, value, icon: Icon, good }) => (
                    <div key={label} className="flex items-center justify-between py-2 border-b border-border/30 last:border-0">
                      <div className="flex items-center gap-2 text-sm text-muted-foreground">
                        <Icon className="w-3.5 h-3.5" /> {label}
                      </div>
                      <span className={`text-sm font-mono font-semibold ${good ? "text-foreground" : "text-warning"}`}>{value}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Reviews */}
              <div className="card-terminal rounded-lg overflow-hidden">
                <div className="px-4 py-3 border-b border-border bg-surface-2">
                  <span className="text-sm font-semibold text-foreground">Отзывы ({carrier.reviewCount})</span>
                </div>
                <div className="divide-y divide-border/30">
                  {reviews.map(r => (
                    <div key={r.id} className="px-4 py-3">
                      <div className="flex items-center justify-between mb-1">
                        <span className="text-sm font-medium text-foreground">{r.author}</span>
                        <div className="flex items-center gap-2">
                          <div className="flex">
                            {Array.from({ length: 5 }, (_, i) => (
                              <Star key={i} className={`w-3 h-3 ${i < r.rating ? "fill-primary text-primary" : "text-muted-foreground"}`} />
                            ))}
                          </div>
                          <span className="text-[11px] text-muted-foreground font-mono">{r.date}</span>
                        </div>
                      </div>
                      <p className="text-sm text-muted-foreground">{r.text}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Right */}
            <div className="space-y-4">
              <div className="card-terminal rounded-lg p-4">
                <div className="text-sm font-semibold text-foreground mb-3">Индекс доверия</div>
                <div className="flex items-center gap-4 mb-4">
                  <div className={`text-4xl font-mono font-black ${trustColor}`}>{carrier.trustIndex}</div>
                  <div>
                    <div className="text-xs text-muted-foreground">из 100 баллов</div>
                    <div className={`text-sm font-semibold mt-0.5 ${trustColor}`}>
                      {carrier.trustIndex >= 90 ? "Отличный" : carrier.trustIndex >= 75 ? "Хороший" : "Средний"}
                    </div>
                  </div>
                </div>
                <div className="w-full h-2 bg-surface-3 rounded-full overflow-hidden">
                  <div className={`h-full rounded-full ${carrier.trustIndex >= 90 ? "bg-success" : carrier.trustIndex >= 75 ? "bg-warning" : "bg-muted-foreground"}`}
                    style={{ width: `${carrier.trustIndex}%` }} />
                </div>
                <div className="mt-3 space-y-2">
                  {[
                    { label: "Дисциплина", value: Math.min(100, carrier.successRate + 3) },
                    { label: "Надёжность", value: Math.max(60, 100 - carrier.cancelRate * 5) },
                    { label: "Скорость", value: Math.max(50, 100 - carrier.avgConfirmTime / 2) },
                    { label: "Репутация", value: Math.min(100, carrier.rating * 20) },
                  ].map(({ label, value }) => (
                    <div key={label}>
                      <div className="flex justify-between text-[11px] mb-0.5">
                        <span className="text-muted-foreground">{label}</span>
                        <span className="text-foreground font-mono">{Math.round(value)}</span>
                      </div>
                      <div className="h-1 bg-surface-3 rounded-full overflow-hidden">
                        <div className="h-full bg-primary/60 rounded-full" style={{ width: `${value}%` }} />
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="card-terminal rounded-lg p-4">
                <div className="text-sm font-semibold text-foreground mb-3">Активные грузы</div>
                {carrier.activeLoads === 0 ? (
                  <div className="text-sm text-muted-foreground text-center py-4">Нет активных грузов</div>
                ) : (
                  <div className="space-y-2">
                    {recentLoads.slice(0, carrier.activeLoads).map(l => (
                      <div key={l.id} onClick={() => navigate(`/load/${l.id}`)}
                        className="flex items-center justify-between bg-surface-2 rounded px-3 py-2 cursor-pointer hover:bg-surface-3 transition-colors">
                        <div className="text-xs text-foreground">{l.from} → {l.to}</div>
                        <div className="text-xs font-mono text-primary">{l.rate} ₽/км</div>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
