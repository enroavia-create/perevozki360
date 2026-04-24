import { useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { useApp } from "@/context/AppContext";
import Header from "@/components/Header";
import { LOADS, DEALS, CARRIERS } from "@/data/index";
import { TrendingUp, Package, Handshake, Star, ChevronRight, DollarSign, Clock, Activity } from "lucide-react";

export default function DashboardCarrierPage() {
  const { user, logout, favorites, deals } = useApp();
  const navigate = useNavigate();

  useEffect(() => {
    if (!user) navigate("/auth/login");
  }, [user]);

  if (!user) return null;

  const myDeals = deals.slice(0, 6);
  const favLoads = LOADS.filter(l => favorites.includes(l.id)).slice(0, 5);
  const activeLoads = LOADS.filter(l => l.status === "active").slice(0, 5);

  return (
    <div className="min-h-screen flex flex-col bg-background">
      <Header />
      <main className="flex-1 overflow-auto">
        <div className="container max-w-[1400px] mx-auto py-4 space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-lg font-bold text-foreground">Личный кабинет перевозчика</h1>
              <p className="text-sm text-muted-foreground">{user.name}</p>
            </div>
            <button onClick={() => { logout(); navigate("/"); }} className="px-3 py-1.5 border border-border rounded text-sm text-muted-foreground hover:text-foreground hover:border-primary/40 transition-colors">
              Выйти
            </button>
          </div>

          {/* KPI */}
          <div className="grid grid-cols-4 gap-4">
            {[
              { label: "Доход за месяц", value: "₽184 500", change: "+12%", icon: DollarSign },
              { label: "Рейсов за месяц", value: "14", change: "+3", icon: Activity },
              { label: "Средний рейс", value: "₽13 178", change: "+8%", icon: TrendingUp },
              { label: "Загрузка ТС", value: "87%", change: "+5%", icon: Package },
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
            {/* My deals */}
            <div className="card-terminal rounded-lg overflow-hidden">
              <div className="flex items-center justify-between px-4 py-3 border-b border-border bg-surface-2">
                <div className="flex items-center gap-2"><Handshake className="w-4 h-4 text-primary" /><span className="text-sm font-semibold text-foreground">Мои сделки</span></div>
                <button onClick={() => navigate("/loads")} className="text-xs text-primary hover:text-primary/80">Найти грузы →</button>
              </div>
              {myDeals.length === 0 ? (
                <div className="py-8 text-center text-sm text-muted-foreground">Нет сделок</div>
              ) : (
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
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>

            {/* Favorites */}
            <div className="card-terminal rounded-lg overflow-hidden">
              <div className="flex items-center justify-between px-4 py-3 border-b border-border bg-surface-2">
                <div className="flex items-center gap-2"><Star className="w-4 h-4 text-primary" /><span className="text-sm font-semibold text-foreground">Избранные грузы ({favorites.length})</span></div>
                <button onClick={() => navigate("/loads")} className="text-xs text-primary hover:text-primary/80">Смотреть все →</button>
              </div>
              {favLoads.length === 0 ? (
                <div className="py-8 text-center text-sm text-muted-foreground">Нет избранных грузов.<br />
                  <button onClick={() => navigate("/loads")} className="text-primary text-xs mt-2 hover:underline">Перейти к грузам</button>
                </div>
              ) : (
                <div className="divide-y divide-border/30">
                  {favLoads.map(l => (
                    <div key={l.id} onClick={() => navigate(`/load/${l.id}`)} className="flex items-center justify-between px-4 py-2.5 hover:bg-surface-2 transition-colors cursor-pointer">
                      <div>
                        <div className="text-sm font-medium text-foreground">{l.from} → {l.to}</div>
                        <div className="text-[11px] text-muted-foreground">{l.type} · {l.weight}т</div>
                      </div>
                      <div className="flex items-center gap-2">
                        <div className="text-sm font-mono text-primary">{l.rate} ₽/км</div>
                        <ChevronRight className="w-4 h-4 text-muted-foreground" />
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>

          {/* Available loads */}
          <div className="card-terminal rounded-lg overflow-hidden">
            <div className="flex items-center justify-between px-4 py-3 border-b border-border bg-surface-2">
              <div className="flex items-center gap-2"><Package className="w-4 h-4 text-primary" /><span className="text-sm font-semibold text-foreground">Рекомендуемые грузы</span></div>
              <button onClick={() => navigate("/loads")} className="text-xs text-primary hover:text-primary/80">Все грузы →</button>
            </div>
            <div className="divide-y divide-border/30">
              {activeLoads.map(l => (
                <div key={l.id} onClick={() => navigate(`/load/${l.id}`)} className="flex items-center justify-between px-4 py-2.5 hover:bg-surface-2 transition-colors cursor-pointer">
                  <div className="flex items-center gap-3">
                    <div className="text-sm font-mono font-bold text-primary w-12">{l.match}%</div>
                    <div>
                      <div className="text-sm font-medium text-foreground">{l.from} → {l.to}</div>
                      <div className="text-[11px] text-muted-foreground">{l.type} · {l.weight}т · {l.distance} км</div>
                    </div>
                  </div>
                  <div className="flex items-center gap-3">
                    <div className="text-sm font-mono text-primary font-semibold">{l.rate} ₽/км</div>
                    <div className="text-sm font-mono text-foreground">{l.total.toLocaleString("ru-RU")} ₽</div>
                    <ChevronRight className="w-4 h-4 text-muted-foreground" />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
