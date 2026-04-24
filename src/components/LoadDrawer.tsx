import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { X, MapPin, Package, Clock, Star, ChevronRight, Zap, Users } from "lucide-react";
import { getLoadById, getBidsForLoad } from "@/data/index";
import { useApp } from "@/context/AppContext";
import BidModal from "@/components/BidModal";

interface LoadDrawerProps {
  loadId: number | null;
  open: boolean;
  onClose: () => void;
}

export default function LoadDrawer({ loadId, open, onClose }: LoadDrawerProps) {
  const navigate = useNavigate();
  const { favorites, toggleFavorite, placeBid, acceptBid, user } = useApp();
  const [bidModalOpen, setBidModalOpen] = useState(false);

  const load = loadId ? getLoadById(loadId) : null;
  const bids = loadId ? getBidsForLoad(loadId) : [];

  if (!open || !load) return null;

  const minBid = bids.length > 0 ? Math.min(...bids.map(b => b.amount)) : null;
  const maxBid = bids.length > 0 ? Math.max(...bids.map(b => b.amount)) : null;
  const myRank = minBid ? Math.round((1 - (load.total - minBid) / load.total) * 100) : null;

  const riskLabel = load.match >= 88 ? "Низкий" : load.match >= 75 ? "Средний" : "Высокий";
  const riskColor = load.match >= 88 ? "text-success bg-success/10 border-success/20" : load.match >= 75 ? "text-warning bg-warning/10 border-warning/20" : "text-destructive bg-destructive/10 border-destructive/20";
  const isFav = favorites.includes(load.id);

  return (
    <>
      {/* Backdrop */}
      <div
        className="fixed inset-0 bg-black/50 z-40 backdrop-blur-sm"
        onClick={onClose}
      />

      {/* Drawer */}
      <div className="fixed right-0 top-0 h-full w-[480px] bg-surface-1 border-l border-border z-50 flex flex-col shadow-2xl overflow-hidden">
        {/* Header */}
        <div className="flex items-center justify-between px-5 py-4 border-b border-border bg-surface-2 shrink-0">
          <div>
            <div className="flex items-center gap-2 text-base font-bold text-foreground">
              <MapPin className="w-4 h-4 text-primary" />
              {load.from} → {load.to}
            </div>
            <div className="text-xs text-muted-foreground mt-0.5">Груз #{load.id} · {load.distance} км</div>
          </div>
          <div className="flex items-center gap-2">
            <button onClick={() => toggleFavorite(load.id)} className="p-2 rounded hover:bg-surface-3 transition-colors">
              <Star className={`w-4 h-4 ${isFav ? "fill-primary text-primary" : "text-muted-foreground"}`} />
            </button>
            <button onClick={onClose} className="p-2 rounded hover:bg-surface-3 transition-colors">
              <X className="w-4 h-4 text-muted-foreground" />
            </button>
          </div>
        </div>

        {/* Content */}
        <div className="flex-1 overflow-y-auto p-5 space-y-4">
          {/* Main details */}
          <div className="grid grid-cols-2 gap-2">
            {[
              { label: "Тип ТС", value: load.type },
              { label: "Груз", value: load.cargoName },
              { label: "Вес", value: `${load.weight} т` },
              { label: "Объём", value: `${load.volume} м³` },
              { label: "Ставка", value: `${load.rate} ₽/км` },
              { label: "Стоимость", value: `${load.total.toLocaleString("ru-RU")} ₽` },
              { label: "Погрузка", value: load.loadingType },
              { label: "Оплата", value: load.paymentTerms },
            ].map(({ label, value }) => (
              <div key={label} className="bg-surface-2 rounded px-3 py-2">
                <div className="text-[10px] text-muted-foreground">{label}</div>
                <div className="text-sm font-medium text-foreground mt-0.5">{value}</div>
              </div>
            ))}
          </div>

          {/* Risk + Match */}
          <div className="flex gap-2">
            <div className={`flex-1 px-3 py-2 rounded border text-center ${riskColor}`}>
              <div className="text-[10px] uppercase tracking-wide">Риск сделки</div>
              <div className="text-sm font-bold mt-0.5">{riskLabel}</div>
            </div>
            <div className="flex-1 px-3 py-2 rounded border border-primary/20 bg-primary/10 text-center">
              <div className="text-[10px] text-muted-foreground uppercase tracking-wide">AI Match</div>
              <div className="text-sm font-bold text-primary mt-0.5">{load.match}%</div>
            </div>
          </div>

          {/* Bids section */}
          <div>
            <div className="flex items-center justify-between mb-2">
              <div className="flex items-center gap-2">
                <Users className="w-4 h-4 text-primary" />
                <span className="text-sm font-semibold text-foreground">Ставки ({bids.length})</span>
              </div>
              {myRank !== null && (
                <span className="text-xs text-muted-foreground">Вы опережаете {myRank}% участников</span>
              )}
            </div>

            {bids.length === 0 ? (
              <div className="bg-surface-2 rounded py-6 text-center text-sm text-muted-foreground">
                Ставок пока нет. Будьте первым!
              </div>
            ) : (
              <div className="space-y-1.5">
                {bids.slice(0, 5).map((bid, idx) => (
                  <div key={bid.id} className="flex items-center justify-between bg-surface-2 rounded px-3 py-2">
                    <div className="flex items-center gap-2">
                      <span className="text-xs text-muted-foreground font-mono w-4">#{idx + 1}</span>
                      <div>
                        <div className="text-xs font-medium text-foreground">{bid.carrierName}</div>
                        <div className="text-[10px] text-muted-foreground">{bid.ratePerKm} ₽/км</div>
                      </div>
                    </div>
                    <div className="flex items-center gap-2">
                      <div className="text-sm font-mono font-bold text-foreground">{bid.amount.toLocaleString("ru-RU")} ₽</div>
                      {user?.role === "shipper" && bid.status === "pending" && (
                        <button onClick={() => acceptBid(bid.id)}
                          className="px-2 py-1 bg-success text-success-foreground rounded text-[10px] font-semibold hover:bg-success/90 transition-colors">
                          Принять
                        </button>
                      )}
                    </div>
                  </div>
                ))}
                {bids.length > 5 && (
                  <div className="text-center text-xs text-muted-foreground pt-1">+{bids.length - 5} ещё</div>
                )}
              </div>
            )}
          </div>

          {/* Description */}
          <div className="bg-surface-2 rounded px-3 py-3">
            <div className="text-[10px] text-muted-foreground uppercase tracking-wide mb-1">Описание</div>
            <div className="text-sm text-foreground">{load.description}</div>
          </div>
        </div>

        {/* Footer actions */}
        <div className="px-5 py-4 border-t border-border bg-surface-2 shrink-0 space-y-2">
          {user?.role === "carrier" && (
            <button
              onClick={() => setBidModalOpen(true)}
              className="w-full flex items-center justify-center gap-2 bg-primary text-primary-foreground py-2.5 rounded font-semibold text-sm hover:bg-primary/90 transition-colors"
            >
              <Zap className="w-4 h-4" /> Откликнуться / Перебить ставку
            </button>
          )}
          <button
            onClick={() => { onClose(); navigate(`/load/${load.id}`); }}
            className="w-full flex items-center justify-center gap-2 border border-border text-foreground py-2 rounded text-sm hover:border-primary/40 hover:bg-surface-2 transition-colors"
          >
            Подробнее <ChevronRight className="w-4 h-4" />
          </button>
        </div>
      </div>

      <BidModal
        loadId={load.id}
        open={bidModalOpen}
        onClose={() => setBidModalOpen(false)}
        currentRate={load.rate}
        distance={load.distance}
      />
    </>
  );
}
