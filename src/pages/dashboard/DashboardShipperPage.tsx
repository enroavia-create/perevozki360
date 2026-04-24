import { useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { useApp } from "@/context/AppContext";
import Header from "@/components/Header";
import { LOADS, DEALS } from "@/data/index";
import { Package, Handshake, Clock, TrendingUp, ChevronRight, Plus } from "lucide-react";

export default function DashboardShipperPage() {
  const { user, logout, deals, closeDeal } = useApp();
  const navigate = useNavigate();

  useEffect(() => {
    if (!user) navigate("/auth/login");
  }, [user]);

  if (!user) return null;

  const myDeals = deals.slice(0, 8);
  const activeLoads = LOADS.filter(l => l.status === "active").slice(0, 5);

  return (
    <div className="min-h-screen flex flex-col bg-background">
      <Header />
      <main className="flex-1 overflow-auto">
        <div className="container max-w-[1400px] mx-auto py-4 space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-lg font-bold text-foreground">Личный кабинет заказчика</h1>
              <p className="text-sm text-muted-foreground">{user.name}</p>
            </div>
            <div className="flex items-center gap-2">
              <button onClick={() => navigate("/loads")} className="flex items-center gap-1.5 px-4 py-2 bg-primary text-primary-foreground rounded text-sm font-semibold hover:bg-primary/90 transition-colors">
                <Plus className="w-4 h-4" /> Разместить груз
              </button>
              <button onClick={() => { logout(); navigate("/"); }} className="px-3 py-1.5 border border-border rounded text-sm text-muted-foreground hover:text-foreground hover:border-primary/40 transition-colors">
                Выйти
              </button>
            </div>
          </div>

          {/* KPI */}
          <div className="grid grid-cols-4 gap-4">
            {[
              { label: "Активных грузов", value: "8", change: "+2 сегодня", icon: Package },
              { label: "Сделок в месяц", value: "23", change: "+15%", icon: Handshake },
              { label: "Среднее время закрытия", value: "2.4 ч", change: "-30 мин", icon: Clock },
              { label: "Средняя экономия", value: "4.2%", change: "vs рынок", icon: TrendingUp },
            ].map(({ label, value, change, icon: Icon }) => (
              <div key={label} className="card-terminal rounded-lg p-4">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-[10px] text-muted-foreground uppercase tracking-wide">{label}</span>
                  <Icon className="w-3.5 h-3.5 text-primary" />
                </div>
                <div className="text-2xl font-mono font-black text-foreground">{value}</div>
                <div className="text-xs text-success font-mono mt-1">{change}</div>
              </div>
            ))}
          </div>

          <div className="grid grid-cols-2 gap-4">
            {/* Active deals */}
            <div className="card-terminal rounded-lg overflow-hidden">
              <div className="flex items-center justify-between px-4 py-3 border-b border-border bg-surface-2">
                <div className="flex items-center gap-2"><Handshake className="w-4 h-4 text-primary" /><span className="text-sm font-semibold text-foreground">Мои сделки</span></div>
              </div>
              <div className="divide-y divide-border/30">
                {myDeals.map(d => (
                  <div key={d.id} className="flex items-center justify-between px-4 py-2.5 hover:bg-surface-2 transition-colors">
                    <div>
                      <div className="text-sm font-medium text-foreground">{d.route}</div>
                      <div className="text-[11px] text-muted-foreground font-mono">#{d.id} · {d.createdAt}</div>
                    </div>
                    <div className="flex items-center gap-2">
                      <div className="text-sm font-mono text-foreground">{d.amount.toLocaleString("ru-RU")} ₽</div>
                      <span className={`text-[10px] px-2 py-0.5 rounded border ${d.statusColor}`}>{d.status}</span>
                      {d.status === "В пути" && (
                        <button onClick={() => closeDeal(d.id)} className="text-[10px] px-2 py-0.5 bg-success text-success-foreground rounded hover:bg-success/90 transition-colors font-semibold">
                          Закрыть
                        </button>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* My loads */}
            <div className="card-terminal rounded-lg overflow-hidden">
              <div className="flex items-center justify-between px-4 py-3 border-b border-border bg-surface-2">
                <div className="flex items-center gap-2"><Package className="w-4 h-4 text-primary" /><span className="text-sm font-semibold text-foreground">Мои грузы</span></div>
                <button onClick={() => navigate("/loads")} className="text-xs text-primary hover:text-primary/80">Все →</button>
              </div>
              <div className="divide-y divide-border/30">
                {activeLoads.map(l => (
                  <div key={l.id} onClick={() => navigate(`/load/${l.id}`)} className="flex items-center justify-between px-4 py-2.5 hover:bg-surface-2 transition-colors cursor-pointer">
                    <div>
                      <div className="text-sm font-medium text-foreground">{l.from} → {l.to}</div>
                      <div className="text-[11px] text-muted-foreground">{l.type} · {l.weight}т</div>
                    </div>
                    <div className="flex items-center gap-2">
                      <div className={`text-[10px] px-2 py-0.5 rounded border ${l.status === "active" ? "text-success bg-success/10 border-success/20" : "text-primary bg-primary/10 border-primary/20"}`}>
                        {l.status === "active" ? "Активен" : "В пути"}
                      </div>
                      <ChevronRight className="w-4 h-4 text-muted-foreground" />
                    </div>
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
