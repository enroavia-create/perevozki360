import { useState, useEffect } from "react";

const tickers = [
  { route: "МСК→СПб", rate: "58 ₽/км", change: "+2.1%", up: true },
  { route: "МСК→КЗН", rate: "63 ₽/км", change: "+4.2%", up: true },
  { route: "ЕКБ→МСК", rate: "71 ₽/км", change: "-1.4%", up: false },
  { route: "НСК→ЕКБ", rate: "82 ₽/км", change: "+3.8%", up: true },
  { route: "КРД→МСК", rate: "67 ₽/км", change: "+0.6%", up: true },
  { route: "РНД→МСК", rate: "69 ₽/км", change: "-2.8%", up: false },
  { route: "СМР→УФА", rate: "54 ₽/км", change: "+1.9%", up: true },
  { route: "ВЛД→ХБР", rate: "95 ₽/км", change: "+8.9%", up: true },
  { route: "ЧБ→ЕКБ", rate: "48 ₽/км", change: "+2.2%", up: true },
  { route: "НН→МСК", rate: "61 ₽/км", change: "+3.7%", up: true },
];

export default function MarketTicker() {
  const doubled = [...tickers, ...tickers];

  return (
    <div className="w-full overflow-hidden bg-surface-2 border-b border-border py-1.5">
      <div className="flex items-center">
        {/* Label */}
        <div className="shrink-0 flex items-center gap-2 px-3 border-r border-border mr-2 pr-3">
          <span className="blink w-1.5 h-1.5 rounded-full bg-primary" />
          <span className="text-[10px] font-bold text-primary uppercase tracking-widest">LIVE</span>
        </div>
        {/* Scrolling ticker */}
        <div className="flex-1 overflow-hidden">
          <div className="flex gap-6 ticker-scroll whitespace-nowrap" style={{ width: "max-content" }}>
            {doubled.map((t, i) => (
              <div key={i} className="flex items-center gap-2 shrink-0">
                <span className="text-[11px] font-mono text-muted-foreground">{t.route}</span>
                <span className="text-[11px] font-mono font-bold text-foreground">{t.rate}</span>
                <span className={`text-[10px] font-mono font-bold ${t.up ? "text-success" : "text-destructive"}`}>
                  {t.change}
                </span>
                <span className="text-muted-foreground/30">·</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
