import { useState } from "react";
import { X, Zap, AlertCircle } from "lucide-react";
import { useApp } from "@/context/AppContext";

interface BidModalProps {
  loadId: number;
  open: boolean;
  onClose: () => void;
  currentRate: number;
  distance: number;
}

export default function BidModal({ loadId, open, onClose, currentRate, distance }: BidModalProps) {
  const { placeBid, user } = useApp();
  const [amount, setAmount] = useState(String(Math.round(currentRate * distance / 1000) * 1000));
  const [comment, setComment] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  if (!open) return null;

  const suggestedRate = currentRate;
  const suggestedAmount = Math.round(suggestedRate * distance / 1000) * 1000;
  const enteredAmount = parseInt(amount.replace(/\D/g, "")) || 0;
  const enteredRate = distance > 0 ? Math.round(enteredAmount / distance * 1000) : 0;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    if (!user) { setError("Войдите в систему для отправки ставки"); return; }
    if (enteredAmount < 1000) { setError("Минимальная ставка 1 000 ₽"); return; }
    if (enteredAmount > 10000000) { setError("Ставка слишком высокая"); return; }
    setLoading(true);
    await new Promise(r => setTimeout(r, 800));
    placeBid(loadId, enteredAmount, comment.trim() || undefined);
    setLoading(false);
    onClose();
  };

  return (
    <>
      <div className="fixed inset-0 bg-black/60 z-[60] backdrop-blur-sm" onClick={onClose} />
      <div className="fixed inset-0 z-[70] flex items-center justify-center p-4 pointer-events-none">
        <div className="w-full max-w-md bg-surface-1 border border-border rounded-xl shadow-2xl pointer-events-auto">
          {/* Header */}
          <div className="flex items-center justify-between px-5 py-4 border-b border-border">
            <div className="flex items-center gap-2">
              <Zap className="w-4 h-4 text-primary" />
              <span className="text-sm font-bold text-foreground">Сделать ставку</span>
              <span className="text-xs text-muted-foreground font-mono">Груз #{loadId}</span>
            </div>
            <button onClick={onClose} className="p-1.5 rounded hover:bg-surface-2 transition-colors">
              <X className="w-4 h-4 text-muted-foreground" />
            </button>
          </div>

          <form onSubmit={handleSubmit} className="p-5 space-y-4">
            {/* Suggested */}
            <div className="bg-primary/10 border border-primary/20 rounded px-3 py-2.5">
              <div className="text-[10px] text-muted-foreground uppercase tracking-wide">Ставка заказчика</div>
              <div className="flex items-baseline gap-2 mt-0.5">
                <span className="text-lg font-mono font-bold text-primary">{suggestedAmount.toLocaleString("ru-RU")} ₽</span>
                <span className="text-xs text-muted-foreground">{suggestedRate} ₽/км</span>
              </div>
            </div>

            {/* Amount */}
            <div>
              <label className="text-[10px] text-muted-foreground uppercase tracking-wider font-semibold block mb-1.5">Ваша ставка, ₽</label>
              <input
                type="text"
                value={amount}
                onChange={e => setAmount(e.target.value.replace(/\D/g, ""))}
                placeholder="Введите сумму"
                className="w-full bg-surface-2 border border-border rounded px-3 py-2.5 text-lg font-mono font-bold text-foreground placeholder:text-muted-foreground/50 focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary/30 transition-colors"
              />
              {enteredAmount > 0 && (
                <div className="flex justify-between mt-1.5">
                  <span className="text-[11px] text-muted-foreground">{enteredRate} ₽/км</span>
                  <span className={`text-[11px] font-medium ${enteredAmount <= suggestedAmount ? "text-success" : "text-warning"}`}>
                    {enteredAmount <= suggestedAmount ? `−${((suggestedAmount - enteredAmount) / suggestedAmount * 100).toFixed(1)}% ниже ставки` : `+${((enteredAmount - suggestedAmount) / suggestedAmount * 100).toFixed(1)}% выше ставки`}
                  </span>
                </div>
              )}
            </div>

            {/* Quick amounts */}
            <div>
              <div className="text-[10px] text-muted-foreground mb-1.5">Быстрый выбор:</div>
              <div className="flex gap-2">
                {[0.9, 0.95, 1.0, 1.05].map(mult => {
                  const val = Math.round(suggestedAmount * mult / 1000) * 1000;
                  return (
                    <button key={mult} type="button" onClick={() => setAmount(String(val))}
                      className="flex-1 py-1.5 rounded border border-border text-xs text-muted-foreground hover:text-foreground hover:border-primary/40 transition-colors font-mono">
                      {val.toLocaleString("ru-RU")}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Comment */}
            <div>
              <label className="text-[10px] text-muted-foreground uppercase tracking-wider font-semibold block mb-1.5">Комментарий (необязательно)</label>
              <textarea
                value={comment}
                onChange={e => setComment(e.target.value)}
                placeholder="Опыт перевозки данного типа груза, особые условия..."
                rows={3}
                className="w-full bg-surface-2 border border-border rounded px-3 py-2 text-sm text-foreground placeholder:text-muted-foreground/50 focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary/30 transition-colors resize-none"
              />
            </div>

            {error && (
              <div className="flex items-center gap-2 text-sm text-destructive bg-destructive/10 border border-destructive/20 rounded px-3 py-2">
                <AlertCircle className="w-4 h-4 shrink-0" /> {error}
              </div>
            )}

            <div className="flex gap-2">
              <button type="button" onClick={onClose}
                className="flex-1 py-2.5 border border-border rounded text-sm text-muted-foreground hover:text-foreground hover:border-primary/40 transition-colors">
                Отмена
              </button>
              <button type="submit" disabled={loading}
                className="flex-1 flex items-center justify-center gap-2 bg-primary text-primary-foreground py-2.5 rounded font-semibold text-sm hover:bg-primary/90 disabled:opacity-60 transition-colors">
                {loading ? (
                  <span className="w-4 h-4 border-2 border-primary-foreground/30 border-t-primary-foreground rounded-full animate-spin" />
                ) : <Zap className="w-4 h-4" />}
                {loading ? "Отправляем..." : "Отправить ставку"}
              </button>
            </div>
          </form>
        </div>
      </div>
    </>
  );
}
