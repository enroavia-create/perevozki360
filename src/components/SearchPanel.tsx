import { useState } from "react";
import { Search, SlidersHorizontal, ChevronDown } from "lucide-react";

export default function SearchPanel() {
  const [from, setFrom] = useState("");
  const [to, setTo] = useState("");
  const [weight, setWeight] = useState("");
  const [type, setType] = useState("");

  return (
    <div className="card-terminal rounded-lg px-4 py-3">
      <div className="flex gap-3 items-center">
        {/* From */}
        <div className="flex-1 min-w-0">
          <label className="text-[9px] text-muted-foreground uppercase tracking-wide font-semibold block mb-1">Откуда</label>
          <div className="relative">
            <input
              value={from}
              onChange={e => setFrom(e.target.value)}
              placeholder="Город отправления"
              className="w-full bg-surface-2 border border-border rounded px-3 py-2 text-sm text-foreground placeholder:text-muted-foreground/50 focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary/30 transition-colors font-mono"
            />
          </div>
        </div>

        {/* Arrow */}
        <div className="text-primary font-bold text-lg shrink-0 mt-4">→</div>

        {/* To */}
        <div className="flex-1 min-w-0">
          <label className="text-[9px] text-muted-foreground uppercase tracking-wide font-semibold block mb-1">Куда</label>
          <input
            value={to}
            onChange={e => setTo(e.target.value)}
            placeholder="Город назначения"
            className="w-full bg-surface-2 border border-border rounded px-3 py-2 text-sm text-foreground placeholder:text-muted-foreground/50 focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary/30 transition-colors font-mono"
          />
        </div>

        {/* Weight */}
        <div className="w-[120px] shrink-0">
          <label className="text-[9px] text-muted-foreground uppercase tracking-wide font-semibold block mb-1">Тоннаж</label>
          <div className="relative">
            <select
              value={weight}
              onChange={e => setWeight(e.target.value)}
              className="w-full bg-surface-2 border border-border rounded px-3 py-2 text-sm text-foreground focus:outline-none focus:border-primary appearance-none cursor-pointer"
            >
              <option value="">Любой</option>
              <option>до 1т</option>
              <option>до 5т</option>
              <option>до 10т</option>
              <option>до 20т</option>
              <option>Негабарит</option>
            </select>
            <ChevronDown className="absolute right-2 top-2.5 w-3.5 h-3.5 text-muted-foreground pointer-events-none" />
          </div>
        </div>

        {/* Type */}
        <div className="w-[140px] shrink-0">
          <label className="text-[9px] text-muted-foreground uppercase tracking-wide font-semibold block mb-1">Тип ТС</label>
          <div className="relative">
            <select
              value={type}
              onChange={e => setType(e.target.value)}
              className="w-full bg-surface-2 border border-border rounded px-3 py-2 text-sm text-foreground focus:outline-none focus:border-primary appearance-none cursor-pointer"
            >
              <option value="">Любой</option>
              <option>Тентованный</option>
              <option>Рефрижератор</option>
              <option>Контейнер</option>
              <option>Бортовой</option>
              <option>Изотерм</option>
              <option>Негабарит</option>
            </select>
            <ChevronDown className="absolute right-2 top-2.5 w-3.5 h-3.5 text-muted-foreground pointer-events-none" />
          </div>
        </div>

        {/* Filters */}
        <div className="shrink-0 mt-4">
          <button className="flex items-center gap-1.5 px-3 py-2 border border-border rounded text-sm text-muted-foreground hover:text-foreground hover:border-primary/50 transition-colors">
            <SlidersHorizontal className="w-3.5 h-3.5" />
            Фильтры
          </button>
        </div>

        {/* Search */}
        <div className="shrink-0 mt-4">
          <button className="flex items-center gap-2 px-5 py-2 bg-primary rounded text-primary-foreground text-sm font-semibold hover:bg-primary/90 transition-colors">
            <Search className="w-4 h-4" />
            Найти
          </button>
        </div>
      </div>
    </div>
  );
}
