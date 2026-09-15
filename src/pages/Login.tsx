import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { CheckCircle2, Eye, EyeOff } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent } from "@/components/ui/card";
import { toast } from "sonner";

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

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    setTimeout(() => {
      const found = USERS.find(
        (u) => u.username === username && u.password === password
      );
      if (found) {
        sessionStorage.setItem("validate_user", JSON.stringify({ username: found.username, name: found.name }));
        toast.success(`Bem-vindo, ${found.name}!`);
        navigate("/");
      } else {
        toast.error("Usuário ou senha inválidos.");
      }
      setLoading(false);
    }, 600);
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-primary/90 to-primary p-4">
      <Card className="w-full max-w-md shadow-2xl border-0">
        <CardContent className="pt-10 pb-8 px-8">
          <div className="flex flex-col items-center gap-2 mb-8">
            <div className="h-14 w-14 rounded-2xl bg-primary flex items-center justify-center">
              <CheckCircle2 className="h-8 w-8 text-accent" />
            </div>
            <h1 className="text-2xl font-bold tracking-tight text-foreground">ValiDate</h1>
            <p className="text-sm text-muted-foreground">Sistema de Gestão de Validade de Estoque</p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-5">
            <div className="space-y-2">
              <Label htmlFor="username">Usuário</Label>
              <Input
                id="username"
                placeholder="Digite seu usuário"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                required
                autoFocus
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="password">Senha</Label>
              <div className="relative">
                <Input
                  id="password"
                  type={showPassword ? "text" : "password"}
                  placeholder="Digite sua senha"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  required
                />
                <button
                  type="button"
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground transition-colors"
                  onClick={() => setShowPassword(!showPassword)}
                  tabIndex={-1}
                >
                  {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                </button>
              </div>
            </div>

            <Button type="submit" className="w-full" disabled={loading}>
              {loading ? "Entrando..." : "Entrar"}
            </Button>
          </form>

          <div className="mt-6 p-3 rounded-md bg-muted text-xs text-muted-foreground space-y-1">
            <p className="font-medium text-foreground text-sm mb-1">Credenciais de acesso:</p>
            <p><span className="font-medium">Admin:</span> admin / admin123</p>
            <p><span className="font-medium">Usuário:</span> user / user123</p>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
