import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Truck, Eye, EyeOff, AlertCircle } from "lucide-react";
import { useApp } from "@/context/AppContext";

export default function LoginPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const { login } = useApp();
  const navigate = useNavigate();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    if (!email.trim()) { setError("Введите email"); return; }
    if (!password) { setError("Введите пароль"); return; }
    setLoading(true);
    await new Promise(r => setTimeout(r, 800));
    const ok = login(email, password);
    setLoading(false);
    if (ok) {
      const user = JSON.parse(localStorage.getItem("p360_user") || "{}");
      if (user.role === "carrier") navigate("/dashboard/carrier");
      else if (user.role === "shipper") navigate("/dashboard/shipper");
      else navigate("/dashboard/admin");
    } else {
      setError("Неверный email или пароль");
    }
  };

  return (
    <div className="min-h-screen bg-background flex items-center justify-center p-4">
      <div className="w-full max-w-md">
        {/* Logo */}
        <div className="flex items-center justify-center gap-3 mb-8">
          <div className="w-10 h-10 bg-primary rounded-lg flex items-center justify-center">
            <Truck className="w-6 h-6 text-primary-foreground" />
          </div>
          <div>
            <span className="text-xl font-black text-foreground tracking-tight">ПЕРЕВОЗКИ</span>
            <span className="text-xl font-black text-primary tracking-tight">360</span>
          </div>
        </div>

        <div className="card-terminal rounded-xl p-8">
          <h1 className="text-xl font-bold text-foreground mb-1">Вход в систему</h1>
          <p className="text-sm text-muted-foreground mb-6">Войдите в свой аккаунт Перевозки360</p>

          {/* Demo hints */}
          <div className="mb-6 space-y-2">
            <div className="text-[10px] text-muted-foreground uppercase tracking-wider font-semibold mb-2">Демо-аккаунты:</div>
            {[
              { label: "Перевозчик", email: "carrier@demo.ru" },
              { label: "Заказчик", email: "shipper@demo.ru" },
              { label: "Администратор", email: "admin@demo.ru" },
            ].map(d => (
              <button
                key={d.email}
                onClick={() => { setEmail(d.email); setPassword("demo123"); }}
                className="w-full flex items-center justify-between px-3 py-2 bg-surface-2 hover:bg-surface-3 border border-border rounded text-xs transition-colors text-left"
              >
                <span className="text-muted-foreground">{d.label}</span>
                <span className="font-mono text-primary">{d.email}</span>
              </button>
            ))}
          </div>

          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="text-[10px] text-muted-foreground uppercase tracking-wider font-semibold block mb-1.5">Email</label>
              <input
                type="email"
                value={email}
                onChange={e => setEmail(e.target.value)}
                placeholder="your@email.ru"
                className="w-full bg-surface-2 border border-border rounded px-3 py-2.5 text-sm text-foreground placeholder:text-muted-foreground/50 focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary/30 transition-colors"
              />
            </div>

            <div>
              <label className="text-[10px] text-muted-foreground uppercase tracking-wider font-semibold block mb-1.5">Пароль</label>
              <div className="relative">
                <input
                  type={showPassword ? "text" : "password"}
                  value={password}
                  onChange={e => setPassword(e.target.value)}
                  placeholder="••••••••"
                  className="w-full bg-surface-2 border border-border rounded px-3 py-2.5 text-sm text-foreground placeholder:text-muted-foreground/50 focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary/30 transition-colors pr-10"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(v => !v)}
                  className="absolute right-3 top-2.5 text-muted-foreground hover:text-foreground transition-colors"
                >
                  {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                </button>
              </div>
            </div>

            {error && (
              <div className="flex items-center gap-2 text-sm text-destructive bg-destructive/10 border border-destructive/20 rounded px-3 py-2">
                <AlertCircle className="w-4 h-4 shrink-0" />
                {error}
              </div>
            )}

            <button
              type="submit"
              disabled={loading}
              className="w-full flex items-center justify-center gap-2 bg-primary text-primary-foreground py-2.5 rounded font-semibold text-sm hover:bg-primary/90 disabled:opacity-60 transition-colors"
            >
              {loading ? (
                <span className="flex items-center gap-2">
                  <span className="w-4 h-4 border-2 border-primary-foreground/30 border-t-primary-foreground rounded-full animate-spin" />
                  Входим...
                </span>
              ) : "Войти"}
            </button>
          </form>

          <div className="mt-4 text-center">
            <span className="text-sm text-muted-foreground">Нет аккаунта? </span>
            <a href="/auth/register" className="text-sm text-primary hover:text-primary/80 font-medium">Зарегистрироваться</a>
          </div>
        </div>
      </div>
    </div>
  );
}
