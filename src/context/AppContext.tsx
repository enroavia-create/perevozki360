import { createContext, useContext, useState, useEffect, ReactNode } from "react";
import { Load, Bid, Deal, DemoUser, DEMO_USERS, LOADS, BIDS, DEALS, UserRole } from "@/data/index";
import { toast } from "@/hooks/use-toast";

interface AppUser {
  email: string;
  role: UserRole;
  name: string;
  companyId: number;
}

interface AppState {
  // Auth
  user: AppUser | null;
  login: (email: string, password: string) => boolean;
  logout: () => void;

  // Loads
  loads: Load[];
  favorites: number[];
  toggleFavorite: (loadId: number) => void;

  // Bids
  bids: Bid[];
  placeBid: (loadId: number, amount: number, comment?: string) => void;
  acceptBid: (bidId: number) => void;

  // Deals
  deals: Deal[];
  closeDeal: (dealId: number) => void;

  // UI state
  selectedLoadId: number | null;
  setSelectedLoadId: (id: number | null) => void;
}

const AppContext = createContext<AppState | null>(null);

export function AppProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<AppUser | null>(() => {
    try {
      const stored = localStorage.getItem("p360_user");
      return stored ? JSON.parse(stored) : null;
    } catch {
      return null;
    }
  });

  const [loads, setLoads] = useState<Load[]>(LOADS);
  const [bids, setBids] = useState<Bid[]>(BIDS);
  const [deals, setDeals] = useState<Deal[]>(DEALS);
  const [favorites, setFavorites] = useState<number[]>(() => {
    try {
      const stored = localStorage.getItem("p360_favorites");
      return stored ? JSON.parse(stored) : [];
    } catch {
      return [];
    }
  });
  const [selectedLoadId, setSelectedLoadId] = useState<number | null>(null);

  useEffect(() => {
    localStorage.setItem("p360_favorites", JSON.stringify(favorites));
  }, [favorites]);

  const login = (email: string, password: string): boolean => {
    const found = DEMO_USERS.find(
      u => u.email.toLowerCase() === email.toLowerCase() && u.password === password
    );
    if (found) {
      const appUser: AppUser = {
        email: found.email,
        role: found.role,
        name: found.name,
        companyId: found.companyId,
      };
      setUser(appUser);
      localStorage.setItem("p360_user", JSON.stringify(appUser));
      return true;
    }
    return false;
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem("p360_user");
  };

  const toggleFavorite = (loadId: number) => {
    setFavorites(prev => {
      const next = prev.includes(loadId)
        ? prev.filter(id => id !== loadId)
        : [...prev, loadId];
      if (!prev.includes(loadId)) {
        toast({ title: "Добавлено в избранное", description: `Груз #${loadId}` });
      } else {
        toast({ title: "Удалено из избранного", description: `Груз #${loadId}` });
      }
      return next;
    });
  };

  const placeBid = (loadId: number, amount: number, comment?: string) => {
    const load = loads.find(l => l.id === loadId);
    if (!load) return;
    const newBid: Bid = {
      id: 9000 + bids.length + 1,
      loadId,
      carrierId: user?.companyId || 1,
      carrierName: user?.name || "Мой профиль",
      amount,
      ratePerKm: Math.round(amount / load.distance * 1000),
      createdAt: new Date().toLocaleTimeString("ru-RU", { hour: "2-digit", minute: "2-digit" }),
      status: "pending",
      comment,
    };
    setBids(prev => [newBid, ...prev]);
    toast({ title: "✅ Ставка отправлена", description: `${amount.toLocaleString("ru-RU")} ₽ на груз #${loadId}` });
  };

  const acceptBid = (bidId: number) => {
    setBids(prev => prev.map(b => b.id === bidId ? { ...b, status: "accepted" } : b));
    const bid = bids.find(b => b.id === bidId);
    if (bid) {
      setLoads(prev => prev.map(l => l.id === bid.loadId ? { ...l, status: "in_progress" } : l));
      const load = loads.find(l => l.id === bid.loadId);
      if (load) {
        const newDeal: Deal = {
          id: 5000 + deals.length + 1,
          loadId: bid.loadId,
          carrierId: bid.carrierId,
          shipperId: load.shipperId,
          route: `${load.from} → ${load.to}`,
          amount: bid.amount,
          status: "Подтверждена",
          createdAt: "только что",
          statusColor: "text-info bg-info/10 border-info/20",
        };
        setDeals(prev => [newDeal, ...prev]);
        toast({ title: "🤝 Груз принят!", description: `Сделка #${newDeal.id} создана` });
      }
    }
  };

  const closeDeal = (dealId: number) => {
    setDeals(prev =>
      prev.map(d => d.id === dealId
        ? { ...d, status: "Завершена", statusColor: "text-success bg-success/10 border-success/20" }
        : d
      )
    );
    toast({ title: "✅ Сделка закрыта", description: `Сделка #${dealId} завершена` });
  };

  return (
    <AppContext.Provider value={{
      user, login, logout,
      loads, favorites, toggleFavorite,
      bids, placeBid, acceptBid,
      deals, closeDeal,
      selectedLoadId, setSelectedLoadId,
    }}>
      {children}
    </AppContext.Provider>
  );
}

export function useApp() {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error("useApp must be used inside AppProvider");
  return ctx;
}
