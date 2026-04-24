import { useState } from "react";
import { HelpCircle, ChevronDown, ChevronUp, MessageSquare, Phone, Mail } from "lucide-react";
import Header from "@/components/Header";

const faqs = [
  { q: "Как разместить груз на платформе?", a: "Нажмите кнопку «Разместить груз» в разделе «Все грузы» или в вашем личном кабинете. Заполните маршрут, характеристики груза и условия оплаты. Объявление появится в ленте немедленно." },
  { q: "Как работает система Smart Match AI?", a: "AI-алгоритм анализирует маршруты перевозчика, тип транспорта, историю рейсов и среднюю ставку. На основе этих данных система присваивает каждому грузу процент совместимости (Match Score). Грузы с высоким Match Score отображаются первыми." },
  { q: "Что такое Индекс доверия?", a: "Индекс доверия — это числовой показатель от 0 до 100, рассчитываемый на основе: процента выполненных рейсов, среднего времени подтверждения, количества отмен, наличия споров и отзывов контрагентов." },
  { q: "Как безопасно оплатить рейс?", a: "Рекомендуем использовать безналичный расчёт через платформу. Средства хранятся на эскроу-счёте до подтверждения доставки обеими сторонами. Наличный расчёт — на усмотрение сторон, без гарантий платформы." },
  { q: "Как работает скоринг риска сделки?", a: "Перед каждой сделкой система оценивает риск на основе: истории компании, текущего рейтинга, статистики споров и рыночных данных по направлению. Результат: Низкий / Средний / Высокий риск." },
  { q: "Можно ли отменить размещённый груз?", a: "Да, заказчик может отменить груз до момента подтверждения сделки. Частые отмены негативно влияют на Индекс доверия. За отмену после подтверждения взимается комиссия 3% от суммы." },
  { q: "Как стать верифицированным пользователем?", a: "Верификация проходит в разделе «Профиль» → «Верификация». Требуется: загрузить ИНН, ОГРН/ОГРНИП, водительское удостоверение (для перевозчиков). Срок проверки — 1 рабочий день." },
  { q: "Какие форматы оплаты доступны перевозчику?", a: "Платформа поддерживает: наличный расчёт при загрузке, безналичный расчёт (1-14 дней), предоплату 50%. Условия оплаты указываются заказчиком при размещении груза." },
];

export default function HelpPage() {
  const [open, setOpen] = useState<number | null>(null);

  return (
    <div className="min-h-screen flex flex-col bg-background">
      <Header />
      <main className="flex-1 overflow-auto">
        <div className="container max-w-[900px] mx-auto py-8 space-y-8">
          <div className="text-center">
            <h1 className="text-2xl font-black text-foreground mb-2">Помощь и поддержка</h1>
            <p className="text-sm text-muted-foreground">Ответы на частые вопросы и контакты службы поддержки</p>
          </div>

          {/* Support contacts */}
          <div className="grid grid-cols-3 gap-4">
            {[
              { icon: MessageSquare, label: "Онлайн-чат", value: "Доступен 9:00–21:00", sub: "Ответ за 5 минут", action: "Начать чат" },
              { icon: Phone, label: "Телефон", value: "8 800 123-45-67", sub: "Бесплатно по РФ", action: "Позвонить" },
              { icon: Mail, label: "Email", value: "support@p360.ru", sub: "Ответ за 24 часа", action: "Написать" },
            ].map(({ icon: Icon, label, value, sub, action }) => (
              <div key={label} className="card-terminal rounded-lg p-4 text-center">
                <div className="w-10 h-10 bg-primary/20 rounded-full flex items-center justify-center mx-auto mb-3">
                  <Icon className="w-5 h-5 text-primary" />
                </div>
                <div className="text-xs text-muted-foreground mb-1">{label}</div>
                <div className="text-sm font-semibold text-foreground">{value}</div>
                <div className="text-[11px] text-muted-foreground mb-3">{sub}</div>
                <button className="w-full py-1.5 border border-primary/30 rounded text-xs text-primary hover:bg-primary/10 transition-colors">
                  {action}
                </button>
              </div>
            ))}
          </div>

          {/* FAQ */}
          <div>
            <div className="flex items-center gap-2 mb-4">
              <HelpCircle className="w-5 h-5 text-primary" />
              <h2 className="text-base font-bold text-foreground">Частые вопросы</h2>
            </div>
            <div className="space-y-2">
              {faqs.map((faq, i) => (
                <div key={i} className="card-terminal rounded-lg overflow-hidden">
                  <button
                    onClick={() => setOpen(open === i ? null : i)}
                    className="w-full flex items-center justify-between px-4 py-3 hover:bg-surface-2 transition-colors text-left"
                  >
                    <span className="text-sm font-medium text-foreground">{faq.q}</span>
                    {open === i
                      ? <ChevronUp className="w-4 h-4 text-primary shrink-0" />
                      : <ChevronDown className="w-4 h-4 text-muted-foreground shrink-0" />
                    }
                  </button>
                  {open === i && (
                    <div className="px-4 pb-4 text-sm text-muted-foreground border-t border-border/40 pt-3">
                      {faq.a}
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
