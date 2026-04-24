import { useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { useApp } from "@/context/AppContext";
import Header from "@/components/Header";
import { LOADS, CARRIERS, SHIPPERS, DEALS } from "@/data/index";
import { Package, Truck, Building2, Handshake, TrendingUp, Shield } from "lucide-react";

export default function DashboardAdminPage() {
  const { user, logout } = useApp();
  const navigate = useNavigate();

  useEffect(() => {
    if (!user || user.role !== "admin") navigate("/auth/login");
  }, [user]);

  if (!user) return null;

  const activeLoads = LOADS.filter(l => l.status === "active").length;
  const verifiedCarriers = CARRIERS.filter(c => c.verified).length;
  const verifiedShippers = SHIPPERS.filter(s => s.verified).length;
  const completedDeals = DEALS.filter(d => d.status === "Завершена").length;

  return (
    <div className="min-h-screen flex flex-col bg-background">
      <Header />
      <main className="flex-1 overflow-auto">
        <div className="container max-w-[1400px] mx-auto py-4 space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-lg font-bold text-foreground">Панель администратора</h1>
              <p className="text-sm text-muted-foreground">Перевозки360 · Управление платформой</p>
            </div>
            <button onClick={() => { logout(); navigate("/"); }} className="px-3 py-1.5 border border-border rounded text-sm text-muted-foreground hover:text-foreground hover:border-primary/40 transition-colors">
              Выйти
            </button>
          </div>

          {/* Overview KPIs */}
          <div className="grid grid-cols-4 gap-4">
            {[
              { label: "Активных грузов", value: activeLoads, icon: Package, color: "text-primary" },
              { label: "Перевозчиков", value: CARRIERS.length, icon: Truck, color: "text-info" },
              { label: "Заказчиков", value: SHIPPERS.length, icon: Building2, color: "text-success" },
              { label: "Завершённых сделок", value: completedDeals, icon: Handshake, color: "text-warning" },
            ].map(({ label, value, icon: Icon, color }) => (
              <div key={label} className="card-terminal rounded-lg p-4">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-[10px] text-muted-foreground uppercase tracking-wide">{label}</span>
                  <Icon className={`w-3.5 h-3.5 ${color}`} />
                </div>
                <div className="text-3xl font-mono font-black text-foreground">{value.toLocaleString("ru-RU")}</div>
              </div>
            ))}
          </div>

          <div className="grid grid-cols-2 gap-4">
            {/* Verification queue */}
            <div className="card-terminal rounded-lg overflow-hidden">
              <div className="flex items-center gap-2 px-4 py-3 border-b border-border bg-surface-2">
                <Shield className="w-4 h-4 text-primary" />
                <span className="text-sm font-semibold text-foreground">Очередь верификации</span>
                <span className="ml-auto text-xs text-muted-foreground">{CARRIERS.filter(c => !c.verified).length + SHIPPERS.filter(s => !s.verified).length} заявок</span>
              </div>
              <div className="divide-y divide-border/30">
                {CARRIERS.filter(c => !c.verified).slice(0, 4).map(c => (
                  <div key={c.id} className="flex items-center justify-between px-4 py-2.5">
                    <div>
                      <div className="text-sm font-medium text-foreground">{c.name}</div>
                      <div className="text-[11px] text-muted-foreground">Перевозчик · {c.city}</div>
                    </div>
                    <div className="flex gap-2">
                      <button className="px-2 py-1 bg-success text-success-foreground rounded text-[10px] font-semibold hover:bg-success/90 transition-colors">Принять</button>
                      <button className="px-2 py-1 bg-destructive/20 text-destructive rounded text-[10px] font-semibold hover:bg-destructive/30 transition-colors">Отклонить</button>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Recent deals */}
            <div className="card-terminal rounded-lg overflow-hidden">
              <div className="flex items-center gap-2 px-4 py-3 border-b border-border bg-surface-2">
                <TrendingUp className="w-4 h-4 text-primary" />
                <span className="text-sm font-semibold text-foreground">Последние сделки</span>
              </div>
              <div className="divide-y divide-border/30">
                {DEALS.slice(0, 5).map(d => (
                  <div key={d.id} className="flex items-center justify-between px-4 py-2.5">
                    <div>
                      <div className="text-sm font-medium text-foreground">{d.route}</div>
                      <div className="text-[11px] text-muted-foreground font-mono">#{d.id}</div>
                    </div>
                    <div className="flex items-center gap-2">
                      <div className="text-sm font-mono text-foreground">{d.amount.toLocaleString("ru-RU")} ₽</div>
                      <span className={`text-[10px] px-2 py-0.5 rounded border ${d.statusColor}`}>{d.status}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Platform stats */}
          <div className="grid grid-cols-4 gap-4">
            {[
              { label: "Верифиц. перевозчиков", value: `${verifiedCarriers}/${CARRIERS.length}` },
              { label: "Верифиц. заказчиков", value: `${verifiedShippers}/${SHIPPERS.length}` },
              { label: "Среднее доверие (перев.)", value: `${Math.round(CARRIERS.reduce((s, c) => s + c.trustIndex, 0) / CARRIERS.length)}/100` },
              { label: "Оборот (демо)", value: "₽84.2М" },
            ].map(({ label, value }) => (
              <div key={label} className="card-terminal rounded-lg px-4 py-3">
                <div className="text-[10px] text-muted-foreground uppercase tracking-wide mb-1">{label}</div>
                <div className="text-xl font-mono font-black text-foreground">{value}</div>
              </div>
            ))}
          </div>
        </div>
      </main>
    </div>
  );
}
