import { Truck, Bell, User, ChevronDown, LayoutDashboard, Package, BarChart2, Shield, Settings, LogIn } from "lucide-react";
import { useNavigate, useLocation } from "react-router-dom";
import { useApp } from "@/context/AppContext";

const navItems = [
  { icon: LayoutDashboard, label: "Терминал", path: "/" },
  { icon: Package, label: "Грузы", path: "/loads" },
  { icon: Truck, label: "Перевозчики", path: "/carriers" },
  { icon: BarChart2, label: "Аналитика", path: "/analytics" },
  { icon: Shield, label: "Безопасность", path: "/help" },
];

export default function Header() {
  const navigate = useNavigate();
  const location = useLocation();
  const { user, logout } = useApp();

  const dashboardPath = user?.role === "admin" ? "/dashboard/admin" : user?.role === "shipper" ? "/dashboard/shipper" : "/dashboard/carrier";

  return (
    <header className="h-12 flex items-center justify-between px-4 bg-surface-1 border-b border-border shrink-0">
      {/* Logo */}
      <div className="flex items-center gap-3">
        <button onClick={() => navigate("/")} className="flex items-center gap-2 hover:opacity-80 transition-opacity">
          <div className="w-7 h-7 bg-primary rounded flex items-center justify-center">
            <Truck className="w-4 h-4 text-primary-foreground" />
          </div>
          <div>
            <span className="text-sm font-black text-foreground tracking-tight">ПЕРЕВОЗКИ</span>
            <span className="text-sm font-black text-primary tracking-tight">360</span>
          </div>
        </button>

        {/* Nav */}
        <nav className="flex items-center ml-4 gap-0.5">
          {navItems.map(item => {
            const isActive = item.path === "/" ? location.pathname === "/" : location.pathname.startsWith(item.path);
            return (
              <button
                key={item.label}
                onClick={() => navigate(item.path)}
                className={`flex items-center gap-1.5 px-3 py-1.5 rounded text-xs font-medium transition-colors ${
                  isActive
                    ? "bg-primary/15 text-primary"
                    : "text-muted-foreground hover:text-foreground hover:bg-surface-2"
                }`}
              >
                <item.icon className="w-3.5 h-3.5" />
                {item.label}
              </button>
            );
          })}
        </nav>
      </div>

      {/* Right */}
      <div className="flex items-center gap-2">
        {user ? (
          <>
            <div className="flex items-center gap-1.5 px-2.5 py-1 bg-success/10 border border-success/20 rounded text-[11px] text-success font-medium">
              <span className="w-1.5 h-1.5 bg-success rounded-full" />
              {user.role === "carrier" ? "Перевозчик" : user.role === "shipper" ? "Заказчик" : "Администратор"}
            </div>

            <button className="relative w-8 h-8 flex items-center justify-center rounded hover:bg-surface-2 transition-colors">
              <Bell className="w-4 h-4 text-muted-foreground" />
              <span className="absolute top-1 right-1 w-2 h-2 bg-primary rounded-full" />
            </button>

            <button onClick={() => navigate(dashboardPath)} className="flex items-center gap-2 px-2.5 py-1.5 rounded hover:bg-surface-2 transition-colors">
              <div className="w-6 h-6 bg-primary/20 rounded-full flex items-center justify-center">
                <User className="w-3.5 h-3.5 text-primary" />
              </div>
              <span className="text-xs text-foreground font-medium">{user.name}</span>
              <ChevronDown className="w-3 h-3 text-muted-foreground" />
            </button>

            <button onClick={() => navigate("/pricing")} className="w-8 h-8 flex items-center justify-center rounded hover:bg-surface-2 transition-colors">
              <Settings className="w-4 h-4 text-muted-foreground" />
            </button>
          </>
        ) : (
          <>
            <button onClick={() => navigate("/auth/login")} className="flex items-center gap-1.5 px-3 py-1.5 rounded text-xs font-medium text-muted-foreground hover:text-foreground hover:bg-surface-2 transition-colors">
              <LogIn className="w-3.5 h-3.5" /> Войти
            </button>
            <button onClick={() => navigate("/auth/register")} className="flex items-center gap-1.5 px-3 py-1.5 bg-primary text-primary-foreground rounded text-xs font-semibold hover:bg-primary/90 transition-colors">
              Регистрация
            </button>
            <button onClick={() => navigate("/pricing")} className="w-8 h-8 flex items-center justify-center rounded hover:bg-surface-2 transition-colors">
              <Settings className="w-4 h-4 text-muted-foreground" />
            </button>
          </>
        )}
      </div>
    </header>
  );
}
