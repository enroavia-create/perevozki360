import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Truck, AlertCircle, CheckCircle } from "lucide-react";

type Role = "carrier" | "shipper";

export default function RegisterPage() {
  const [role, setRole] = useState<Role>("carrier");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [password, setPassword] = useState("");
  const [inn, setInn] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const navigate = useNavigate();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    if (!name.trim()) { setError("Введите название компании/ФИО"); return; }
    if (!email.includes("@")) { setError("Введите корректный email"); return; }
    if (password.length < 6) { setError("Пароль минимум 6 символов"); return; }
    if (inn.length !== 10 && inn.length !== 12) { setError("ИНН должен быть 10 или 12 цифр"); return; }
    setLoading(true);
    await new Promise(r => setTimeout(r, 1200));
    setLoading(false);
    navigate("/auth/login");
  };

  return (
    <div className="min-h-screen bg-background flex items-center justify-center p-4">
      <div className="w-full max-w-lg">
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
          <h1 className="text-xl font-bold text-foreground mb-1">Регистрация</h1>
          <p className="text-sm text-muted-foreground mb-6">Создайте аккаунт на платформе Перевозки360</p>

          {/* Role selector */}
          <div className="flex gap-2 mb-6">
            {[
              { value: "carrier", label: "Я перевозчик", desc: "Беру грузы и осуществляю доставку" },
              { value: "shipper", label: "Я заказчик", desc: "Размещаю грузы на перевозку" },
            ].map(r => (
              <button
                key={r.value}
                onClick={() => setRole(r.value as Role)}
                className={`flex-1 p-3 rounded border text-left transition-colors ${
                  role === r.value
                    ? "border-primary bg-primary/10"
                    : "border-border hover:border-primary/40 bg-surface-2"
                }`}
              >
                <div className="flex items-center gap-2 mb-1">
                  <div className={`w-3 h-3 rounded-full border-2 ${role === r.value ? "border-primary bg-primary" : "border-muted-foreground"}`} />
                  <span className="text-sm font-semibold text-foreground">{r.label}</span>
                </div>
                <div className="text-[11px] text-muted-foreground">{r.desc}</div>
              </button>
            ))}
          </div>

          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="grid grid-cols-2 gap-3">
              <div className="col-span-2">
                <label className="text-[10px] text-muted-foreground uppercase tracking-wider font-semibold block mb-1.5">
                  {role === "carrier" ? "Название компании / ФИО" : "Название компании"}
                </label>
                <input value={name} onChange={e => setName(e.target.value)}
                  placeholder={role === "carrier" ? "ИП Иванов А.С." : "ООО МоиГрузы"}
                  className="w-full bg-surface-2 border border-border rounded px-3 py-2.5 text-sm text-foreground placeholder:text-muted-foreground/50 focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary/30 transition-colors" />
              </div>
              <div>
                <label className="text-[10px] text-muted-foreground uppercase tracking-wider font-semibold block mb-1.5">Email</label>
                <input type="email" value={email} onChange={e => setEmail(e.target.value)}
                  placeholder="you@company.ru"
                  className="w-full bg-surface-2 border border-border rounded px-3 py-2.5 text-sm text-foreground placeholder:text-muted-foreground/50 focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary/30 transition-colors" />
              </div>
              <div>
                <label className="text-[10px] text-muted-foreground uppercase tracking-wider font-semibold block mb-1.5">Телефон</label>
                <input type="tel" value={phone} onChange={e => setPhone(e.target.value)}
                  placeholder="+7 (999) 123-45-67"
                  className="w-full bg-surface-2 border border-border rounded px-3 py-2.5 text-sm text-foreground placeholder:text-muted-foreground/50 focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary/30 transition-colors" />
              </div>
              <div>
                <label className="text-[10px] text-muted-foreground uppercase tracking-wider font-semibold block mb-1.5">ИНН</label>
                <input value={inn} onChange={e => setInn(e.target.value.replace(/\D/g, "").slice(0, 12))}
                  placeholder="1234567890"
                  className="w-full bg-surface-2 border border-border rounded px-3 py-2.5 text-sm text-foreground placeholder:text-muted-foreground/50 focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary/30 transition-colors font-mono" />
              </div>
              <div>
                <label className="text-[10px] text-muted-foreground uppercase tracking-wider font-semibold block mb-1.5">Пароль</label>
                <input type="password" value={password} onChange={e => setPassword(e.target.value)}
                  placeholder="Минимум 6 символов"
                  className="w-full bg-surface-2 border border-border rounded px-3 py-2.5 text-sm text-foreground placeholder:text-muted-foreground/50 focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary/30 transition-colors" />
              </div>
            </div>

            {error && (
              <div className="flex items-center gap-2 text-sm text-destructive bg-destructive/10 border border-destructive/20 rounded px-3 py-2">
                <AlertCircle className="w-4 h-4 shrink-0" /> {error}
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
                  Регистрируем...
                </span>
              ) : (
                <>
                  <CheckCircle className="w-4 h-4" />
                  Создать аккаунт
                </>
              )}
            </button>
          </form>

          <div className="mt-4 text-center">
            <span className="text-sm text-muted-foreground">Уже есть аккаунт? </span>
            <a href="/auth/login" className="text-sm text-primary hover:text-primary/80 font-medium">Войти</a>
          </div>
        </div>
      </div>
    </div>
  );
}
