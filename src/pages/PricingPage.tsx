import { Check, Zap, Building2, Crown } from "lucide-react";
import Header from "@/components/Header";
import { useNavigate } from "react-router-dom";

const plans = [
  {
    name: "Базовый",
    price: "Бесплатно",
    priceNum: null,
    icon: Zap,
    color: "text-muted-foreground",
    borderColor: "border-border",
    features: [
      "До 10 грузов в месяц",
      "Доступ к ленте грузов",
      "Базовый поиск",
      "Профиль компании",
      "Email-уведомления",
    ],
    disabled: ["Smart Match AI", "Аналитика рынка", "Приоритетный показ", "API-доступ", "Персональный менеджер"],
  },
  {
    name: "Профессиональный",
    price: "5 900 ₽/мес",
    priceNum: 5900,
    icon: Building2,
    color: "text-primary",
    borderColor: "border-primary",
    badge: "Популярный",
    features: [
      "Неограниченные грузы",
      "Smart Match AI (приоритет)",
      "Аналитика ставок",
      "Индекс доверия",
      "Прогноз ставок",
      "Тепловая карта",
      "SMS + Push уведомления",
      "Приоритетный показ",
    ],
    disabled: ["API-доступ", "Персональный менеджер"],
  },
  {
    name: "Корпоративный",
    price: "19 900 ₽/мес",
    priceNum: 19900,
    icon: Crown,
    color: "text-warning",
    borderColor: "border-warning/50",
    badge: "Для бизнеса",
    features: [
      "Всё из Профессионального",
      "API-доступ",
      "Персональный менеджер",
      "Белый лейбл",
      "Командные аккаунты (до 20)",
      "SLA 99.9%",
      "Кастомная аналитика",
      "Приоритетная поддержка 24/7",
      "Выгрузка данных",
    ],
    disabled: [],
  },
];

export default function PricingPage() {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen flex flex-col bg-background">
      <Header />
      <main className="flex-1 overflow-auto">
        <div className="container max-w-[1200px] mx-auto py-8 space-y-8">
          <div className="text-center">
            <h1 className="text-2xl font-black text-foreground mb-2">Тарифные планы</h1>
            <p className="text-sm text-muted-foreground">Выберите план, подходящий для вашего бизнеса</p>
          </div>

          <div className="grid grid-cols-3 gap-6">
            {plans.map((plan) => (
              <div key={plan.name} className={`card-terminal rounded-xl p-6 border ${plan.borderColor} relative flex flex-col`}>
                {plan.badge && (
                  <div className="absolute -top-3 left-1/2 -translate-x-1/2">
                    <span className={`px-3 py-1 text-[10px] font-bold rounded-full ${plan.color === "text-primary" ? "bg-primary text-primary-foreground" : "bg-warning text-warning-foreground"}`}>
                      {plan.badge}
                    </span>
                  </div>
                )}

                <div className="mb-4">
                  <div className="flex items-center gap-2 mb-3">
                    <div className={`w-8 h-8 rounded-lg bg-surface-3 flex items-center justify-center`}>
                      <plan.icon className={`w-4 h-4 ${plan.color}`} />
                    </div>
                    <span className="text-sm font-bold text-foreground">{plan.name}</span>
                  </div>
                  <div className={`text-3xl font-mono font-black ${plan.color}`}>{plan.price}</div>
                  {plan.priceNum && <div className="text-[11px] text-muted-foreground mt-1">+ НДС 20%</div>}
                </div>

                <div className="flex-1 space-y-2 mb-6">
                  {plan.features.map(f => (
                    <div key={f} className="flex items-start gap-2 text-sm">
                      <Check className="w-4 h-4 text-success shrink-0 mt-0.5" />
                      <span className="text-foreground">{f}</span>
                    </div>
                  ))}
                  {plan.disabled.map(f => (
                    <div key={f} className="flex items-start gap-2 text-sm">
                      <div className="w-4 h-4 flex items-center justify-center shrink-0 mt-0.5">
                        <div className="w-3 h-0.5 bg-border rounded" />
                      </div>
                      <span className="text-muted-foreground/50">{f}</span>
                    </div>
                  ))}
                </div>

                <button
                  onClick={() => navigate("/auth/register")}
                  className={`w-full py-2.5 rounded font-semibold text-sm transition-colors ${
                    plan.priceNum
                      ? plan.color === "text-primary"
                        ? "bg-primary text-primary-foreground hover:bg-primary/90"
                        : "bg-warning text-warning-foreground hover:bg-warning/90"
                      : "border border-border text-muted-foreground hover:text-foreground hover:border-primary/40"
                  }`}
                >
                  {plan.priceNum ? "Подключить" : "Начать бесплатно"}
                </button>
              </div>
            ))}
          </div>

          {/* Comparison table */}
          <div className="card-terminal rounded-lg overflow-hidden">
            <div className="px-4 py-3 border-b border-border bg-surface-2">
              <span className="text-sm font-semibold text-foreground">Сравнение планов</span>
            </div>
            <div className="divide-y divide-border/30">
              {[
                { feature: "Количество грузов", base: "10/мес", pro: "∞", corp: "∞" },
                { feature: "Smart Match AI", base: "—", pro: "✓", corp: "✓" },
                { feature: "Аналитика ставок", base: "—", pro: "✓", corp: "✓" },
                { feature: "Прогноз ставок", base: "—", pro: "✓", corp: "✓" },
                { feature: "Тепловая карта", base: "—", pro: "✓", corp: "✓" },
                { feature: "API-доступ", base: "—", pro: "—", corp: "✓" },
                { feature: "Персональный менеджер", base: "—", pro: "—", corp: "✓" },
                { feature: "Поддержка", base: "Email", pro: "Email+Chat", corp: "24/7 Priority" },
              ].map(({ feature, base, pro, corp }) => (
                <div key={feature} className="grid grid-cols-4 px-4 py-2.5 hover:bg-surface-2 transition-colors">
                  <span className="text-sm text-muted-foreground">{feature}</span>
                  {[base, pro, corp].map((v, i) => (
                    <span key={i} className={`text-sm text-center font-mono ${v === "—" ? "text-muted-foreground/40" : v === "✓" ? "text-success" : "text-foreground"}`}>{v}</span>
                  ))}
                </div>
              ))}
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
