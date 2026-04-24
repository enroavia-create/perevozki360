import { useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { MapPin, Package, Clock, Star, ArrowLeft, Shield, User, Truck, FileText, ChevronRight } from "lucide-react";
import Header from "@/components/Header";
import { getLoadById, getBidsForLoad } from "@/data/index";
import { useApp } from "@/context/AppContext";
import BidModal from "@/components/BidModal";

export default function LoadDetailPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { favorites, toggleFavorite, placeBid, acceptBid, user } = useApp();
  const [bidModalOpen, setBidModalOpen] = useState(false);

  const load = getLoadById(Number(id));
  const bids = getBidsForLoad(Number(id));

  if (!load) {
    return (
      <div className="min-h-screen bg-background flex flex-col">
        <Header />
        <div className="flex-1 flex items-center justify-center">
          <div className="text-center">
            <div className="text-4xl font-mono font-black text-muted-foreground mb-3">404</div>
            <div className="text-sm text-muted-foreground mb-4">Груз не найден</div>
            <button onClick={() => navigate("/loads")} className="px-4 py-2 bg-primary text-primary-foreground rounded text-sm font-semibold hover:bg-primary/90 transition-colors">
              ← К списку грузов
            </button>
          </div>
        </div>
      </div>
    );
  }

  const riskLabel = load.match >= 88 ? "Низкий" : load.match >= 75 ? "Средний" : "Высокий";
  const riskColor = load.match >= 88 ? "text-success bg-success/10 border-success/20" : load.match >= 75 ? "text-warning bg-warning/10 border-warning/20" : "text-destructive bg-destructive/10 border-destructive/20";
  const isFav = favorites.includes(load.id);

  return (
    <div className="min-h-screen flex flex-col bg-background">
      <Header />
      <main className="flex-1 overflow-auto">
        <div className="container max-w-[1400px] mx-auto py-4 space-y-4">

          {/* Breadcrumb */}
          <div className="flex items-center gap-2">
            <button onClick={() => navigate("/loads")} className="flex items-center gap-1 text-sm text-muted-foreground hover:text-foreground transition-colors">
              <ArrowLeft className="w-4 h-4" /> Все грузы
            </button>
            <span className="text-muted-foreground">/</span>
            <span className="text-sm text-foreground">Груз #{load.id}</span>
          </div>

          <div className="grid grid-cols-[1fr_380px] gap-4">
            {/* Left column */}
            <div className="space-y-4">
              {/* Main info */}
              <div className="card-terminal rounded-lg p-5">
                <div className="flex items-start justify-between mb-4">
                  <div>
                    <div className="flex items-center gap-2 text-xl font-bold text-foreground">
                      <MapPin className="w-5 h-5 text-primary" />
                      {load.from} <span className="text-primary">→</span> {load.to}
                    </div>
                    <div className="text-sm text-muted-foreground mt-1">{load.distance} км · {load.fromRegion} → {load.toRegion}</div>
                  </div>
                  <div className="flex items-center gap-2">
                    <button onClick={() => toggleFavorite(load.id)} className="p-2 rounded border border-border hover:border-primary/40 transition-colors">
                      <Star className={`w-4 h-4 ${isFav ? "fill-primary text-primary" : "text-muted-foreground"}`} />
                    </button>
                    {user?.role === "carrier" && (
                      <button onClick={() => setBidModalOpen(true)}
                        className="px-5 py-2 bg-primary text-primary-foreground rounded font-semibold text-sm hover:bg-primary/90 transition-colors">
                        Откликнуться
                      </button>
                    )}
                  </div>
                </div>

                {/* Badges */}
                <div className="flex flex-wrap gap-2 mb-4">
                  {load.isNew && <span className="text-[10px] px-2 py-1 bg-success/15 text-success border border-success/20 rounded font-mono font-bold">NEW</span>}
                  {load.isHot && <span className="text-[10px] px-2 py-1 bg-primary/15 text-primary border border-primary/20 rounded font-bold">🔥 HOT</span>}
                  {load.isUrgent && <span className="text-[10px] px-2 py-1 bg-destructive/15 text-destructive border border-destructive/20 rounded font-bold">⚡ СРОЧНО</span>}
                  {load.isVerified && <span className="text-[10px] px-2 py-1 bg-success/15 text-success border border-success/20 rounded">✓ Проверен</span>}
                  <span className={`text-[10px] px-2 py-1 border rounded font-medium ${riskColor}`}>Риск: {riskLabel}</span>
                </div>

                {/* Details grid */}
                <div className="grid grid-cols-3 gap-3">
                  {[
                    { label: "Тип ТС", value: load.type },
                    { label: "Наименование груза", value: load.cargoName },
                    { label: "Вес", value: `${load.weight} т` },
                    { label: "Объём", value: `${load.volume} м³` },
                    { label: "Тип погрузки", value: load.loadingType },
                    { label: "Условия оплаты", value: load.paymentTerms },
                    { label: "Ставка", value: `${load.rate} ₽/км` },
                    { label: "Стоимость рейса", value: `${load.total.toLocaleString("ru-RU")} ₽` },
                    { label: "Дата загрузки", value: load.date },
                    ...(load.temperature ? [{ label: "Температура", value: load.temperature }] : []),
                  ].map(({ label, value }) => (
                    <div key={label} className="bg-surface-2 rounded px-3 py-2">
                      <div className="text-[10px] text-muted-foreground">{label}</div>
                      <div className="text-sm font-medium text-foreground mt-0.5">{value}</div>
                    </div>
                  ))}
                </div>

                {/* Description */}
                <div className="mt-4 bg-surface-2 rounded px-3 py-3">
                  <div className="text-[10px] text-muted-foreground uppercase tracking-wider mb-1">Описание</div>
                  <div className="text-sm text-foreground">{load.description}</div>
                </div>
              </div>

              {/* Map placeholder */}
              <div className="card-terminal rounded-lg overflow-hidden">
                <div className="flex items-center justify-between px-4 py-3 border-b border-border bg-surface-2">
                  <div className="flex items-center gap-2">
                    <MapPin className="w-4 h-4 text-primary" />
                    <span className="text-sm font-semibold text-foreground">Маршрут</span>
                  </div>
                </div>
                <div className="relative h-[220px] bg-surface-2 flex items-center justify-center">
                  <div className="absolute inset-0 opacity-20" style={{
                    backgroundImage: "radial-gradient(circle at 30% 40%, hsl(28 91% 52% / 0.4) 0%, transparent 40%), radial-gradient(circle at 70% 60%, hsl(210 90% 54% / 0.3) 0%, transparent 40%)",
                  }} />
                  <div className="relative z-10 text-center">
                    <div className="flex items-center gap-4 text-sm font-semibold text-foreground">
                      <div className="flex flex-col items-center gap-1">
                        <div className="w-3 h-3 bg-success rounded-full" />
                        <span>{load.from}</span>
                      </div>
                      <div className="flex-1 border-t-2 border-dashed border-primary/40 w-40 relative">
                        <Truck className="w-5 h-5 text-primary absolute -top-2.5 left-1/2 -translate-x-1/2" />
                      </div>
                      <div className="flex flex-col items-center gap-1">
                        <div className="w-3 h-3 bg-primary rounded-full" />
                        <span>{load.to}</span>
                      </div>
                    </div>
                    <div className="mt-4 text-xs text-muted-foreground">{load.distance} км · ≈ {Math.round(load.distance / 70)} ч в пути</div>
                  </div>
                </div>
              </div>

              {/* Bids */}
              <div className="card-terminal rounded-lg overflow-hidden">
                <div className="flex items-center justify-between px-4 py-3 border-b border-border bg-surface-2">
                  <div className="text-sm font-semibold text-foreground">Ставки ({bids.length})</div>
                  {user?.role === "carrier" && (
                    <button onClick={() => setBidModalOpen(true)} className="text-xs text-primary hover:text-primary/80 font-medium">+ Добавить ставку</button>
                  )}
                </div>
                {bids.length === 0 ? (
                  <div className="py-8 text-center text-sm text-muted-foreground">Ставок пока нет. Будьте первым!</div>
                ) : (
                  <div className="divide-y divide-border/30">
                    {bids.map(bid => (
                      <div key={bid.id} className="flex items-center justify-between px-4 py-3 hover:bg-surface-2 transition-colors">
                        <div>
                          <div className="text-sm font-medium text-foreground">{bid.carrierName}</div>
                          {bid.comment && <div className="text-[11px] text-muted-foreground mt-0.5">{bid.comment}</div>}
                          <div className="text-[11px] text-muted-foreground font-mono">{bid.createdAt} · {bid.ratePerKm} ₽/км</div>
                        </div>
                        <div className="flex items-center gap-3">
                          <div className="text-right">
                            <div className="text-sm font-mono font-bold text-foreground">{bid.amount.toLocaleString("ru-RU")} ₽</div>
                            <div className={`text-[10px] px-2 py-0.5 rounded border mt-1 ${
                              bid.status === "accepted" ? "text-success bg-success/10 border-success/20" :
                              bid.status === "rejected" ? "text-destructive bg-destructive/10 border-destructive/20" :
                              "text-muted-foreground bg-surface-3 border-border"
                            }`}>
                              {bid.status === "accepted" ? "Принята" : bid.status === "rejected" ? "Отклонена" : "В ожидании"}
                            </div>
                          </div>
                          {user?.role === "shipper" && bid.status === "pending" && (
                            <button onClick={() => acceptBid(bid.id)}
                              className="px-3 py-1.5 bg-success text-success-foreground rounded text-xs font-semibold hover:bg-success/90 transition-colors">
                              Принять
                            </button>
                          )}
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>

            {/* Right column */}
            <div className="space-y-4">
              {/* Rate forecast */}
              <div className="card-terminal rounded-lg p-4">
                <div className="text-sm font-semibold text-foreground mb-3 flex items-center gap-2">
                  <span className="w-5 h-5 rounded bg-primary/20 flex items-center justify-center text-[10px] font-bold text-primary">AI</span>
                  Анализ груза
                </div>
                {[
                  { label: "Прогноз справедливой ставки", value: `${Math.round(load.rate * 0.95)} – ${Math.round(load.rate * 1.05)} ₽/км` },
                  { label: "Вероятность сделки", value: `${load.match}%` },
                  { label: "Ставка vs рынок", value: load.rate > 65 ? "+выше рынка" : "= рынок" },
                  { label: "AI Match", value: `${load.match}% совпадение` },
                ].map(({ label, value }) => (
                  <div key={label} className="flex items-center justify-between py-2 border-b border-border/30 last:border-0">
                    <span className="text-xs text-muted-foreground">{label}</span>
                    <span className="text-sm font-mono font-semibold text-foreground">{value}</span>
                  </div>
                ))}
              </div>

              {/* Company */}
              <div className="card-terminal rounded-lg p-4">
                <div className="text-sm font-semibold text-foreground mb-3 flex items-center gap-2">
                  <User className="w-4 h-4 text-primary" /> Заказчик
                </div>
                <div className="flex items-center gap-3 mb-3">
                  <div className="w-10 h-10 bg-primary/20 rounded-full flex items-center justify-center">
                    <User className="w-5 h-5 text-primary" />
                  </div>
                  <div>
                    <div className="text-sm font-semibold text-foreground">{load.company}</div>
                    <div className="text-[11px] text-muted-foreground">ИНН: 77{load.shipperId * 1234567 % 100000000}</div>
                  </div>
                </div>
                <div className="space-y-2">
                  {[
                    { label: "Индекс доверия", value: `${75 + load.shipperId % 24}/100` },
                    { label: "Рейтинг", value: `${(4.2 + (load.shipperId % 8) / 10).toFixed(1)} ★` },
                    { label: "Успешных рейсов", value: `${150 + load.shipperId * 7}` },
                  ].map(({ label, value }) => (
                    <div key={label} className="flex justify-between text-xs">
                      <span className="text-muted-foreground">{label}</span>
                      <span className="text-foreground font-medium">{value}</span>
                    </div>
                  ))}
                </div>
                <button onClick={() => navigate(`/shipper/${load.shipperId}`)}
                  className="w-full mt-3 flex items-center justify-center gap-1 py-2 border border-border rounded text-xs text-muted-foreground hover:text-foreground hover:border-primary/40 transition-colors">
                  Профиль заказчика <ChevronRight className="w-3 h-3" />
                </button>
              </div>

              {/* Risk */}
              <div className="card-terminal rounded-lg p-4">
                <div className="flex items-center gap-2 mb-3">
                  <Shield className="w-4 h-4 text-primary" />
                  <span className="text-sm font-semibold text-foreground">Скоринг риска</span>
                </div>
                <div className={`px-3 py-2 rounded border mb-3 ${riskColor}`}>
                  <div className="text-sm font-bold">Риск: {riskLabel}</div>
                  <div className="text-[11px] mt-0.5 opacity-80">На основе {bids.length} ставок и истории</div>
                </div>
                {[
                  { label: "История компании", value: "Хорошая", ok: true },
                  { label: "Рейтинг заказчика", value: "4.5/5", ok: true },
                  { label: "Процент отмен", value: `${load.shipperId % 8}%`, ok: (load.shipperId % 8) < 5 },
                  { label: "Споров", value: `${load.shipperId % 3}`, ok: (load.shipperId % 3) === 0 },
                ].map(({ label, value, ok }) => (
                  <div key={label} className="flex justify-between text-xs py-1.5 border-b border-border/30 last:border-0">
                    <span className="text-muted-foreground">{label}</span>
                    <span className={ok ? "text-success" : "text-warning"}>{value}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </main>

      <BidModal
        loadId={load.id}
        open={bidModalOpen}
        onClose={() => setBidModalOpen(false)}
        currentRate={load.rate}
        distance={load.distance}
      />
    </div>
  );
}
