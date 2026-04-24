import Header from "@/components/Header";
import MarketTicker from "@/components/MarketTicker";
import SearchPanel from "@/components/SearchPanel";
import LiveCargoFeed from "@/components/LiveCargoFeed";
import MarketIndex from "@/components/MarketIndex";
import SmartMatch from "@/components/SmartMatch";
import LogisticsHeatmap from "@/components/LogisticsHeatmap";
import TrustIndex from "@/components/TrustIndex";
import ActiveDeals from "@/components/ActiveDeals";
import KPIDashboard from "@/components/KPIDashboard";
import RateForecast from "@/components/RateForecast";

const Index = () => {
  return (
    <div className="min-h-screen flex flex-col bg-background">
      {/* Fixed Header */}
      <Header />

      {/* Market Ticker */}
      <MarketTicker />

      {/* Main Content */}
      <main className="flex-1 overflow-auto">
        <div className="container max-w-[1600px] mx-auto py-4 space-y-4">

          {/* Search Panel */}
          <SearchPanel />

          {/* Row 1: Live Feed + Right Column */}
          <div className="grid grid-cols-[1fr_340px] gap-4">
            {/* Live Cargo Feed */}
            <LiveCargoFeed />

            {/* Right: Stats + Deals */}
            <ActiveDeals />
          </div>

          {/* Row 2: Smart Match + Rate Forecast */}
          <div className="grid grid-cols-[1fr_340px] gap-4">
            <SmartMatch />
            <RateForecast />
          </div>

          {/* Row 3: Market Index */}
          <MarketIndex />

          {/* Row 4: Heatmap + Trust Index */}
          <div className="grid grid-cols-[1fr_360px] gap-4">
            <LogisticsHeatmap />
            <TrustIndex />
          </div>

          {/* KPI Dashboard */}
          <KPIDashboard />

          {/* Footer */}
          <div className="border-t border-border pt-4 pb-6 flex items-center justify-between">
            <div className="flex items-center gap-2">
              <span className="text-xs font-black text-primary">ПЕРЕВОЗКИ360</span>
              <span className="text-xs text-muted-foreground">— Интеллектуальная логистическая платформа</span>
            </div>
            <div className="flex items-center gap-4 text-[11px] text-muted-foreground">
              <span>Версия 2.4.1</span>
              <span>·</span>
              <span>© 2025 Перевозки360</span>
              <span>·</span>
              <a href="#" className="hover:text-foreground">Документация</a>
              <span>·</span>
              <a href="#" className="hover:text-foreground">Поддержка</a>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
};

export default Index;
