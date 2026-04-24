import { useParams, useNavigate } from "react-router-dom";
import { ArrowLeft, Building2, Shield, Clock, Star, MapPin, ChevronRight } from "lucide-react";
import Header from "@/components/Header";
import { getShipperById, getLoadsForShipper } from "@/data/index";

export default function ShipperDetailPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const shipper = getShipperById(Number(id));
  const loads = shipper ? getLoadsForShipper(shipper.id).slice(0, 5) : [];

  if (!shipper) {
    return (
      <div className="min-h-screen bg-background flex flex-col">
        <Header />
        <div className="flex-1 flex items-center justify-center">
          <div className="text-center">
            <div className="text-4xl font-mono font-black text-muted-foreground mb-3">404</div>
            <div className="text-sm text-muted-foreground mb-4">Заказчик не найден</div>
            <button onClick={() => navigate("/shippers")} className="px-4 py-2 bg-primary text-primary-foreground rounded text-sm font-semibold">← К списку</button>
          </div>
        </div>
      </div>
    );
  }

  const trustColor = shipper.trustIndex >= 90 ? "text-success" : shipper.trustIndex >= 75 ? "text-warning" : "text-muted-foreground";

  return (
    <div className="min-h-screen flex flex-col bg-background">
      <Header />
      <main className="flex-1 overflow-auto">
        <div className="container max-w-[1200px] mx-auto py-4 space-y-4">
          <button onClick={() => navigate("/shippers")} className="flex items-center gap-1 text-sm text-muted-foreground hover:text-foreground transition-colors">
            <ArrowLeft className="w-4 h-4" /> Заказчики
          </button>

          <div className="grid grid-cols-[1fr_340px] gap-4">
            <div className="space-y-4">
              <div className="card-terminal rounded-lg p-5">
                <div className="flex items-start gap-4 mb-4">
                  <div className="w-16 h-16 bg-info/20 rounded-full flex items-center justify-center shrink-0">
                    <Building2 className="w-8 h-8 text-info" />
                  </div>
                  <div className="flex-1">
                    <div className="flex items-center gap-2 flex-wrap">
                      <h1 className="text-lg font-bold text-foreground">{shipper.name}</h1>
                      {shipper.verified && (
                        <span className="flex items-center gap-1 text-[10px] px-2 py-0.5 bg-success/15 text-success border border-success/20 rounded">
                          <Shield className="w-3 h-3" /> Верифицирован
                        </span>
                      )}
                    </div>
                    <div className="flex items-center gap-3 mt-1 text-sm text-muted-foreground">
                      <span className="flex items-center gap-1"><MapPin className="w-3 h-3" />{shipper.city}</span>
                      <span>{shipper.industry}</span>
                      <span>ИНН: {shipper.inn}</span>
                    </div>
                  </div>
                </div>

                <div className="grid grid-cols-4 gap-3">
                  {[
                    { label: "Индекс доверия", value: `${shipper.trustIndex}/100`, color: trustColor },
                    { label: "Рейтинг", value: `${shipper.rating} ★`, color: "text-primary" },
                    { label: "Размещено грузов", value: shipper.loadsPosted.toString(), color: "text-foreground" },
                    { label: "Успешность", value: `${shipper.successRate}%`, color: "text-success" },
                  ].map(({ label, value, color }) => (
                    <div key={label} className="bg-surface-2 rounded p-3 text-center">
                      <div className={`text-xl font-mono font-black ${color}`}>{value}</div>
                      <div className="text-[10px] text-muted-foreground mt-1">{label}</div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="card-terminal rounded-lg overflow-hidden">
                <div className="px-4 py-3 border-b border-border bg-surface-2 flex items-center justify-between">
                  <span className="text-sm font-semibold text-foreground">Активные грузы</span>
                  <button onClick={() => navigate("/loads")} className="text-xs text-primary hover:text-primary/80">Все грузы</button>
                </div>
                {loads.length === 0 ? (
                  <div className="py-8 text-center text-sm text-muted-foreground">Нет активных грузов</div>
                ) : (
                  <div className="divide-y divide-border/30">
                    {loads.map(l => (
                      <div key={l.id} onClick={() => navigate(`/load/${l.id}`)}
                        className="flex items-center justify-between px-4 py-3 cursor-pointer hover:bg-surface-2 transition-colors">
                        <div>
                          <div className="text-sm font-medium text-foreground">{l.from} → {l.to}</div>
                          <div className="text-[11px] text-muted-foreground">{l.type} · {l.weight}т · {l.distance} км</div>
                        </div>
                        <div className="flex items-center gap-3">
                          <div className="text-sm font-mono text-primary font-semibold">{l.rate} ₽/км</div>
                          <ChevronRight className="w-4 h-4 text-muted-foreground" />
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>

            <div className="space-y-4">
              <div className="card-terminal rounded-lg p-4">
                <div className="text-sm font-semibold text-foreground mb-3">Индекс доверия</div>
                <div className="flex items-center gap-4 mb-4">
                  <div className={`text-4xl font-mono font-black ${trustColor}`}>{shipper.trustIndex}</div>
                  <div>
                    <div className="text-xs text-muted-foreground">из 100 баллов</div>
                    <div className={`text-sm font-semibold mt-0.5 ${trustColor}`}>
                      {shipper.trustIndex >= 90 ? "Отличный" : shipper.trustIndex >= 75 ? "Хороший" : "Средний"}
                    </div>
                  </div>
                </div>
                <div className="w-full h-2 bg-surface-3 rounded-full overflow-hidden">
                  <div className={`h-full rounded-full ${shipper.trustIndex >= 90 ? "bg-success" : shipper.trustIndex >= 75 ? "bg-warning" : "bg-muted-foreground"}`}
                    style={{ width: `${shipper.trustIndex}%` }} />
                </div>
              </div>

              <div className="card-terminal rounded-lg p-4">
                <div className="text-sm font-semibold text-foreground mb-3">Платёжная информация</div>
                {[
                  { label: "Срок оплаты", value: `${shipper.avgPaymentTime} дн.`, icon: Clock },
                  { label: "Успешных рейсов", value: `${shipper.successRate}%`, icon: Star },
                  { label: "Отзывов", value: shipper.reviewCount.toString(), icon: Star },
                  { label: "На платформе с", value: `${shipper.joinedYear} г.`, icon: Building2 },
                ].map(({ label, value, icon: Icon }) => (
                  <div key={label} className="flex items-center justify-between py-2 border-b border-border/30 last:border-0">
                    <div className="flex items-center gap-2 text-xs text-muted-foreground">
                      <Icon className="w-3.5 h-3.5" /> {label}
                    </div>
                    <span className="text-sm font-medium text-foreground">{value}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
