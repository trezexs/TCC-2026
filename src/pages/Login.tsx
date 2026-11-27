import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Eye, EyeOff, Lock, User } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { toast } from "sonner";
import { signInAnonymously } from "firebase/auth";
import { auth } from "@/lib/firebase";

const USERS = [
  { username: "admin", password: "admin123", name: "Admin Adm" },
  { username: "user", password: "user123", name: "Maria Silva" },
];

export default function Login() {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    const found = USERS.find(
      (u) => u.username === username && u.password === password
    );

    if (found) {
      sessionStorage.setItem(
        "validate_user",
        JSON.stringify({ username: found.username, name: found.name })
      );

      try {
        await signInAnonymously(auth);
      } catch (err) {
        console.warn("Autenticação anônima do Firebase não habilitada ou offline:", err);
      }

      toast.success(`Bem-vindo, ${found.name}!`);
      navigate("/");
    } else {
      toast.error("Usuário ou senha inválidos.");
    }
    setLoading(false);
  };

  return (
    <div className="min-h-screen relative overflow-hidden flex items-center justify-center p-4 bg-[#0a3a78]">
      {/* Fundo estilizado com gradiente e curvas suaves azuis idênticas ao layout */}
      <svg
        className="absolute inset-0 w-full h-full object-cover pointer-events-none select-none"
        xmlns="http://www.w3.org/2000/svg"
        viewBox="0 0 1920 1080"
        preserveAspectRatio="none"
      >
        <defs>
          <linearGradient id="bgGrad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#0b3d7d" />
            <stop offset="45%" stopColor="#083066" />
            <stop offset="100%" stopColor="#052148" />
          </linearGradient>
          <linearGradient id="wave1" x1="0%" y1="100%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#1459a8" stopOpacity="0.45" />
            <stop offset="50%" stopColor="#0e4384" stopOpacity="0.25" />
            <stop offset="100%" stopColor="#083066" stopOpacity="0.05" />
          </linearGradient>
          <linearGradient id="wave2" x1="0%" y1="0%" x2="80%" y2="100%">
            <stop offset="0%" stopColor="#1867c2" stopOpacity="0.35" />
            <stop offset="100%" stopColor="#0a3977" stopOpacity="0.05" />
          </linearGradient>
        </defs>

        <rect width="1920" height="1080" fill="url(#bgGrad)" />

        {/* Curvas orgânicas suaves inspiradas no design original */}
        <path
          d="M -150 1200 C 250 850 400 620 300 320 C 200 60 -50 -50 -150 -150 Z"
          fill="url(#wave2)"
        />
        <path
          d="M -250 780 C 220 680 650 840 1050 590 C 1450 340 1780 120 2080 0 L 2080 1200 L -250 1200 Z"
          fill="url(#wave1)"
        />
      </svg>

      {/* Card Central de Login */}
      <div className="relative z-10 w-full max-w-[410px] bg-white dark:bg-slate-900 rounded-2xl shadow-[0_20px_50px_rgba(0,0,0,0.3)] p-8 sm:p-10 border border-white/20 dark:border-slate-800">
        <div className="flex flex-col items-center mb-7">
          {/* Ícone azul escuro com círculo e check dourado/laranja */}
          <div className="h-14 w-14 rounded-2xl bg-[#09254a] flex items-center justify-center shadow-md mb-3.5">
            <svg
              viewBox="0 0 24 24"
              fill="none"
              stroke="#F59E0B"
              strokeWidth="2.2"
              strokeLinecap="round"
              strokeLinejoin="round"
              className="h-7 w-7"
            >
              <circle cx="12" cy="12" r="9" />
              <path d="m9 12 2 2 4-4" />
            </svg>
          </div>

          <h1 className="text-2xl font-bold tracking-tight text-[#0f172a] dark:text-white">
            ValiDate
          </h1>
          <p className="text-xs sm:text-sm text-[#64748b] dark:text-slate-400 mt-1 text-center font-normal">
            Sistema de Gestão de Validade de Estoque
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="space-y-1.5">
            <Label
              htmlFor="username"
              className="text-xs sm:text-sm font-medium text-slate-700 dark:text-slate-300"
            >
              Usuário
            </Label>
            <div className="relative">
              <User className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
              <Input
                id="username"
                type="text"
                placeholder="Digite seu usuário"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                className="pl-10 h-10 bg-white dark:bg-slate-800 border-slate-200 dark:border-slate-700 rounded-lg text-sm text-slate-800 dark:text-white placeholder:text-slate-400 focus-visible:ring-1 focus-visible:ring-[#09254a]"
                required
                autoFocus
              />
            </div>
          </div>

          <div className="space-y-1.5">
            <Label
              htmlFor="password"
              className="text-xs sm:text-sm font-medium text-slate-700 dark:text-slate-300"
            >
              Senha
            </Label>
            <div className="relative">
              <Lock className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
              <Input
                id="password"
                type={showPassword ? "text" : "password"}
                placeholder="Digite sua senha"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="pl-10 pr-10 h-10 bg-white dark:bg-slate-800 border-slate-200 dark:border-slate-700 rounded-lg text-sm text-slate-800 dark:text-white placeholder:text-slate-400 focus-visible:ring-1 focus-visible:ring-[#09254a]"
                required
              />
              <button
                type="button"
                className="absolute right-3.5 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 transition-colors"
                onClick={() => setShowPassword(!showPassword)}
                tabIndex={-1}
                aria-label={showPassword ? "Ocultar senha" : "Exibir senha"}
              >
                {showPassword ? (
                  <EyeOff className="h-4 w-4" />
                ) : (
                  <Eye className="h-4 w-4" />
                )}
              </button>
            </div>
          </div>

          <div className="pt-2">
            <Button
              type="submit"
              className="w-full h-10 bg-[#09254a] hover:bg-[#071c38] text-white font-medium rounded-lg text-sm transition-all shadow-sm"
              disabled={loading}
            >
              {loading ? "Entrando..." : "Entrar"}
            </Button>
          </div>
        </form>
      </div>
    </div>
  );
}
